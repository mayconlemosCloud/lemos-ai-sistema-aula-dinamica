"""As questões do treino de hoje."""
from ..core import clock
from ..repositories import events, questions
from . import insight, level


def questions_for(today=None, concept=None, amount=level.PER_TRAINING):
    today = today or clock.today()
    answers, active = events.answers(), questions.active()
    measured = level.measure(answers, active)
    chosen = level.choose(active, answers, measured, insight.released(), today, concept, amount)
    result = []
    for p in chosen:
        q = questions.find(p["id"])
        # dois erros seguidos: a explicação vem antes
        explain = p["conceito"] in measured and measured[p["conceito"]]["seguidos"] >= 2
        result.append({"aula": p["aula"], "alvo": q["alvo"], "conceito": p["conceito"].split(".", 1)[1], "grau": p["grau"],
                       "uso": p["uso"], "origem": q["origem"], "texto": q["texto"], "certa": q["certa"],
                       "porque": q["porque"], "explicar": explain})
    return result
