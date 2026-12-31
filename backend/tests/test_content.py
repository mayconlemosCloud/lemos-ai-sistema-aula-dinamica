import json
import logging

import pytest
from fastapi.testclient import TestClient

from app.core import config, database
from app.main import create_app
from app.repositories import events, lesson_files
from app.services import catalog, content
from helpers import answer, options, read_lessons, send, step, write_lessons

BASE = "http://127.0.0.1:8791"


def texts(question):
    rows = database.query("select texto from versoes where pergunta_id = ? order by id", question)
    return [r["texto"] for r in rows]


def test_every_question_has_a_right_answer(client):
    for lesson in catalog.lessons():
        for p in lesson["passos"] + lesson["revisao"]:
            assert p["texto"] and (p["tipo"] == "explica" or (p["certa"] and p["porque"])), (lesson["id"], p)


def test_new_text_does_not_replace_what_the_student_read(client):
    send(client, answer("a", False))
    lessons = read_lessons()
    step(lessons, "palavras", "p2")["texto"] = "Texto novo"
    write_lessons(lessons)
    catalog.lessons()
    assert "Texto novo" not in database.query("select texto from v_respostas")[0]["texto"]
    assert len(texts("palavras:p2")) == 2 and texts("palavras:p2")[-1] == "Texto novo"


def test_removed_question_stays_in_history_but_inactive(client):
    lessons = read_lessons()
    palavras = next(a for a in lessons if a["id"] == "palavras")
    palavras["passos"] = [p for p in palavras["passos"] if p["alvo"] != "p2"]
    write_lessons(lessons)
    catalog.lessons()
    assert database.query("select ativa from perguntas where id = 'palavras:p2'") == [{"ativa": 0}]


def test_answer_to_a_new_question_waits_for_the_lesson(client):
    send(client, answer("nova", False, target="p99", escolhida="x"), answer("a", True))
    assert [r["id"] for r in events.answers()] == ["a"]
    assert len(database.query("select 1 from eventos_sem_pergunta")) == 1
    lessons = read_lessons()
    palavras = next(a for a in lessons if a["id"] == "palavras")
    palavras["passos"].append(step(lessons, "palavras", "p2") | {"alvo": "p99"})
    write_lessons(lessons)
    send(client)
    assert {r["id"]: r["escolhida"] for r in events.answers()}["nova"] == "x"
    assert not database.query("select 1 from eventos_sem_pergunta")


def test_unchanged_files_are_not_read_again(client, monkeypatch):
    def fail(*_):
        raise AssertionError("não era para reler")
    monkeypatch.setattr(content, "sync", fail)
    assert catalog.lessons() and catalog.state["retry_at"] == 0


def test_new_day_runs_the_daily_copy_again(client, tmp_path, monkeypatch):
    monkeypatch.setattr(catalog.clock, "today", lambda: "2099-01-01")
    catalog.lessons()
    assert (tmp_path / "copias/teste-2099-01-01.db").exists()


def break_file(monkeypatch):
    write_lessons('[{"id": "aco')


def break_shape(monkeypatch):
    write_lessons([{"id": "sem nada"}])


def remove_file(monkeypatch):
    config.LESSONS_FILE.unlink()


def break_filling(monkeypatch):
    def fail(*_):
        raise ValueError("arquivo com erro")
    monkeypatch.setattr(content, "sync", fail)
    catalog.state.pop("stamp", None)


BREAKS = [break_file, break_shape, remove_file, break_filling]


@pytest.mark.parametrize("spoil", BREAKS)
def test_defective_file_does_not_bring_down_a_running_system(client, monkeypatch, caplog, spoil):
    spoil(monkeypatch)
    with caplog.at_level(logging.ERROR, "uvicorn.error"):
        assert options(client)
        send(client, answer("a", False))
    assert "aulas não atualizadas" in caplog.text and len(events.answers()) == 1


@pytest.mark.parametrize("spoil", BREAKS)
def test_starts_with_the_last_good_version(monkeypatch, spoil):
    with TestClient(create_app(), base_url=BASE) as c:
        send(c, answer("a", False))
    catalog.reset()
    spoil(monkeypatch)
    with TestClient(create_app(), base_url=BASE) as c:
        assert options(c) and len(events.answers()) == 1
        assert [a["id"] for a in catalog.lessons()][:2] == ["acesso", "palavras"]


def test_tries_again_after_a_while(client, monkeypatch):
    now = [1000.0]
    monkeypatch.setattr(catalog.time, "time", lambda: now[0])
    good = read_lessons()
    write_lessons("[")
    catalog.lessons()
    step(good, "palavras", "p2")["texto"] = "Consertado"
    write_lessons(good)
    catalog.lessons()
    assert "Consertado" not in texts("palavras:p2")   # ainda não passaram os 30 segundos
    now[0] += catalog.RETRY_SECONDS
    catalog.lessons()
    assert texts("palavras:p2")[-1] == "Consertado"


def test_without_any_good_version_it_does_not_start():
    config.LESSONS_FILE.write_text("[", encoding="utf8")
    with pytest.raises(OSError):
        with TestClient(create_app(), base_url=BASE):
            pass


@pytest.mark.parametrize("bad", [[], {}, [{"id": "x"}]])
def test_wrong_shape_is_refused(bad):
    with pytest.raises(ValueError):
        lesson_files.check(bad)


def test_step_missing_the_answer_is_refused():
    lessons = read_lessons()
    del step(lessons, "palavras", "p2")["certa"]
    with pytest.raises(ValueError, match="certa"):
        lesson_files.check(lessons)


def test_grade_estimate():
    assert content.estimated_grade({"tipo": "pergunta"}, False) == 1
    assert content.estimated_grade({"tipo": "pergunta"}, True) == 2
    assert content.estimated_grade({"tipo": "questao", "texto": "Isso pode ocorrer."}, False) == 3
    assert content.estimated_grade({"tipo": "questao", "texto": "Isso SEMPRE ocorre."}, False) == 4


def test_concept_title_comes_from_its_explanation():
    lesson = {"nome": "Aula", "passos": [{"conceito": "c", "tipo": "pergunta"}, {"conceito": None, "tipo": "explica"},
                                         {"conceito": "c", "tipo": "explica", "titulo": "Nome bom"}], "revisao": []}
    assert content.concept_titles(lesson) == {"c": "Nome bom"}


def test_training_question_comes_from_the_exam_bank(client):
    rows = database.query("""select p.origem, v.certa from perguntas p join versoes v on v.pergunta_id = p.id
                             where p.uso = 'treino'""")
    assert rows and all(r["certa"] in ("Certo", "Errado") and r["origem"] != "Treino" for r in rows)


@pytest.mark.parametrize("bank,message", [([], "não achada"), ("twice", "repetida")])
def test_training_reference_must_match_exactly_one(monkeypatch, bank, message):
    question = {"o": "STM 2025", "n": 1, "i": "Item"}
    monkeypatch.setattr(content.exam_bank, "all_questions", lambda: [question, question] if bank == "twice" else bank)
    with pytest.raises(ValueError, match=message):
        content.exam_questions({content.exam_bank.ref(question)})


def test_extras_of_every_subject_are_joined(tmp_path, monkeypatch):
    monkeypatch.setattr(config, "TRAINING_DIR", tmp_path / "training")
    config.TRAINING_DIR.mkdir()
    for n in ("a", "b"):
        data = {"conceitos": {n: {}}, "graus": {n: 1}, "treino": [{"ref": n}]}
        (config.TRAINING_DIR / f"{n}.json").write_text(json.dumps(data), encoding="utf8")
    extras = lesson_files.read_extras()
    assert set(extras["conceitos"]) == set(extras["graus"]) == {"a", "b"} and len(extras["treino"]) == 2
