"""Traz os dados das tabelas do modelo antigo (renomeadas para antigo_*) e depois as apaga."""
import json

from . import events, progress


def import_old_model(con):
    if not con.execute("select 1 from sqlite_master where name = 'antigo_eventos'").fetchone():
        return
    old = con.execute("select * from antigo_progresso").fetchone()
    if old:
        progress.write(con, json.loads(old["aulas"]), json.loads(old["edital"]), old["quando"])
    events.record_all(con, [dict(e) for e in con.execute("select * from antigo_eventos order by quando, rowid")])
    for table in ("progresso", "eventos", "orientacoes"):
        con.execute(f"drop table antigo_{table}")
