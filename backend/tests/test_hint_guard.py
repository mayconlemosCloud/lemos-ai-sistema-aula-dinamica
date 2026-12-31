import pytest

from app.services import hint_guard

RIGHT_WRONG = {"opcoes": ["Certo", "Errado"], "certa": "Errado", "pergunta": "CPF é dado sensível."}
EXAM = {"opcoes": ["CPF", "Exame de sangue", "E-mail"], "certa": "Exame de sangue",
        "pergunta": "Qual destes é dado sensível?"}


@pytest.mark.parametrize("text,question", [(t, RIGHT_WRONG) for t in (
    "Isso está errado.", "A frase da banca está errada.", "Pode marcar errado.", "A frase está errada.",
    "O item é <b>falso</b>.", "Errado.", "Olhe bem: isso não é verdade.", "Há um erro na frase.", "O gabarito é errado.")]
    + [(t, EXAM) for t in ("É Exame de sangue.", "A opção certa é Exame de sangue.", "A correta é exame de sangue",
                           "Pense no EXAME DE SANGUE.", "Não é CPF: a resposta é exame de sangue.",
                           "Marque a segunda.")])
def test_hint_that_gives_the_answer_is_blocked(text, question):
    assert hint_guard.reveals(text, question)


@pytest.mark.parametrize("text,question", [(t, RIGHT_WRONG) for t in (
    "O que você entende por dado sensível?", "A frase está certa ou errada? Olhe a palavra sensível.",
    "Compare o CPF com a lista da aula.", "Dado sensível fala de saúde, religião ou opinião política.")]
    + [(t, EXAM) for t in ("Qual deles fala da saúde da pessoa?",
                           "Compare CPF, exame de sangue e e-mail: qual mexe com a intimidade?",
                           "Você acertou uma parte: CPF identifica.")])
def test_good_hint_passes(text, question):
    assert not hint_guard.reveals(text, question)
