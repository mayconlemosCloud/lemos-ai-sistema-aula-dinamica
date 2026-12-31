"""As questões reais do Cebraspe, em data/questions/questoes.js. Texto e gabarito saem daqui, nunca digitados."""
import json

from ..core import config


def all_questions():
    text = config.EXAM_FILE.read_text(encoding="utf8")
    start = text.index("window.QUESTOES=") + len("window.QUESTOES=")
    return json.JSONDecoder().raw_decode(text[start:])[0]


def ref(question):
    """O nome de uma questão: prova, número e começo do texto."""
    return f"{question['o']}|{question['n']}|{question['i'][:40]}"
