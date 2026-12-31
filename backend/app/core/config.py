"""Caminhos e variáveis de ambiente. As funções de outros módulos leem daqui na hora, para os testes poderem trocar."""
import os
from pathlib import Path

APP = Path(__file__).resolve().parents[1]
BACKEND = APP.parent
PROJECT = BACKEND.parent
STORAGE = BACKEND / "storage"
LEGACY_DB = PROJECT / "servidor" / "estudo.db"      # o banco de antes da mudança de pastas
DIST = Path(os.environ.get("ESTUDO_DIST") or PROJECT / "frontend" / "dist")
MIGRATIONS = APP / "migrations"
LESSONS_FILE = APP / "data" / "lessons.json"
TRAINING_DIR = APP / "data" / "training"
EXAM_FILE = APP / "data" / "questions" / "questoes.js"
RECEIVE_PAGE = APP / "pages" / "receive.html"

API_VERSION = 2     # o abrir.py usa para não abrir um servidor velho calado
MODEL = os.environ.get("ESTUDO_MODELO", "sonnet")


def database_file():
    return Path(os.environ.get("ESTUDO_DB") or STORAGE / "estudo.db")


def custom_database():
    return bool(os.environ.get("ESTUDO_DB"))
