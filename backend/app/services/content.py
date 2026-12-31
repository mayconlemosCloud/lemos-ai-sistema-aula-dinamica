"""Monta, a partir das aulas e das marcas dos professores, o conteúdo que vai para o banco."""
import hashlib
import json
import re
from pathlib import Path

from ..repositories import content as content_repository
from ..repositories import exam_bank, lesson_files

# palavras que costumam esconder a troca nos itens da banca
TRICKY = re.compile(r"\b(sempre|nunca|jamais|somente|apenas|exclusivamente|tod[oa]s?|qualquer|independentemente|vedad[oa]|"
                    r"dispensa|prescinde|ambos|exceto|salvo)\b", re.I)


def exam_questions(refs):
    """Texto e gabarito saem do banco de provas, nunca digitados."""
    if not refs:
        return {}
    found = {}
    for question in exam_bank.all_questions():
        if (ref := exam_bank.ref(question)) in refs:
            if ref in found:
                raise ValueError(f"referência repetida no banco: {ref}")
            found[ref] = question
    if missing := refs - found.keys():
        raise ValueError(f"questão de treino não achada: {sorted(missing)[:3]}")
    return found


def estimated_grade(step, seen_before):
    if step["tipo"] == "pergunta":
        return 2 if seen_before else 1
    return 4 if TRICKY.search(step["texto"]) else 3


def concept_titles(lesson):
    """O nome de cada conceito da aula: o título da explicação dele, ou o nome da aula."""
    titles = {}
    for step in lesson["passos"] + lesson["revisao"]:
        if step["conceito"]:
            titles.setdefault(step["conceito"], lesson["nome"])
            if step["tipo"] == "explica" and titles[step["conceito"]] == lesson["nome"]:
                titles[step["conceito"]] = step["titulo"]
    return titles


def build(lessons, extras):
    """{lessons, concepts, questions} na forma que o repositório grava."""
    content = {"lessons": [], "concepts": [], "questions": []}
    for n, lesson in enumerate(lessons):
        add_lesson(content, n, lesson, extras)
    add_training(content, extras["treino"])
    return content


def add_lesson(content, n, lesson, extras):
    id = lesson["id"]
    content["lessons"].append((id, lesson["materia"], lesson["nome"], n))
    for k, (concept, title) in enumerate(concept_titles(lesson).items()):
        marked = extras["conceitos"].get(f"{id}.{concept}", {})
        content["concepts"].append(
            (f"{id}.{concept}", id, marked.get("nome", title), n * 100 + k, marked.get("confusao")))
    seen = set()
    for use, steps in (("aula", lesson["passos"]), ("revisao", lesson["revisao"])):
        for step in steps:
            if step["tipo"] == "explica" or not step["conceito"]:
                continue
            grade = extras["graus"].get(f"{id}:{step['alvo']}") or estimated_grade(step, step["conceito"] in seen)
            seen.add(step["conceito"])
            content["questions"].append(dict(
                aula=id, conceito=step["conceito"], alvo=step["alvo"], origem=step.get("origem", "Aula"), uso=use,
                grau=grade, titulo=step.get("titulo", ""), texto=step["texto"],
                opcoes=step.get("opcoes", ["Certo", "Errado"]), certa=step["certa"], porque=step["porque"]))


def add_training(content, training):
    real = exam_questions({t["ref"] for t in training})
    for t in training:
        question, (lesson, concept) = real[t["ref"]], t["conceito"].split(".")
        content["questions"].append(dict(
            aula=lesson, conceito=concept, alvo="t" + hashlib.sha256(t["ref"].encode()).hexdigest()[:10],
            origem=f"{question['o'].rsplit(' ', 1)[0]} {question['a']}", uso="treino", grau=t["grau"], titulo="",
            texto=question["i"], opcoes=["Certo", "Errado"], certa="Certo" if question["g"] == "C" else "Errado",
            porque=t["porque"]))


def fingerprint(lessons, extras):
    """Muda quando o conteúdo muda ou quando muda o código que o monta."""
    return hashlib.sha256(json.dumps([lessons, extras], sort_keys=True).encode() + Path(__file__).read_bytes()).hexdigest()


def sync(lessons):
    extras = lesson_files.read_extras()
    content_repository.refresh(fingerprint(lessons, extras), lambda: build(lessons, extras))
