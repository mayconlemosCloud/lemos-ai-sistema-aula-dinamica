"""O que se sabe do aluno, juntando o banco com as contas."""
from ..repositories import events, progress, questions
from . import level


def measures(answers=None, active=None):
    answers = events.answers() if answers is None else answers
    return level.measure(answers, questions.active() if active is None else active)


def done_lessons(current):
    return {i for i, a in current["aulas"].items() if a.get("feito")}


def released():
    """Aulas que ele já fez: o treino só usa essas."""
    return done_lessons(progress.load())


def lesson_text(lessons, lesson_id, concept_id):
    short = concept_id.split(".", 1)[1]
    return [f"{p['titulo']} {p['texto']}" for a in lessons if a["id"] == lesson_id
            for p in a["passos"] if p["tipo"] == "explica" and p["conceito"] == short]


def question_text(question):
    return " ".join(x for x in (question["titulo"], question["texto"]) if x)
