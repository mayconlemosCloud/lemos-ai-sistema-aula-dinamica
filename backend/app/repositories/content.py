"""Grava no banco as aulas, os conceitos e as perguntas."""
import hashlib
import json

from ..core import clock, database
from . import events, legacy


def refresh(fingerprint, build):
    """Tudo numa transação: o conteúdo (`build()`, só se a impressão mudou), o que veio do modelo antigo e as respostas à espera."""
    with database.transaction() as con:
        before = con.execute("select valor from ajustes where chave = 'conteudo'").fetchone()
        if not before or before[0] != fingerprint:
            write(con, build())
            con.execute("insert or replace into ajustes values ('conteudo', ?)", (fingerprint,))
        legacy.import_old_model(con)
        events.retry_waiting(con)


def write(con, content):
    con.execute("update perguntas set ativa = 0")   # as que ainda existem voltam abaixo; as outras ficam no histórico
    for row in content["lessons"]:
        con.execute("""insert into aulas values (?, ?, ?, ?) on conflict (id) do update
                       set materia = excluded.materia, nome = excluded.nome, ordem = excluded.ordem""", row)
    for row in content["concepts"]:
        con.execute("""insert into conceitos values (?, ?, ?, ?, ?) on conflict (id) do update
                       set nome = excluded.nome, ordem = excluded.ordem, confusao = excluded.confusao""", row)
    for question in content["questions"]:
        write_question(con, **question)


def write_question(con, aula, conceito, alvo, origem, uso, grau, titulo, texto, opcoes, certa, porque):
    id = f"{aula}:{alvo}"
    con.execute("""insert into perguntas values (?, ?, ?, ?, ?, ?, ?, 1) on conflict (id) do update
                   set conceito_id = excluded.conceito_id, origem = excluded.origem, uso = excluded.uso,
                       grau = excluded.grau, ativa = 1""", (id, aula, f"{aula}.{conceito}", alvo, origem, uso, grau))
    options = json.dumps(opcoes, ensure_ascii=False)
    print_ = hashlib.sha256(json.dumps([titulo, texto, options, certa, porque]).encode()).hexdigest()[:16]
    current = con.execute("select impressao from versoes where pergunta_id = ? order by id desc", (id,)).fetchone()
    if not current or current[0] != print_:
        con.execute("""insert into versoes (pergunta_id, impressao, titulo, texto, opcoes, certa, porque, criada_em)
                       values (?, ?, ?, ?, ?, ?, ?, ?)""", (id, print_, titulo, texto, options, certa, porque, clock.now_ms()))
