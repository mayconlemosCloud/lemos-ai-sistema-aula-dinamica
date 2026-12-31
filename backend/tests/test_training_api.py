from helpers import YESTERDAY, fail_question, save_progress


def questions(client, address="/api/treino"):
    return client.get(address).json()["questoes"]


def test_training_only_of_done_lessons_from_easy_to_hard(client):
    assert questions(client) == []
    save_progress(client, {"dado": {"feito": YESTERDAY}, "acesso": {"p": 2}})
    q = questions(client)
    assert {x["aula"] for x in q} == {"dado"} and [x["grau"] for x in q] == sorted(x["grau"] for x in q)
    assert q[0]["grau"] == 1
    assert {x["conceito"] for x in questions(client, "/api/treino?c=dado.sensivel")} == {"sensivel"}


def test_two_errors_in_a_row_ask_for_the_explanation_first(client):
    save_progress(client, {"dado": {"feito": YESTERDAY}})
    fail_question(client, "e1")
    assert not any(q["explicar"] for q in questions(client, "/api/treino?c=dado.sensivel"))
    fail_question(client, "e2")
    assert all(q["explicar"] for q in questions(client, "/api/treino?c=dado.sensivel"))


def test_plan_counts_the_training_available(client):
    save_progress(client, {"dado": {"feito": YESTERDAY}})
    assert client.get("/api/plano").json()["treino"] == len(questions(client)) > 0
