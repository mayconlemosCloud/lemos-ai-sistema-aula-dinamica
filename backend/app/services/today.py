"""A tela de hoje: o plano, o treino disponível e o pedido de orientação."""
from ..core import clock
from ..repositories import events
from . import catalog, plan, progress, training, tutor

OPTIONS_SHOWN = 6


def situation():
    lessons, answers = catalog.lessons(), events.answers()
    options = plan.build(lessons, progress.load(), answers, events.requests_by_lesson(), clock.today())
    return lessons, answers, options


def view():
    lessons, answers, options = situation()
    wrong = plan.pending(answers)   # mesma conta do professor: o botão só aparece se houver o que olhar
    shown = options[:OPTIONS_SHOWN]
    return {"opcoes": shown, "erros": any(o["aula"] in wrong for o in shown),
            "treino": len(training.questions_for()), "feita": plan.done_today(lessons, progress.load(), clock.today())}


def orientation():
    lessons, answers, options = situation()
    return tutor.orient(lessons, answers, options[:OPTIONS_SHOWN])
