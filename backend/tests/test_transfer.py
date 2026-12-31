"""A vinda do banco do lugar antigo (servidor/estudo.db) para backend/storage/estudo.db."""
import sqlite3

import pytest
from fastapi.testclient import TestClient

from app.core import config, database, schema, transfer
from app.main import create_app
from app.repositories import progress


@pytest.fixture
def places(monkeypatch):
    """Como no computador de verdade: sem ESTUDO_DB, antigo e novo em pastas diferentes (temporárias)."""
    monkeypatch.delenv("ESTUDO_DB")
    config.LEGACY_DB.parent.mkdir()
    return config.LEGACY_DB, config.database_file()


def old_database(file, wal=False):
    """Um banco como o de hoje, com um progresso. Com WAL, o que foi gravado fica só no arquivo -wal."""
    con = sqlite3.connect(file)
    if wal:
        assert con.execute("pragma journal_mode = wal").fetchone()[0] == "wal"
        con.execute("pragma wal_autocheckpoint = 0")
    for migration in sorted(config.MIGRATIONS.glob("*.sql")):
        number = int(migration.name[:3])
        con.executescript(f"begin;\n{migration.read_text(encoding='utf8')}\npragma user_version = {number};\ncommit;")
    con.execute("insert into progresso_aula values ('palavras', 3, null, null, null, '{}')")
    con.execute("insert into ajustes values ('progresso_quando', '42')")
    con.commit()
    return con


def bytes_of(folder):
    return {f.name: f.read_bytes() for f in folder.iterdir() if not f.name.endswith("-shm")}


def test_copies_the_old_database_and_leaves_it_untouched(places):
    old, new = places
    old_database(old).close()
    before = bytes_of(old.parent)
    schema.ensure()
    assert progress.load() == {"aulas": {"palavras": {"p": 3}}, "edital": {}, "quando": 42}
    assert bytes_of(old.parent) == before and new.exists()
    assert not list(new.parent.glob("*.parcial*"))


def test_brings_what_is_still_in_the_wal(places):
    old, new = places
    writer = old_database(old, wal=True)   # continua aberto, como um servidor velho ligado
    try:
        assert old.with_name("estudo.db-wal").stat().st_size > 0
        before = bytes_of(old.parent)
        assert transfer.transfer(old, new)
        assert bytes_of(old.parent) == before
    finally:
        writer.close()
    assert progress.load()["quando"] == 42


def test_never_overwrites_an_existing_new_database(places):
    old, new = places
    old_database(old).close()
    new.parent.mkdir()
    new.write_bytes(b"")
    assert not transfer.transfer(old, new) and new.read_bytes() == b""


def test_without_old_database_starts_empty(places):
    assert not transfer.transfer(*places)
    schema.ensure()
    assert progress.load()["quando"] == 0


def test_custom_database_never_receives_the_old_one(tmp_path):
    config.LEGACY_DB.parent.mkdir()
    old_database(config.LEGACY_DB).close()
    schema.ensure()
    assert progress.load()["quando"] == 0


def test_damaged_old_database_stops_with_a_clear_error(places):
    old, new = places
    old.write_bytes(b"isto nao e um banco " * 100)
    with pytest.raises(transfer.TransferError, match="Não vou abrir um banco vazio"):
        with TestClient(create_app(), base_url="http://127.0.0.1:8791"):
            pass
    assert not new.exists() and not list(new.parent.glob("*")) and old.read_bytes().startswith(b"isto")


@pytest.mark.parametrize("problem", ["integrity", "counts"])
def test_copy_that_does_not_check_is_discarded(places, monkeypatch, problem):
    old, new = places
    old_database(old).close()
    real = transfer.counts
    seen = []

    def counts(con):
        seen.append(1)
        return real(con) if len(seen) == 1 else {}

    if problem == "counts":
        monkeypatch.setattr(transfer, "counts", counts)
    else:
        def verify(con, expected):
            raise transfer.TransferError("integridade")
        monkeypatch.setattr(transfer, "verify", verify)
    with pytest.raises(transfer.TransferError):
        schema.ensure()
    assert not new.exists() and not list(new.parent.glob("*"))


def test_integrity_check_is_applied():
    class Damaged:
        def execute(self, sql):
            return self

        def fetchone(self):
            return ("página 3 estragada",)

    with pytest.raises(transfer.TransferError, match="integridade"):
        transfer.verify(Damaged(), {})


def test_leftover_of_an_interrupted_copy_is_replaced(places):
    old, new = places
    old_database(old).close()
    new.parent.mkdir()
    new.with_suffix(".parcial").write_bytes(b"resto")
    assert transfer.transfer(old, new)
    assert database.query("select count(*) n from progresso_aula") == [{"n": 1}]
