import pytest
from fastapi.testclient import TestClient

from app.core import database
from app.main import create_app
from app.repositories import events, progress
from helpers import TODAY, YESTERDAY, answer, save_progress, send


def test_same_answer_does_not_enter_twice(client):
    for _ in range(2):
        send(client, answer("a", False))
    assert len(events.answers()) == 1


def test_late_progress_does_not_erase_the_new_one(client):
    save_progress(client, {"palavras": {"feito": TODAY}}, 20)
    save_progress(client, {}, 10)
    save_progress(client, {}, 20)   # mesmo instante, chegou trocado
    assert client.get("/api/progresso").json() == {"aulas": {"palavras": {"feito": TODAY}}, "edital": {}, "quando": 20}


def test_outdated_browser_is_refused_and_nothing_changes(client):
    save_progress(client, {"palavras": {"feito": TODAY}}, 50)
    body = {"aulas": {"acesso": {"p": 1}}, "edital": {}, "quando": 90}
    assert client.put("/api/progresso", json=body | {"base": 10}).status_code == 409
    assert progress.load() == {"aulas": {"palavras": {"feito": TODAY}}, "edital": {}, "quando": 50}
    assert client.put("/api/progresso", json=body | {"base": 50}).status_code == 200
    assert progress.load()["aulas"] == {"acesso": {"p": 1}}


def test_merge_tie_keeps_what_is_in_the_database(client):
    save_progress(client, {"palavras": {"p": 3, "r": {"1": True}}})
    client.post("/api/receber", headers={"X-Chave": client.app.state.key},
                json={"aulas": {"palavras": {"p": 3, "r": {"1": False}}}})
    assert progress.load()["aulas"]["palavras"]["r"] == {"1": True}


def test_progress_keeps_every_field_and_only_valid_marks(client):
    lessons = {"rede": {"p": 3, "r": {"1": True}, "v": 2, "feito": TODAY, "rev": TODAY, "n": 1}}
    save_progress(client, lessons, 5, {"x|y": 2, "zero": 0, "tres": 3})
    assert client.get("/api/progresso").json() == {"aulas": lessons, "edital": {"x|y": 2}, "quando": 5}


def test_empty_database_has_no_progress(client):
    assert client.get("/api/progresso").json() == {"aulas": {}, "edital": {}, "quando": 0}


def test_merge_keeps_the_most_advanced(client):
    save_progress(client, {"palavras": {"feito": YESTERDAY, "n": 1}, "acesso": {"p": 2}}, syllabus={"x|y": 2})
    body = {"aulas": {"palavras": {"p": 1}, "acesso": {"p": 5}, "dado": {"p": 1}}, "edital": {"x|y": 1, "z|w": 1},
            "eventos": [answer("vindo", True)]}
    assert client.post("/api/receber", headers={"X-Chave": client.app.state.key}, json=body).status_code == 200
    now = progress.load()
    assert now["aulas"]["palavras"]["feito"] and now["aulas"]["acesso"]["p"] == 5 and "dado" in now["aulas"]
    assert now["edital"] == {"x|y": 2, "z|w": 1} and [r["id"] for r in events.answers()] == ["vindo"]


def test_arrival_without_progress_does_not_change_the_date(client):
    save_progress(client, {}, 7)
    client.post("/api/receber", headers={"X-Chave": client.app.state.key}, json={"eventos": []})
    assert progress.load()["quando"] == 7


def test_progress_from_outside_needs_the_key(client):
    for key in ({}, {"X-Chave": "errada"}, {"X-Chave": "é"}):
        r = client.post("/api/receber", headers={k: v.encode() for k, v in key.items()},
                        json={"aulas": {"palavras": {"p": 9, "feito": TODAY}}, "eventos": [answer("x", False)]})
        assert r.status_code == 403
    assert not progress.load()["aulas"] and not events.answers()


def test_new_key_each_start_and_written_to_disk(tmp_path):
    keys = []
    for _ in range(2):
        with TestClient(create_app(), base_url="http://127.0.0.1:8791") as c:
            keys.append(c.app.state.key)
            assert (tmp_path / "teste.chave").read_text() == c.app.state.key
    assert keys[0] != keys[1] and len(keys[0]) >= 24


@pytest.mark.parametrize("change", [{"dia": "ontem"}, {"tipo": "outro"}, {"dica": 6}, {"modo": "x"}, {"id": "a" * 61}])
def test_invalid_event_is_refused(client, change):
    assert client.post("/api/eventos", json={"eventos": [answer("a", False) | change]}).status_code == 422
    assert not events.answers()


def test_request_for_another_explanation_is_counted(client):
    asked = {"id": "o1", "dia": YESTERDAY, "quando": 1, "aula": "dado", "tipo": "outro_jeito", "alvo": "p5"}
    by_concept = {"id": "o2", "dia": YESTERDAY, "quando": 2, "aula": "dado", "tipo": "outro_jeito",
                  "conceito": "sensivel"}
    send(client, asked, by_concept, asked)
    assert events.requests_by_lesson() == {"dado": 2} and not database.query("select 1 from eventos_sem_pergunta")
