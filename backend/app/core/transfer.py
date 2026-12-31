"""Traz o banco do lugar antigo (servidor/estudo.db) para o novo, uma única vez.
O antigo é aberto só para leitura: nunca é apagado nem alterado. Um banco novo que já existe nunca é trocado."""
import logging
import os
import sqlite3


class TransferError(RuntimeError):
    pass


def counts(con):
    tables = [r[0] for r in con.execute("select name from sqlite_master where type = 'table' and name not like 'sqlite_%'")]
    return {t: con.execute(f'select count(*) from "{t}"').fetchone()[0] for t in sorted(tables)}


def transfer(old, new):
    """Copia `old` para `new` se `new` ainda não existe. Volta True se copiou."""
    if new.exists() or not old.exists():
        return False
    partial = new.with_suffix(".parcial")
    try:
        new.parent.mkdir(parents=True, exist_ok=True)
        remove(partial)
        copy_and_check(old, partial)
        if new.exists():
            raise TransferError("o banco novo apareceu durante a cópia")
        os.rename(partial, new)
    except (OSError, sqlite3.Error, TransferError) as e:
        remove(partial)
        raise TransferError(
            f"Não consegui trazer o seu banco antigo ({old}) para {new}: {e}. "
            "O antigo continua como estava. Não vou abrir um banco vazio no lugar.") from e
    logging.getLogger("uvicorn.error").warning("banco antigo copiado de %s para %s", old, new)
    return True


def copy_and_check(old, partial):
    origin = sqlite3.connect(old.resolve().as_uri() + "?mode=ro", uri=True, timeout=10)
    try:
        destination = sqlite3.connect(partial)
        try:
            origin.execute("begin")   # contagem e cópia enxergam o mesmo instante
            before = counts(origin)
            origin.backup(destination)
            verify(destination, before)
        finally:
            destination.close()
    finally:
        origin.close()


def verify(con, expected):
    if (state := con.execute("pragma integrity_check").fetchone()[0]) != "ok":
        raise TransferError(f"a cópia não passou na conferência de integridade: {state}")
    if (got := counts(con)) != expected:
        raise TransferError(f"a cópia não tem as mesmas linhas: esperado {expected}, veio {got}")


def remove(partial):
    for suffix in ("", "-wal", "-shm", "-journal"):
        partial.with_name(partial.name + suffix).unlink(missing_ok=True)
