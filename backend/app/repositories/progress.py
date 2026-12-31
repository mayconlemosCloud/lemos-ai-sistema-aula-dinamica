"""Progresso: o navegador manda inteiro, o banco guarda em colunas."""
import json
from contextlib import contextmanager

from ..core import database

COLUMNS = {"p": "parou_em", "feito": "feito", "rev": "revisar_em", "n": "revisoes_certas"}


def read(con):
    lessons = {}
    for r in con.execute("select * from progresso_aula"):
        lessons[r["aula_id"]] = {k: r[c] for k, c in COLUMNS.items() if r[c] is not None} | json.loads(r["resto"])
    when = con.execute("select valor from ajustes where chave = 'progresso_quando'").fetchone()
    syllabus = {r["chave"]: r["nivel"] for r in con.execute("select * from edital_marcas")}
    return {"aulas": lessons, "edital": syllabus, "quando": int(when[0]) if when else 0}


def write(con, aulas, edital, quando):
    con.execute("delete from progresso_aula")
    con.execute("delete from edital_marcas")
    con.executemany("insert into progresso_aula values (?, ?, ?, ?, ?, ?)",
                    [(i, *(a.get(k) for k in COLUMNS), json.dumps({k: v for k, v in a.items() if k not in COLUMNS}, ensure_ascii=False))
                     for i, a in aulas.items()])
    con.executemany("insert into edital_marcas values (?, ?)", [(k, v) for k, v in edital.items() if v in (1, 2)])
    con.execute("insert or replace into ajustes values ('progresso_quando', ?)", (str(quando),))


def load():
    with database.transaction() as con:
        return read(con)


@contextmanager
def locked():
    """Uma conexão em que ninguém mais grava até o fim."""
    with database.transaction() as con:
        con.execute("begin immediate")
        yield con
