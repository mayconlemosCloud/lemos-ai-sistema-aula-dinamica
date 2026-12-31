"""Decide o que estudar, só com contas: não usa IA.
Ordem: revisão vencida, erros de outro dia, aula parada no meio, aula nova."""


def short_date(dia):
    return f"{dia[8:10]}/{dia[5:7]}" if dia else ""


def plural(n, um, varios):
    return f"{n} {um if n == 1 else varios}"


def pending(respostas):
    """Por aula, as perguntas cuja última tentativa sem ajuda foi errada.
    Repetir logo depois da explicação, ou acertar com pista, não conta."""
    ultima = {}
    for r in respostas:
        if not r["repete"] and not (r["certo"] and r["dica"]):
            ultima[r["pergunta_id"]] = r
    por_aula = {}
    for r in ultima.values():
        if not r["certo"]:
            por_aula.setdefault(r["aula"], []).append(r)
    return por_aula


def build(aulas, progresso, respostas, pedidos, hoje):
    """Lista de opções, da mais urgente para a menos. `pedidos`: quantas vezes pediu outra explicação, por aula."""
    feitas, edital, nomes = progresso["aulas"], progresso["edital"], {a["id"]: a["nome"] for a in aulas}
    erros = pending(respostas)
    existe = {a["id"]: {p["alvo"] for p in a["passos"] + a["revisao"] if p["tipo"] != "explica"} for a in aulas}
    revisar, corrigir, parada, nova = [], [], [], []
    for a in aulas:
        i, eu = a["id"], feitas.get(a["id"], {})
        meus = [e for e in erros.get(i, []) if e["alvo"] in existe[i]]
        op = {"aula": i, "nome": a["nome"], "materia": a["materia"], "erros": [e["alvo"] for e in meus]}
        errou = f"Você errou {plural(len(meus), 'pergunta', 'perguntas')} daqui" if meus else ""
        if eu.get("feito"):
            if eu.get("rev") and eu["rev"] <= hoje:
                lembrar = f"Você fez esta aula em {short_date(eu['feito'])}. Lembrar em outro dia é o que firma."
                motivo = f"{errou}. Hoje é dia de rever." if meus else lembrar
                revisar.append((-len(meus), eu["rev"], op | {"tipo": "revisar", "motivo": motivo, "botao": "Responder 3 questões",
                                                             "link": f"/aula/{i}?modo=revisao"}))
            elif meus and max(e["dia"] for e in meus) < hoje:   # no mesmo dia, ainda não
                n = pedidos.get(i, 0)
                pedido = f" e pediu outra explicação {plural(n, 'vez', 'vezes')}" if n else ""
                motivo = errou + pedido + f". A última foi em {short_date(max(e['dia'] for e in meus))}."
                corrigir.append((-len(meus) - n / 2, op | {"tipo": "erros", "motivo": motivo, "botao": "Rever o que errei",
                                                         "link": f"/aula/{i}?erros={','.join(op['erros'])}"}))
        elif eu.get("p"):
            parada.append(op | {"tipo": "continuar", "motivo": "Você parou no meio. Falta terminar.", "botao": "Continuar aula",
                                "link": f"/aula/{i}"})
        elif not syllabus_done(a, edital):
            antes = a["depois"] if feitas.get(a["depois"], {}).get("feito") else None
            motivo = f"Continua o que você viu em “{nomes[antes]}”." if antes else "É a próxima da sua fila."
            nova.append(op | {"tipo": "nova", "motivo": motivo, "botao": "Começar aula", "link": f"/aula/{i}"})
    return by_urgency(revisar) + by_urgency(corrigir) + parada + nova


def by_urgency(entries):
    """Cada entrada é (critérios..., opção): ordena pelos critérios e devolve só as opções."""
    return [e[-1] for e in sorted(entries, key=lambda e: e[:-1])]


def done_today(aulas, progresso, hoje):
    """A última aula que ele terminou hoje: uma por dia já está bom."""
    return next((a["id"] for a in reversed(aulas) if progresso["aulas"].get(a["id"], {}).get("feito") == hoje), None)


def syllabus_done(aula, edital):
    return bool(aula.get("chaves")) and all(edital.get(k) for k in aula["chaves"])


def performance(aulas, respostas):
    """Por matéria: quantas de primeira na aula e quantas em outro dia (revisão e treino),
    que é o que mostra se firmou."""
    materia, soma = {a["id"]: a["materia"] for a in aulas}, {}
    for r in respostas:
        if r["repete"] or r["aula"] not in materia:
            continue
        m = soma.setdefault(materia[r["aula"]], {"na_aula": [0, 0], "outro_dia": [0, 0]})
        par = m["na_aula" if r["modo"] == "aula" else "outro_dia"]
        par[0] += r["certo"]
        par[1] += 1
    return soma
