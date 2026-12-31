import ast
import importlib.util

import pytest

from app.core import config

SCRIPTS = sorted((config.PROJECT / "scripts").glob("*.py"))


def load(name):
    spec = importlib.util.spec_from_file_location(f"script_{name}", config.PROJECT / f"scripts/{name}.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def test_every_collection_script_is_here():
    assert [f.stem for f in SCRIPTS] == ["build_lesson_questions", "build_question_bank", "census", "check_exams", "download_exams", "find_candidates", "phase1"]


@pytest.mark.parametrize("file", SCRIPTS, ids=lambda f: f.stem)
def test_script_compiles_and_uses_the_new_places(file):
    source = file.read_text(encoding="utf8")
    ast.parse(source)
    for old in ('"questoes/', 'f"questoes/', "telas/", "from servidor"):
        assert old not in source, old


def test_lesson_questions_go_to_the_front_in_typescript():
    lessons = load("build_lesson_questions")
    assert lessons.TARGET == config.PROJECT / "frontend/src/content/questions.generated.ts"
    text = lessons.render({"a": {"i": "Ação", "g": "C"}})
    assert 'import type { Question } from "./types";' in text and text.endswith("};\n")
    assert 'export const QUESTIONS: Record<string, Question> = {\n "a": {' in text and "Ação" in text


def test_lesson_question_needs_one_text_and_one_answer(monkeypatch):
    lessons = load("build_lesson_questions")
    monkeypatch.setattr(lessons, "USA", {"k": ("PF_25", 1, "Começo")})
    monkeypatch.setattr(lessons, "TRECHO", {})
    monkeypatch.setattr(lessons, "MAO", {})
    part = {"url": "PF_25", "ano": 2025, "questoes": [{"n": 1, "item": "Começo do item", "gab": "C", "ctx": ""}]}
    assert lessons.select([part])["k"] == {"o": "PF", "a": 2025, "n": 1, "i": "Começo do item", "g": "C"}
    with pytest.raises(AssertionError):
        lessons.select([part, {**part, "questoes": [{**part["questoes"][0], "gab": "E"}]}])


def test_exam_extraction_reads_the_answer_key_and_items():
    exams = load("download_exams")
    assert exams.answer_key("Item 1 2 3\\nGabarito C E X\\n".replace("\\n", "\n")) == {1: "C", 2: "E", 3: "X"}
    text = "Julgue os itens a seguir.\n1 O primeiro item é longo o bastante.\n2 O segundo item é longo o bastante.\n"
    found = exams.extract_questions(text, {1: "C", 2: "E"})
    assert [(q["n"], q["gab"], q["ok"]) for q in found] == [(1, "C", True), (2, "E", True)]
    assert exams.unaccented("Informática") == "INFORMATICA"
