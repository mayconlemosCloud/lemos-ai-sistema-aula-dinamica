from app.services import plan

TODAY = "2027-03-10"


def lesson(id, keys=(), after=None):
    steps = [{"alvo": "p1", "tipo": "pergunta"}, {"alvo": "p2", "tipo": "pergunta"}, {"alvo": "p0", "tipo": "explica"}]
    return {"id": id, "nome": id.upper(), "materia": "M", "chaves": list(keys), "depois": after, "passos": steps,
            "revisao": []}


def answered(lesson_id, target, right, day="2027-03-01", repeat=0, hint=0, question=None, mode="aula"):
    return {"aula": lesson_id, "alvo": target, "certo": int(right), "dia": day, "repete": repeat, "dica": hint,
            "pergunta_id": question or f"{lesson_id}:{target}", "quando": 1, "modo": mode}


def build(lessons, done=None, answers=(), syllabus=None, requests=None):
    current = {"aulas": done or {}, "edital": syllabus or {}}
    return plan.build(lessons, current, list(answers), requests or {}, TODAY)


def test_links_use_the_new_addresses():
    lessons = [lesson("a"), lesson("b"), lesson("c"), lesson("d")]
    done = {"a": {"feito": "2027-03-01", "rev": TODAY}, "b": {"feito": "2027-03-01", "rev": "2099-01-01"},
            "c": {"p": 2}}
    wrong = [answered("b", "p1", False), answered("b", "p2", False)]
    assert [o["link"] for o in build(lessons, done, wrong)] == [
        "/aula/a?modo=revisao", "/aula/b?erros=p1,p2", "/aula/c", "/aula/d"]


def test_texts_of_each_kind():
    done = {"a": {"feito": "2027-03-01", "rev": TODAY}}
    [review, new] = build([lesson("a"), lesson("b", after="a")], done)
    assert review["motivo"] == "Você fez esta aula em 01/03. Lembrar em outro dia é o que firma."
    assert new["motivo"] == "Continua o que você viu em “A”." and new["botao"] == "Começar aula"
    assert build([lesson("b", after="a"), lesson("a")])[0]["motivo"] == "É a próxima da sua fila."


def test_errors_mention_requests_for_another_explanation():
    done = {"a": {"feito": "2027-03-01", "rev": "2099-01-01"}}
    [option] = build([lesson("a")], done, [answered("a", "p1", False)], requests={"a": 2})
    assert option["motivo"] == "Você errou 1 pergunta daqui e pediu outra explicação 2 vezes. A última foi em 01/03."


def test_question_that_no_longer_exists_is_ignored():
    done = {"a": {"feito": "2027-03-01", "rev": "2099-01-01"}}
    assert build([lesson("a")], done, [answered("a", "p9", False), answered("a", "p0", False)]) == []


def test_new_lesson_already_known_in_the_syllabus_is_not_offered():
    assert build([lesson("a", keys=["x", "y"])], syllabus={"x": 1, "y": 2}) == []
    assert len(build([lesson("a", keys=["x", "y"])], syllabus={"x": 1})) == 1


def test_hinted_right_answer_does_not_clear_the_error():
    wrong = answered("a", "p1", False)
    assert plan.pending([wrong, answered("a", "p1", True, hint=2)])
    assert not plan.pending([wrong, answered("a", "p1", True)])


def test_done_today_takes_the_last_lesson():
    current = {"aulas": {"a": {"feito": TODAY}, "b": {"feito": TODAY}}}
    assert plan.done_today([lesson("a"), lesson("b")], current, TODAY) == "b"
    assert plan.done_today([lesson("a")], {"aulas": {"a": {"feito": "2027-03-09"}}}, TODAY) is None


def test_performance_separates_first_try_from_another_day():
    answers = [answered("a", "p1", True), answered("a", "p2", False), answered("a", "p1", True, mode="revisao"),
               answered("a", "p2", True, repeat=1), answered("zz", "p1", True)]
    assert plan.performance([lesson("a")], answers) == {"M": {"na_aula": [1, 2], "outro_dia": [1, 1]}}
