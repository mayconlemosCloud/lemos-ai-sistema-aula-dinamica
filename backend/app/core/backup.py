"""Cópias do banco em copias/, ao lado dele. Fica com as diárias mais novas e com todas as especiais."""
import os
import re
import sqlite3

from . import config

KEPT_DAILY = 14


def copy(name):
    source = config.database_file()
    folder = source.parent / "copias"
    folder.mkdir(exist_ok=True)
    target = folder / f"{source.stem}-{name}.db"
    if source.exists() and not target.exists():
        partial = target.with_suffix(".parcial")   # só ganha o nome final depois de completa
        partial.unlink(missing_ok=True)
        origin, destination = sqlite3.connect(source), sqlite3.connect(partial)
        try:
            origin.backup(destination)
        finally:
            origin.close()
            destination.close()
        os.replace(partial, target)
    daily = sorted(f for f in folder.glob(f"{source.stem}-*.db") if re.search(r"-\d{4}-\d\d-\d\d$", f.stem))
    for old in daily[:-KEPT_DAILY]:
        old.unlink()
