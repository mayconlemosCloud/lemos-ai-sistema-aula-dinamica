"""As aulas em uso, com o banco em dia: refaz quando algum arquivo mudou ou virou o dia (cópia diária)."""
import logging
import threading
import time

from ..core import clock, config, schema
from ..repositories import lesson_files
from . import content

RETRY_SECONDS = 30
lock = threading.Lock()
state = {}


def reset():
    state.clear()


def lessons():
    with lock:
        place = (clock.today(), str(config.database_file()))
        if state.get("place") != place:
            schema.ensure()
            state.update(place=place, retry_at=0)
        stamp = (*place, lesson_files.modified_at())
        if state.get("stamp") != stamp and time.time() >= state["retry_at"]:
            try:
                current = lesson_files.read()
                content.sync(current)
                state.update(stamp=stamp, lessons=current)
                lesson_files.keep_last_good(current)
            except Exception as e:   # arquivo com defeito não derruba o estudo: segue com a última versão boa
                logging.getLogger("uvicorn.error").error("aulas não atualizadas: %s", e)
                if "lessons" not in state:
                    state["lessons"] = lesson_files.fallback()
                state["retry_at"] = time.time() + RETRY_SECONDS
        return state["lessons"]
