from app.services import level


def r(certo, dia=1, grau=1, id=None, repete=0, c="x", dica=0):
    r.n += 1
    return {"conceito": c, "certo": int(certo), "dia": f"2027-01-{dia:02}", "grau": grau, "pergunta_id": id or f"q{r.n}", "repete": repete, "dica": dica, "quando": r.n}


r.n = 0
P = [{"id": f"p{g}{k}", "conceito": "x", "grau": g, "aula": "a"} for g in (1, 2, 3, 4) for k in (1, 2)]


def measure(*rs, p=P):
    return level.measure(rs, p).get("x")


def test_duas_certas_sobem_e_uma_nao():
    assert measure(r(1))["grau"] == 1
    assert measure(r(1), r(1))["grau"] == 2


def test_mesma_questao_no_mesmo_dia_conta_uma_vez():
    assert measure(r(1, id="a"), r(1, id="a"))["grau"] == 1


def test_um_erro_fica_dois_descem():
    sobe = [r(1), r(1)]
    assert measure(*sobe, r(0, grau=2))["grau"] == 2
    assert measure(*sobe, r(0, grau=2), r(0, grau=2))["grau"] == 1


def test_facil_nao_faz_subir_quem_esta_acima():
    assert measure(r(1), r(1), r(1, grau=1), r(1, grau=1))["grau"] == 2


def test_errar_dificil_nao_derruba():
    assert measure(r(1), r(1), r(0, grau=4), r(0, grau=4))["grau"] == 2


def test_repeticao_logo_depois_nao_measure():
    assert measure(r(0), r(1, repete=1))["estado"] == "voltar"


def test_so_firma_acertando_em_outro_dia():
    assert measure(r(1), r(1))["estado"] == "melhorando"
    assert measure(r(0), r(1, 2), r(1, 5))["estado"] == "firmou"


def test_acertar_com_pista_nao_sobe_nem_firma():
    assert measure(r(1, dica=2), r(1, dica=1))["grau"] == 1
    assert measure(r(0), r(1, 2, dica=3), r(1, 5, dica=1))["estado"] == "voltar"


def test_esqueceu_e_erro_que_volta():
    m = measure(r(1, 1), r(1, 3), r(0, 14))
    assert m["esqueceu"] and m["estado"] == "voltar"
    assert measure(r(0, 1), r(1, 1), r(0, 4))["volta"]


def test_tendencia_so_com_respostas_bastantes():
    assert measure(*[r(0)] * 5)["tendencia"] is None
    assert measure(*[r(1)] * 8)["tendencia"] is None   # tudo no mesmo dia
    assert measure(r(0), r(1), r(0), r(0), r(1, 9), r(1, 9), r(0, 9), r(1, 9))["tendencia"] == {"antes": 1, "agora": 3, "de": 4}


def test_degrau_que_nao_existe_e_pulado():
    p = [{"id": "a", "conceito": "x", "grau": 1, "aula": "a"}, {"id": "b", "conceito": "x", "grau": 3, "aula": "a"}]
    assert measure(r(1), p=p)["grau"] == 3


def choose(rs, p=P, **k):
    return level.choose(p, rs, level.measure(rs, p), {"a"}, "2027-01-20", **k)


def test_treino_comeca_no_facil_e_nao_passa_do_degrau():
    assert {q["grau"] for q in choose([])} == {1}
    g = [q["grau"] for q in choose([r(1), r(1), r(1, grau=2), r(1, grau=2)], conceito="x")]
    assert g == sorted(g) and max(g) == 4


def test_treino_misto_nao_passa_do_degrau():
    assert {q["grau"] for q in choose([r(1), r(1)])} == {1, 2}


def test_treino_nunca_traz_aula_que_ele_nao_fez():
    assert choose([], [{"id": "z", "conceito": "y", "grau": 1, "aula": "outra"}]) == []


def test_erro_vem_antes_do_que_ja_firmou():
    p = [{"id": c, "conceito": c, "grau": 1, "aula": "a"} for c in "fv"]
    rs = [r(1, 1, c="f", id="f"), r(1, 3, c="f", id="f"), r(0, 4, c="v", id="v")]
    assert [q["id"] for q in choose(rs, p, quantas=1)] == ["v"]


def test_certa_de_hoje_nao_volta_hoje():
    p = [P[0]]
    assert choose([r(1, 20, id="p11")], p) == []
