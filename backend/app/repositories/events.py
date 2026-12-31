"""Os fatos que o navegador manda: respostas e pedidos de outra explicação."""
import json

from ..core import database


def record_all(con, events):
    """O id evita anotar duas vezes. O que ainda não tem pergunta no banco fica em eventos_sem_pergunta: nada se perde."""
    for e in events:
        found = False
        version = con.execute("""select v.id, p.id as pergunta, p.conceito_id from perguntas p join versoes v on v.pergunta_id = p.id
                                 where p.id = ? order by v.id desc""", (f"{e['aula']}:{e['alvo']}",)).fetchone()
        if e["tipo"] == "resposta":
            if found := bool(version):
                con.execute("insert or ignore into respostas values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                            (e["id"], version["id"], version["pergunta"], e["dia"], e["quando"], int(bool(e["certo"])),
                             e.get("escolhida"), int(bool(e["repete"])), e.get("dica") or 0, e["modo"]))
        else:
            concept = f"{e['aula']}.{e['conceito']}" if e.get("conceito") else version and version["conceito_id"]
            if found := bool(concept and con.execute("select 1 from conceitos where id = ?", (concept,)).fetchone()):
                con.execute("insert or ignore into pedidos values (?, ?, ?, ?)", (e["id"], concept, e["dia"], e["quando"]))
        if not found:
            con.execute("insert or ignore into eventos_sem_pergunta values (?, ?, ?)",
                        (e["id"], json.dumps(e, ensure_ascii=False), e["quando"]))


def retry_waiting(con):
    """Depois de o conteúdo mudar, tenta de novo o que esperava pela pergunta. O que continuar sem ela volta para a espera."""
    waiting = [json.loads(r["evento"]) for r in con.execute("select evento from eventos_sem_pergunta order by quando, id")]
    con.execute("delete from eventos_sem_pergunta")
    record_all(con, waiting)


def add(events):
    with database.transaction() as con:
        record_all(con, events)


def answers():
    """Todas as respostas, da mais antiga para a mais nova, com o que os cálculos precisam."""
    return database.query("""select r.*, p.aula_id as aula, p.alvo, p.conceito_id as conceito, p.grau
                             from respostas r join perguntas p on p.id = r.pergunta_id order by r.quando, r.rowid""")


def answer(id, question_id):
    rows = database.query("select id, escolhida from respostas where id = ? and pergunta_id = ?", id, question_id)
    return rows[0] if rows else None


def requests_by_lesson():
    """Quantas vezes ele tocou em "Explica de outro jeito"."""
    rows = database.query("""select c.aula_id as aula, count(*) n from pedidos p join conceitos c on c.id = p.conceito_id
                             group by c.aula_id""")
    return {r["aula"]: r["n"] for r in rows}
