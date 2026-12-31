"""Os arquivos de conteúdo: data/lessons.json (gerado pelo front) e data/training/*.json. O back só lê.
Guarda em storage a última versão boa das aulas, para quando o arquivo estiver com defeito."""
import json
import os

from ..core import config

LESSON_KEYS = ("id", "nome", "materia", "chaves", "depois", "passos", "revisao")
STEP_KEYS = {"explica": ("titulo",), "pergunta": ("titulo", "certa", "porque", "opcoes"), "questao": ("certa", "porque")}


def check(lessons):
    """Recusa um arquivo que é JSON mas não tem o formato das aulas."""
    if not isinstance(lessons, list) or not lessons:
        raise ValueError("lessons.json: esperava uma lista de aulas")
    for lesson in lessons:
        if missing := [k for k in LESSON_KEYS if k not in lesson]:
            raise ValueError(f"lessons.json: aula {lesson.get('id')!r} sem {missing}")
        for step in lesson["passos"] + lesson["revisao"]:
            keys = ("alvo", "tipo", "conceito", "texto", *STEP_KEYS[step["tipo"]])
            if missing := [k for k in keys if k not in step]:
                raise ValueError(f"lessons.json: passo de {lesson['id']!r} sem {missing}")
    return lessons


def read(path=None):
    return check(json.loads((path or config.LESSONS_FILE).read_text(encoding="utf8")))


def modified_at():
    files = [config.LESSONS_FILE, *config.TRAINING_DIR.glob("*.json")]
    return max((f.stat().st_mtime for f in files if f.exists()), default=0)


def last_good_file():
    return config.database_file().parent / "lessons.last-good.json"


def keep_last_good(lessons):
    target = last_good_file()
    partial = target.with_suffix(".parcial")
    partial.write_text(json.dumps(lessons, ensure_ascii=False), encoding="utf8")
    os.replace(partial, target)


def fallback():
    """As aulas quando algo falhou: o arquivo atual, se estiver bom; senão a última versão boa."""
    try:
        return read()
    except (OSError, ValueError, KeyError, TypeError, AttributeError):
        return read(last_good_file())


def read_extras():
    """O que os professores marcaram à mão em training/<matéria>.json: nomes, enganos comuns, degraus e questões a mais."""
    merged = {"conceitos": {}, "graus": {}, "treino": []}
    for file in sorted(config.TRAINING_DIR.glob("*.json")):
        data = json.loads(file.read_text(encoding="utf8"))
        merged["conceitos"] |= data["conceitos"]
        merged["graus"] |= data["graus"]
        merged["treino"] += data["treino"]
    return merged
