import subprocess

import pytest

from app.core import database
from app.services import ai
from app.services.errors import AiFailure
from helpers import TODAY, YESTERDAY, answer, save_progress, send, talk


@pytest.mark.parametrize("reply,message", [
    ({"is_error": True, "result": "Failed to authenticate: OAuth session expired"}, "claude auth login"),
    ({"is_error": True, "result": "You've hit your limit"}, "limite"),
    ({"is_error": True, "result": "algo"}, "não respondeu"),
    ({"structured_output": {"escolha": 99, "motivo": "m", "causa": "confundiu", "dica": "d"}}, "não entendi"),
    ({"structured_output": {"escolha": 1, "motivo": " ", "causa": "confundiu", "dica": "d"}}, "não entendi"),
    ({"structured_output": {"escolha": 1, "motivo": "m", "causa": "outra", "dica": "d"}}, "não entendi"),
    ({"result": "texto solto"}, "não entendi")])
def test_ai_failure_becomes_a_clear_warning(client, fake_ai, reply, message):
    save_progress(client, {"palavras": {"feito": YESTERDAY, "rev": TODAY}})
    send(client, answer("a", False))
    fake_ai(reply)
    r = client.post("/api/orientacao")
    assert r.status_code == 503 and message in r.json()["detail"]


def test_without_claude_installed(client):
    r = talk(client)
    assert r.status_code == 503 and "não está instalado" in r.json()["detail"]


def test_ai_that_does_not_even_open_is_not_a_good_answer(client, fake_ai, monkeypatch):
    def broken(*a, **k):
        raise PermissionError("negado")
    fake_ai({})
    monkeypatch.setattr(ai.subprocess, "run", broken)
    assert talk(client).status_code == 503
    rows = database.query("select saida, erro from chamadas_ia")
    assert [(c["saida"], bool(c["erro"])) for c in rows] == [(None, True)]


@pytest.mark.parametrize("error,message", [(subprocess.TimeoutExpired("claude", 150), "demorou"),
                                           (OSError("x"), "abrir o Claude Code")])
def test_process_errors(fake_ai, monkeypatch, error, message):
    def broken(*a, **k):
        raise error
    fake_ai({})
    monkeypatch.setattr(ai.subprocess, "run", broken)
    with pytest.raises(AiFailure, match=message):
        ai.run("papel", {}, {})


def test_call_has_no_tools_and_no_session_variables(fake_ai, monkeypatch):
    seen = {}

    def run(command, **kwargs):
        seen.update(command=command, env=kwargs["env"], timeout=kwargs["timeout"])
        return subprocess.CompletedProcess(command, 0, '{"result": "ok", "usage": {"input_tokens": 3, '
                                           '"cache_read_input_tokens": 2, "output_tokens": 1}}', "")

    fake_ai({})
    monkeypatch.setattr(ai.subprocess, "run", run)
    monkeypatch.setenv("ANTHROPIC_API_KEY", "x")
    monkeypatch.setenv("CLAUDECODE", "1")
    assert ai.run("papel", {}, {}) == ("ok", (5, 1))
    command = seen["command"]
    assert command[command.index("--tools") + 1] == "" and seen["timeout"] == 150
    assert not any(k.upper().startswith(("CLAUDE", "ANTHROPIC")) for k in seen["env"])


def test_shorten_cuts_at_a_word():
    assert ai.shorten(" abc def ", 20) == "abc def" and ai.shorten("abc defgh", 6) == "abc…"
    with pytest.raises(ValueError):
        ai.shorten("  ", 5)
