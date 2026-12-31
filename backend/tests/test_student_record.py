import threading

from app.core import database
from app.services import ai, student_record
from helpers import HINT, TODAY, YESTERDAY, fail_question, send, talk


def noted(fake_ai, text="Você acha que CPF é sensível.", proofs=(1, 2), concept=1):
    return fake_ai({"structured_output": {"anotacoes": [{"conceito": concept, "texto": text, "provas": list(proofs)}]}})


def find_concept(client, id="dado.sensivel"):
    d = client.get("/api/como-estou").json()
    return next(x | {"grupo": g} for g in ("voltar", "melhorando", "firmou") for x in d[g] if x["id"] == id)


def two_errors_each(amount):
    """Dois erros em cada um dos primeiros conceitos que têm pergunta."""
    rows = database.query("""select conceito_id, min(id) id from perguntas where ativa = 1
                             group by conceito_id order by conceito_id limit ?""", amount)
    return [{"id": f"{n}-{v}", "dia": YESTERDAY, "quando": 1 + v, "aula": p["id"].split(":")[0], "tipo": "resposta",
             "alvo": p["id"].split(":")[1], "certo": False} for n, p in enumerate(rows) for v in (1, 2)]


def test_record_only_saves_with_proof(client, fake_ai):
    fail_question(client, "e1", "e2")
    noted(fake_ai, proofs=(1, 99))
    client.post("/api/terminou")
    assert find_concept(client)["anotacao"] is None


def test_record_saves_shows_the_proof_and_does_not_pay_again(client, fake_ai):
    fail_question(client, "e1", "e2")
    calls = noted(fake_ai)
    client.post("/api/terminou")
    client.post("/api/terminou")
    note = find_concept(client)["anotacao"]
    assert len(calls) == 1 and "CPF" in note["texto"] and len(note["provas"]) == 2
    assert client.post(f"/api/anotacao/{note['id']}/discordo").status_code == 200
    assert find_concept(client)["anotacao"] is None
    assert client.post(f"/api/anotacao/{note['id']}/discordo").status_code == 404


def test_record_reads_every_error_even_the_ones_that_arrive_meanwhile(client, fake_ai, monkeypatch):
    all_events = two_errors_each(9)
    send(client, *all_events[:16])   # 8 conceitos: passa do limite de 6 por leitura
    calls = noted(fake_ai, proofs=())
    run = ai.subprocess.run

    def meanwhile(*a, **k):
        if not calls:
            send(client, *all_events[16:])   # horário antigo, como o de quem estava sem conexão
        return run(*a, **k)

    monkeypatch.setattr(ai.subprocess, "run", meanwhile)
    client.post("/api/terminou")
    assert [len(c["conceitos"]) for c in calls] == [6, 3]
    client.post("/api/terminou")
    assert len(calls) == 2


def test_ai_failure_does_not_mark_the_error_as_read(client, fake_ai):
    fail_question(client, "e1", "e2")
    fake_ai({"is_error": True, "result": "limit"})
    client.post("/api/terminou")
    noted(fake_ai)
    client.post("/api/terminou")
    assert find_concept(client)["anotacao"]


def test_record_replaces_the_note_and_refuses_proof_of_another_concept(client, fake_ai):
    fail_question(client, "e1", "e2")
    noted(fake_ai)
    client.post("/api/terminou")
    fail_question(client, "e3")
    noted(fake_ai, "Você troca CPF por saúde.")
    client.post("/api/terminou")
    rows = database.query("select * from anotacoes order by id")
    assert [(a["fim"], a["ate"]) for a in rows] == [("trocada", TODAY), (None, None)]
    send(client, *two_errors_each(3))
    noted(fake_ai, "Prova trocada.", proofs=(3, 4), concept=1)
    client.post("/api/terminou")
    assert not database.query("select 1 from anotacoes where texto = 'Prova trocada.'")


def test_error_of_a_disputed_note_does_not_come_back_as_proof(client, fake_ai):
    fail_question(client, "e1", "e2")
    noted(fake_ai)
    client.post("/api/terminou")
    client.post(f"/api/anotacao/{find_concept(client)['anotacao']['id']}/discordo")
    fail_question(client, "e3")
    calls = noted(fake_ai)
    client.post("/api/terminou")
    assert not calls   # sobrou um erro só


def test_conversation_does_not_wait_for_the_record(client, fake_ai, monkeypatch):
    fail_question(client, "e1", "e2")
    started, release = threading.Event(), threading.Event()

    def slow(*_):
        started.set()
        assert release.wait(20)
        return 1, {"anotacoes": []}

    monkeypatch.setattr(ai, "annotate", slow)
    monkeypatch.setattr(student_record, "read_once", lambda today: (ai.annotate({}, None), False)[1])
    background = threading.Thread(target=student_record.update, args=(TODAY,))
    background.start()
    assert started.wait(5)
    fake_ai(HINT)
    result = {}
    conversation = threading.Thread(target=lambda: result.update(status=talk(client).status_code))
    conversation.start()
    conversation.join(8)
    release.set()
    background.join()
    assert result.get("status") == 200


def test_one_error_without_conversation_does_not_call_the_ai(client, fake_ai):
    fail_question(client, "e1")
    calls = noted(fake_ai)
    client.post("/api/terminou")
    assert not calls


def test_firm_concept_closes_the_note_with_a_date(client, fake_ai):
    fail_question(client, "e1", "e2")
    noted(fake_ai)
    client.post("/api/terminou")
    send(client, *({"id": f"c{n}", "dia": d, "quando": 10 + n, "aula": "dado", "tipo": "resposta", "alvo": "cpf",
                    "certo": True} for n, d in enumerate((YESTERDAY, TODAY))))
    x = find_concept(client)
    assert x["grupo"] == "firmou" and x["anotacao"] is None and x["venceu"]["ate"] == TODAY
