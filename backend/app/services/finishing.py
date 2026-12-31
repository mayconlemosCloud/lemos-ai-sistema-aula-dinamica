"""Fim de aula, revisão ou erros: marca a próxima revisão e o assunto no edital."""
from ..core import clock
from . import catalog, progress, review


def find(lesson_id):
    return next((a for a in catalog.lessons() if a["id"] == lesson_id), None)


def conclude(lesson, mode, errors):
    with progress.change() as current:
        mine, outcome, days = review.conclude(current["aulas"].get(lesson["id"], {}), mode, errors, clock.today())
        marks = {k: m for k in lesson["chaves"] if (m := review.mark(outcome, current["edital"].get(k)))}
        current["aulas"][lesson["id"]] = mine
        current["edital"] |= marks
    return {"situacao": outcome, "dias": days, "estado": mine, "edital": marks, "quando": current["quando"]}
