"""As regras do progresso: a versão mais nova vence; o que vem do navegador antigo entra sem perder o mais adiantado."""
from contextlib import contextmanager

from ..core import clock
from ..repositories import progress as repository


def load():
    return repository.load()


def save(aulas, edital, quando, base=None):
    """Um pedido atrasado não apaga o que veio depois.

    `base` é a hora do último progresso que o navegador viu. Se o banco andou desde então, nada é gravado e
    volta False: o navegador precisa juntar os dois lados antes.
    """
    with repository.locked() as con:
        stored = repository.read(con)["quando"]
        if base is not None and stored > base:
            return False
        if quando > stored:
            repository.write(con, aulas, edital, quando)
        return True


@contextmanager
def change():
    """Entrega o progresso para mudar ali dentro e grava no fim, sem ninguém no meio."""
    with repository.locked() as con:
        current = repository.read(con)
        yield current
        current["quando"] = max(clock.now_ms(), current["quando"] + 1)
        repository.write(con, **current)


def ahead(lesson):
    return (bool(lesson.get("feito")), lesson.get("n") or 0, lesson.get("p") or 0)


def merge_into(current, aulas, edital):
    """Em cada aula fica o que está mais adiantado; no edital, a marca maior."""
    for k, v in aulas.items():
        if k not in current["aulas"] or ahead(v) > ahead(current["aulas"][k]):
            current["aulas"][k] = v
    for k, v in edital.items():
        current["edital"][k] = max(v, current["edital"].get(k, 0))


def merge(aulas, edital):
    with change() as current:
        merge_into(current, aulas, edital)
