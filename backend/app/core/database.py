"""Abre o banco SQLite."""
import sqlite3
from contextlib import contextmanager

from . import config


def connect():
    con = sqlite3.connect(config.database_file(), timeout=10)
    con.row_factory = sqlite3.Row
    con.execute("pragma foreign_keys = on")
    return con


@contextmanager
def transaction():
    con = connect()
    try:
        with con:   # salva tudo junto, ou nada
            yield con
    finally:
        con.close()


def query(sql, *values):
    with transaction() as con:
        return [dict(r) for r in con.execute(sql, values)]
