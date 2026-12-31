"""Tudo o que a IA recebeu e respondeu, e a nota que o aluno deu."""
import json

from ..core import clock, database


def record(finalidade, chave, modelo, instrucoes, entrada, saida, erro, durou, uso):
    with database.transaction() as con:
        return con.execute("""insert into chamadas_ia (finalidade, chave, modelo, instrucoes, entrada, saida, erro, quando,
                                                       durou_ms, tokens_entrada, tokens_saida)
                              values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                           (finalidade, chave, modelo, instrucoes, json.dumps(entrada, ensure_ascii=False),
                            None if erro else json.dumps(saida, ensure_ascii=False), erro, clock.now_ms(), durou, *uso)).lastrowid


def cached(key):
    rows = database.query("select id, saida from chamadas_ia where chave = ? and saida is not null order by id desc limit 1", key)
    return (rows[0]["id"], json.loads(rows[0]["saida"])) if rows else None


def rate(call_id, helped):
    if not database.query("select 1 from chamadas_ia where id = ?", call_id):
        return False
    with database.transaction() as con:
        con.execute("insert or replace into avaliacoes values (?, ?, ?)", (call_id, int(helped), clock.now_ms()))
    return True
