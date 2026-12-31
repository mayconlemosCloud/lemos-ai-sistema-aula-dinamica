from helpers import GUIDANCE, TODAY, YESTERDAY, answer, options, save_progress, send


def test_starts_with_the_first_lesson(client):
    assert options(client)[0]["tipo"] == "nova"


def test_expired_review_comes_first(client):
    save_progress(client, {"palavras": {"feito": YESTERDAY, "rev": TODAY, "n": 0}, "acesso": {"p": 3}})
    assert [o["tipo"] for o in options(client)[:3]] == ["revisar", "continuar", "nova"]


def test_plan_shows_at_most_six_options(client):
    assert len(options(client)) == 6


def test_error_becomes_training_only_on_another_day(client):
    save_progress(client, {"palavras": {"feito": YESTERDAY, "rev": "2099-01-01", "n": 1}})
    send(client, answer("a", False, TODAY))
    assert options(client)[0]["tipo"] == "nova"
    send(client, answer("b", False, YESTERDAY, "p6"))
    send(client, answer("c", True, TODAY, when=5))   # p2 resolvida
    first = options(client)[0]
    assert (first["tipo"], first["erros"]) == ("erros", ["p6"]) and "errou 1 pergunta " in first["motivo"]


def test_repeating_right_after_does_not_erase_the_error(client):
    save_progress(client, {"palavras": {"feito": YESTERDAY, "rev": "2099-01-01"}})
    send(client, answer("a", False), answer("b", True, when=2, repete=True))
    assert options(client)[0]["tipo"] == "erros"


def test_teacher_button_only_shows_when_the_teacher_answers(client, fake_ai):
    save_progress(client, {"palavras": {"feito": TODAY, "rev": "2099-01-01"}})
    send(client, answer("a", False, TODAY))   # erro de hoje, em aula feita hoje: nada a rever ainda
    assert client.get("/api/plano").json()["erros"] is False
    assert client.post("/api/orientacao").status_code == 409
    save_progress(client, {"palavras": {"feito": YESTERDAY, "rev": TODAY}}, when=20)
    fake_ai(GUIDANCE)
    assert client.get("/api/plano").json()["erros"] is True
    assert client.post("/api/orientacao").status_code == 200


def test_ai_picks_one_option_and_is_not_paid_twice(client, fake_ai):
    save_progress(client, {"palavras": {"feito": YESTERDAY, "rev": TODAY}})
    send(client, answer("a", False, escolhida="Bia"))
    calls = fake_ai({"is_error": False, **GUIDANCE})
    for _ in range(2):
        r = client.post("/api/orientacao")
    assert r.json()["opcao"]["aula"] == "palavras" and len(calls) == 1
    assert calls[0]["erros"][0]["respondeu"] == "Bia" and calls[0]["erros"][0]["certa"]
