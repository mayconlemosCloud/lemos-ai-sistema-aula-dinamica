import json
import shutil
import sqlite3

import pytest

from app.core import backup, config, database, schema
from app.repositories import events, progress
from app.services import catalog
from helpers import TODAY, YESTERDAY, answer, send


def fill_old_model(file):
    con = sqlite3.connect(file)
    con.executescript("""create table progresso (id integer primary key, aulas text, edital text, quando integer);
        create table eventos (id text primary key, dia text, quando integer, aula text, tipo text, alvo text,
                              certo integer, repete integer, modo text, escolhida text);
        create table orientacoes (chave text primary key, quando integer, resposta text);""")
    lessons = {"palavras": {"feito": YESTERDAY, "rev": TODAY, "n": 1}, "rede": {"p": 3, "r": {"1": True}, "v": 2}}
    con.execute("insert into progresso values (1, ?, ?, 77)", (json.dumps(lessons), json.dumps({"x|y": 2})))
    # b e c não têm par no banco novo
    for id, kind, target in (("a", "resposta", "p2"), ("b", "outro_jeito", "p1"), ("c", "resposta", "p99")):
        con.execute("insert into eventos values (?, ?, 1, 'palavras', ?, ?, 0, 0, 'aula', 'Bia')",
                    (id, YESTERDAY, kind, target))
    con.commit()
    con.close()
    return lessons


def test_old_model_becomes_the_new_one_without_losing_anything(tmp_path):
    lessons = fill_old_model(config.database_file())
    for _ in range(2):   # ligar de novo não repete nem estraga
        catalog.reset()
        catalog.lessons()
    assert progress.load() == {"aulas": lessons, "edital": {"x|y": 2}, "quando": 77}
    assert [(r["id"], r["escolhida"]) for r in events.answers()] == [("a", "Bia")]
    assert {r["id"] for r in database.query("select id from eventos_sem_pergunta")} == {"b", "c"}
    assert (tmp_path / "copias/teste-antes-do-modelo-novo.db").exists()
    assert not database.query("select 1 from sqlite_master where name like 'antigo%'")
    assert not database.query("pragma foreign_key_check")


def test_answer_cannot_change_or_be_erased(client):
    send(client, answer("a", False))
    for sql in ("update respostas set certo = 1", "delete from respostas"):
        with pytest.raises(sqlite3.IntegrityError), database.transaction() as con:
            con.execute(sql)


def test_interrupted_copy_does_not_pass_as_good(tmp_path, monkeypatch):
    schema.ensure()
    connect = sqlite3.connect

    class Broken:
        def __init__(self, con):
            self.con = con

        def backup(self, _):
            raise sqlite3.OperationalError("disco cheio")

        def close(self):
            self.con.close()

    monkeypatch.setattr(backup.sqlite3, "connect", lambda f, **k: Broken(connect(f)))
    with pytest.raises(sqlite3.OperationalError):
        backup.copy("outra")
    monkeypatch.setattr(backup.sqlite3, "connect", connect)
    assert not (tmp_path / "copias/teste-outra.db").exists()
    backup.copy("outra")
    con = connect(tmp_path / "copias/teste-outra.db")
    assert con.execute("pragma user_version").fetchone()[0] >= 2
    con.close()


def test_keeps_the_14_newest_copies_and_the_special_ones(tmp_path):
    schema.ensure()
    folder = tmp_path / "copias"
    for f in folder.iterdir():
        f.unlink()
    for n in range(1, 21):
        (folder / f"teste-2026-01-{n:02}.db").write_text("x")
    for n in ("antes-do-modelo-novo", "antes-da-002"):
        (folder / f"teste-{n}.db").write_text("x")
    backup.copy("2026-01-21")
    assert sorted(f.stem for f in folder.iterdir()) == (
        [f"teste-2026-01-{n:02}" for n in range(8, 22)] + ["teste-antes-da-002", "teste-antes-do-modelo-novo"])


def test_whole_copy_before_changing_the_structure(tmp_path, monkeypatch):
    only_first = tmp_path / "migrations"
    only_first.mkdir()
    shutil.copy(config.MIGRATIONS / "001_modelo.sql", only_first)
    with monkeypatch.context() as m:
        m.setattr(config, "MIGRATIONS", only_first)
        schema.ensure()
        with database.transaction() as con:
            progress.write(con, {"palavras": {"p": 3}}, {}, 9)
    schema.ensure()
    copy = sqlite3.connect(tmp_path / "copias/teste-antes-da-002.db")
    assert copy.execute("select parou_em from progresso_aula").fetchone() == (3,)
    copy.close()
    assert progress.load()["aulas"] == {"palavras": {"p": 3}}


def test_broken_migration_does_not_enter_by_half(tmp_path, monkeypatch):
    folder = tmp_path / "migrations"
    folder.mkdir()
    (folder / "001_x.sql").write_text("create table a (x);\nisto não é sql;", encoding="utf8")
    monkeypatch.setattr(config, "MIGRATIONS", folder)
    with pytest.raises(sqlite3.OperationalError):
        schema.ensure()
    assert not database.query("select 1 from sqlite_master where name = 'a'")
