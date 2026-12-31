import pytest
from app.services import review

HOJE = "2027-02-27"


def test_primeira_vez_marca_estudei_e_volta_amanha():
    eu, s, _ = review.conclude({"p": 9, "r": {"3": True}, "v": 2}, "aula", 4, HOJE)
    assert eu == {"v": 2, "feito": HOJE, "rev": "2027-02-28", "n": 0} and s == "estudou"
    assert review.mark(s, None) == 1 and review.mark(s, 2) == 2


def test_refazer_a_aula_nao_mexe_nas_revisoes():
    antes = {"feito": "2027-01-01", "rev": "2027-03-01", "n": 2}
    assert review.conclude(antes | {"p": 3}, "aula", 0, HOJE)[:2] == (antes, "refez")


@pytest.mark.parametrize("n,novo,rev,dias", [(0, 1, "2027-03-06", 7), (1, 2, "2027-03-20", 21), (2, 3, "2027-04-13", 45), (3, 4, "2027-04-13", 45), (None, 1, "2027-03-06", 7)])
def test_acertar_no_dia_espaca_as_revisoes(n, novo, rev, dias):
    eu, s, d = review.conclude({"feito": "2027-01-01", "rev": HOJE, "n": n}, "revisao", 0, HOJE)
    assert (eu["n"], eu["rev"], s, d) == (novo, rev, "firmou", dias) and review.mark(s, 1) == 2


def test_errar_na_revisao_volta_para_estudei_e_pergunta_amanha():
    eu, s, _ = review.conclude({"feito": "2027-01-01", "rev": "2027-02-20", "n": 3}, "revisao", 1, HOJE)
    assert (eu["n"], eu["rev"], s) == (0, "2027-02-28", "nao_firmou") and review.mark(s, 2) == 1


@pytest.mark.parametrize("eu", [{"feito": "2027-02-26", "rev": "2027-02-28", "n": 0}, {}])
def test_treinar_antes_do_dia_nao_vale(eu):
    assert review.conclude(eu, "revisao", 0, HOJE)[:2] == (eu, "cedo") and review.mark("cedo", 1) == 1 and review.mark("cedo", None) is None


def test_rever_os_erros_nao_mexe_em_nada():
    eu = {"feito": "2027-02-26", "rev": "2027-02-20", "n": 1, "p": 2}
    assert review.conclude(eu, "erros", 0, HOJE)[:2] == (eu, "erros") and review.mark("erros", 2) == 2
