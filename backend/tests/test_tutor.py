from app.core import database
from helpers import HINT, fail_question, talk


def test_conversation_keeps_everything_and_raises_the_hint(client, fake_ai):
    fail_question(client, "e1")
    calls = fake_ai(HINT)
    r = talk(client, resposta="e1").json()
    r2 = talk(client, conversa=r["conversa"], texto="não sei").json()
    assert (r["dica"], r2["dica"], r2["conversa"]) == (1, 2, r["conversa"])
    assert calls[1]["questao"]["ele_marcou"] == "CPF" and len(calls[1]["conversa"]) == 3
    assert calls[0]["questao"]["texto_da_aula"]
    assert len(database.query("select 1 from mensagens")) == 4
    assert client.post("/api/avaliar", json={"chamada": r2["chamada"], "ajudou": False}).status_code == 200
    assert client.post("/api/avaliar", json={"chamada": 999, "ajudou": True}).status_code == 404


def test_hint_before_answering_does_not_give_the_answer(client, fake_ai):
    calls = fake_ai({"structured_output": {"mensagem": "A frase está errada.", "entendeu": True}})
    r = talk(client, pergunta="dado:cpf", momento="antes").json()
    assert len(calls) == 2 and "errada" not in r["mensagem"] and not r["entendeu"]
    assert set(calls[0]["questao"]) == {"conceito", "pergunta"} and "aviso" in calls[1]


def test_understanding_closes_the_conversation(client, fake_ai):
    fake_ai({"structured_output": {"mensagem": "Isso mesmo.", "entendeu": True}})
    r = talk(client).json()
    assert r["acabou"] and r["entendeu"]
    assert database.query("select entendeu, fechada_em from conversas")[0]["entendeu"] == 1


def test_fifth_hint_before_answering_ends_it(client, fake_ai):
    calls = fake_ai(HINT)
    conversation, done = None, []
    for _ in range(5):
        r = talk(client, momento="antes", conversa=conversation).json()
        conversation = r["conversa"]
        done.append(r["acabou"])
    assert done == [False] * 4 + [True] and calls[-1]["agora"].startswith("Diga a regra inteira")


def test_failed_conversation_leaves_no_half_message(client, fake_ai):
    fake_ai({"is_error": True, "result": "limit"})
    assert talk(client).status_code == 503
    assert not database.query("select 1 from mensagens")
    assert database.query("select erro from chamadas_ia")[0]["erro"]


def test_conversation_has_a_limit_and_keeps_its_question(client, fake_ai):
    calls = fake_ai(HINT)
    c = talk(client).json()["conversa"]
    assert talk(client, conversa=c, pergunta="dado:cpf").status_code == 409
    assert talk(client, conversa=c, momento="antes").status_code == 409
    for _ in range(5):
        assert talk(client, conversa=c).status_code == 200
    assert talk(client, conversa=c).status_code == 409 and len(calls) == 6


def test_unknown_question_and_blank_text(client, fake_ai):
    calls = fake_ai(HINT)
    assert talk(client, pergunta="nada:p1").status_code == 409
    assert talk(client, texto="   ").status_code == 200 and calls[0]["conversa"][-1]["texto"] == "Não sei."
    assert talk(client, texto="").status_code == 422


def test_hint_on_a_multiple_choice_question_is_also_checked(client, fake_ai):
    # "dado:p5" tem três opções: antes da refatoração este pedido quebrava com erro 500
    calls = fake_ai({"structured_output": {"mensagem": "A opção certa é Exame de sangue.", "entendeu": False}})
    r = talk(client, momento="antes")
    assert r.status_code == 200 and len(calls) == 2 and "Exame" not in r.json()["mensagem"]
