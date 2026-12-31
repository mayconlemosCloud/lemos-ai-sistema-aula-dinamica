"""O que vários testes usam para montar situações."""
import json
from datetime import date, timedelta

from app.core import config

TODAY = date.today().isoformat()
YESTERDAY = (date.today() - timedelta(1)).isoformat()
GUIDANCE = {"structured_output": {"escolha": 1, "motivo": "m", "causa": "confundiu", "dica": "d"}}
HINT = {"structured_output": {"mensagem": "Olhe a lista.", "entendeu": False}}


def answer(id, right, day=YESTERDAY, target="p2", when=1, **extra):
    return {"id": id, "dia": day, "quando": when, "aula": "palavras", "tipo": "resposta", "alvo": target,
            "certo": right, **extra}


def send(client, *events):
    assert client.post("/api/eventos", json={"eventos": list(events)}).status_code == 200


def save_progress(client, lessons, when=10, syllabus=None):
    body = {"aulas": lessons, "edital": syllabus or {}, "quando": when}
    assert client.put("/api/progresso", json=body).status_code == 200


def options(client):
    return client.get("/api/plano").json()["opcoes"]


def talk(client, **extra):
    body = {"pergunta": "dado:p5", "momento": "depois", "texto": "achei que CPF era sensível"} | extra
    return client.post("/api/conversa", json=body)


def fail_question(client, *ids, target="p5"):
    send(client, *({"id": i, "dia": YESTERDAY, "quando": n + 1, "aula": "dado", "tipo": "resposta", "alvo": target,
                    "certo": False, "escolhida": "CPF"} for n, i in enumerate(ids)))


def read_lessons():
    return json.loads(config.LESSONS_FILE.read_text(encoding="utf8"))


def write_lessons(lessons):
    """Troca o arquivo de aulas, garantindo que o horário dele mude."""
    import os
    before = config.LESSONS_FILE.stat().st_mtime
    config.LESSONS_FILE.write_text(lessons if isinstance(lessons, str) else json.dumps(lessons), encoding="utf8")
    os.utime(config.LESSONS_FILE, (before + 5, before + 5))


def step(lessons, lesson_id, target):
    return next(p for a in lessons if a["id"] == lesson_id for p in a["passos"] if p["alvo"] == target)
