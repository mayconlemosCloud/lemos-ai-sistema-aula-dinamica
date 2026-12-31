"""A ficha do aluno: anotações, as provas delas e os erros já lidos pela IA."""
from ..core import database


def active_text(concept_id):
    rows = database.query("select texto from anotacoes where conceito_id = ? and ate is null", concept_id)
    return rows[0]["texto"] if rows else None


def all_notes():
    return database.query("select * from anotacoes order by id")


def evidence():
    return database.query("""select ap.anotacao_id, r.dia, r.escolhida, v.texto, v.certa from anotacao_provas ap
                             join respostas r on r.id = ap.resposta_id join versoes v on v.id = r.versao_id order by r.quando""")


def recent_errors():
    """Os erros mais recentes, com a pergunta que ele leu. lido: a IA já viu. Erro de um engano já encerrado não volta como prova."""
    return database.query("""
        select r.id, r.escolhida, p.conceito_id as conceito, c.nome, c.confusao, v.titulo, v.texto, v.certa, v.porque,
               exists (select 1 from erros_lidos l where l.resposta_id = r.id) as lido
        from respostas r join perguntas p on p.id = r.pergunta_id join conceitos c on c.id = p.conceito_id
             join versoes v on v.id = r.versao_id
        where r.certo = 0 and r.repete = 0
          and r.id not in (select ap.resposta_id from anotacao_provas ap join anotacoes a on a.id = ap.anotacao_id
                           where a.fim is not null)
        order by r.quando desc limit 200""")


def save(new_notes, read_ids, call_id, today):
    """new_notes: [{ conceito, texto, provas }]. Cada uma entra no lugar da que havia. read_ids: erros que a IA acabou de ver."""
    with database.transaction() as con:
        con.executemany("insert or ignore into erros_lidos values (?, ?)", [(e, call_id) for e in read_ids])
        for a in new_notes:
            con.execute("update anotacoes set ate = ?, fim = 'trocada' where conceito_id = ? and ate is null", (today, a["conceito"]))
            id = con.execute("insert into anotacoes (conceito_id, texto, desde, chamada_id) values (?, ?, ?, ?)",
                             (a["conceito"], a["texto"], today, call_id)).lastrowid
            con.executemany("insert into anotacao_provas values (?, ?)", [(id, p) for p in a["provas"]])


def close_firm(concept_ids, today):
    with database.transaction() as con:
        con.executemany("update anotacoes set ate = ?, fim = 'firmou' where conceito_id = ? and ate is null",
                        [(today, c) for c in concept_ids])


def disagree(note_id, today):
    with database.transaction() as con:
        return con.execute("update anotacoes set ate = ?, fim = 'discordou' where id = ? and ate is null",
                           (today, note_id)).rowcount == 1
