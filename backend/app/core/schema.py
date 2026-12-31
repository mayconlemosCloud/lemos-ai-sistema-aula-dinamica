"""Deixa o banco pronto: traz o antigo, faz a cópia do dia e aplica as migrações. Se falhar, o sistema não deve abrir."""
from . import backup, clock, config, database
from .transfer import transfer


def ensure():
    if not config.custom_database():   # com ESTUDO_DB (testes) o banco antigo nunca entra
        transfer(config.LEGACY_DB, config.database_file())
    config.database_file().parent.mkdir(parents=True, exist_ok=True)
    con = database.connect()
    old_model = con.execute("select 1 from sqlite_master where name = 'eventos'").fetchone()
    version = con.execute("pragma user_version").fetchone()[0]
    con.close()
    backup.copy("antes-do-modelo-novo" if old_model else clock.today())
    migrations = sorted(config.MIGRATIONS.glob("*.sql"))
    latest = migrations[-1].name[:3]
    if 0 < version < int(latest):   # a cópia do dia pode ser de horas atrás
        backup.copy(f"antes-da-{latest}")
    con = database.connect()
    try:
        for file in migrations:
            number = int(file.name[:3])
            if number > version:   # a migração entra inteira ou não entra
                if number == 1 and old_model:
                    con.executescript("begin; alter table progresso rename to antigo_progresso; alter table eventos rename to antigo_eventos;"
                                      "alter table orientacoes rename to antigo_orientacoes; commit;")
                con.executescript(f"begin;\n{file.read_text(encoding='utf8')}\npragma user_version = {number};\ncommit;")
    finally:
        con.close()
