import json
import shutil
import subprocess
import sys

import pytest
from fastapi.testclient import TestClient

sys.dont_write_bytecode = True

from app.core import config  # noqa: E402
from app.main import create_app  # noqa: E402
from app.services import ai, catalog  # noqa: E402

BASE = "http://127.0.0.1:8791"


@pytest.fixture(autouse=True)
def isolated(tmp_path, monkeypatch):
    """Nunca o banco, o armazenamento, o banco antigo nem a IA de verdade."""
    monkeypatch.setenv("ESTUDO_DB", str(tmp_path / "teste.db"))
    monkeypatch.setattr(config, "STORAGE", tmp_path / "storage")
    monkeypatch.setattr(config, "LEGACY_DB", tmp_path / "antigo" / "estudo.db")
    monkeypatch.setattr(config, "DIST", tmp_path / "dist")
    lessons = tmp_path / "lessons.json"
    shutil.copy(config.LESSONS_FILE, lessons)
    monkeypatch.setattr(config, "LESSONS_FILE", lessons)
    monkeypatch.setattr(ai.shutil, "which", lambda _: None)
    catalog.reset()
    yield
    catalog.reset()


@pytest.fixture
def client():
    with TestClient(create_app(), base_url=BASE) as c:
        yield c


@pytest.fixture
def fake_ai(monkeypatch):
    """Troca o `claude` por um dublê. Devolve a lista com os dados de cada chamada."""
    def install(reply):
        calls = []

        def run(command, **kwargs):
            calls.append(json.loads(kwargs["input"]))
            assert "--tools" in command and not any(x.startswith("ANTHROPIC") for x in kwargs["env"])
            return subprocess.CompletedProcess(command, 0, json.dumps(reply), "")

        monkeypatch.setattr(ai.shutil, "which", lambda _: "claude")
        monkeypatch.setattr(ai.subprocess, "run", run)
        return calls

    return install
