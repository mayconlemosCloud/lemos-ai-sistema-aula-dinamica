"""O que chega do navegador: fatos da aula e o progresso de quando a página era aberta como arquivo."""
from ..repositories import events as events_repository
from . import catalog, progress


def record(events):
    catalog.lessons()   # a pergunta pode ser de uma aula que acabou de mudar
    events_repository.add(events)


def receive(aulas, edital, events):
    catalog.lessons()
    if aulas or edital:
        progress.merge(aulas, edital)
    events_repository.add(events)
