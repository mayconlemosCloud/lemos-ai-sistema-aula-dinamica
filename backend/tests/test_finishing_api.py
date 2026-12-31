from app.services import catalog
from app.repositories import progress
from helpers import TODAY, YESTERDAY, save_progress


def finish(client, **body):
    return client.post("/api/terminou", json=body)


def test_end_of_lesson_and_review_mark_the_database(client):
    keys = next(a for a in catalog.lessons() if a["id"] == "palavras")["chaves"]
    save_progress(client, {"palavras": {"p": 9, "r": {"2": True}}, "acesso": {"p": 1}}, syllabus={"outra|marca": 2})
    r = finish(client, aula="palavras", modo="aula", erros=1).json()
    now = progress.load()
    assert r["situacao"] == "estudou" and now["aulas"] == {"palavras": r["estado"], "acesso": {"p": 1}}
    assert r["estado"]["feito"] == TODAY and now["quando"] == r["quando"] > 10 and r["dias"] is None
    assert now["edital"] == {"outra|marca": 2, **{k: 1 for k in keys}}
    assert client.get("/api/plano").json()["feita"] == "palavras"
    save_progress(client, {"palavras": {"feito": YESTERDAY, "rev": TODAY, "n": 0}}, when=now["quando"] + 1)
    # repetir o pedido não conta duas
    assert [finish(client, aula="palavras", modo="revisao").json()["situacao"] for _ in range(2)] == ["firmou", "cedo"]
    assert progress.load()["edital"] == {k: 2 for k in keys}
    assert finish(client, aula="nada").status_code == 404


def test_end_of_training_touches_nothing(client):
    for r in (client.post("/api/terminou"), finish(client), finish(client, aula="")):
        assert r.status_code == 200 and r.json() == {"ok": True}
    assert progress.load() == {"aulas": {}, "edital": {}, "quando": 0}


def test_reviewing_the_errors_answers_with_the_state(client):
    save_progress(client, {"palavras": {"feito": YESTERDAY, "p": 2}})
    r = finish(client, aula="palavras", modo="erros").json()
    assert r["situacao"] == "erros" and r["estado"] == {"feito": YESTERDAY, "p": 2} and r["edital"] == {}
