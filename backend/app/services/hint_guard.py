"""A pista dada antes da resposta contou o gabarito? Na dúvida, diz que sim: custa só outra pista."""
import re
import unicodedata

GIVES_AWAY = r"\b(gabarito|a resposta (e|certa|correta)|marque|assinale)\b"
JUDGES = r"(cert[oa]s?|errad[oa]s?|corret[oa]s?|incorret[oa]s?|fals[oa]s?|verdadeir[oa]s?|verdade|mentira)\b"
JUDGED = (rf"\b(isso|frase|item|questao|afirmacao|afirmativa|enunciado|banca|ela|ele|trecho|que diz)( \w+){{0,3}} (esta|e|ficou|fica) (\w+ )?{JUDGES}"
          rf"|\b(resposta|frase|afirmacao|afirmativa|item) {JUDGES}|\b(o|um|ha|tem) erro\b"
          rf"|\b(responda|marque|marcar|assinalar|responder|escolha|escolher) {JUDGES}"
          rf"|(^|[.!?;] ?)(esta |e )?(cert[oa]|errad[oa]|corret[oa]|incorret[oa]|fals[oa]|verdadeir[oa])[.!]")
ASKS = r"\b(cert|corret|verdadeir)[oa]s?( ou |/)(esta |e )?(errad|incorret|fals)[oa]s?"


def simplify(text):
    """Sem acento, sem marca de negrito e em minúsculas, para comparar."""
    text = unicodedata.normalize("NFD", re.sub(r"<[^>]*>", "", str(text)).lower())
    return " ".join(re.sub(r"[^\w\s.!?;/]", " ", "".join(c for c in text if not unicodedata.combining(c))).split())


def mentions(what, where):
    return bool(re.search(rf"(?<!\w){re.escape(simplify(what).rstrip('.!?;'))}(?!\w)", where))


def reveals(text, question):
    t = simplify(text)
    if re.search(GIVES_AWAY, t):
        return True
    if question["opcoes"] == ["Certo", "Errado"]:
        t = re.sub(ASKS, "", t)   # "está certa ou errada?" pergunta, não conta
        return bool(re.search(JUDGED, t))
    right, others = question["certa"], [o for o in question["opcoes"] if o != question["certa"]]
    if any(mentions(right, s) and re.search(rf"\b({JUDGES}|resposta|opcao|alternativa|escolh\w+)", s)
           for s in re.split(r"[.!?;]", t)):
        return True
    # só a certa foi citada, e a pergunta não a traz: citar já é contar. "Sim", "Não" e números soltos aparecem em qualquer frase
    return (len(simplify(right)) > 3 and mentions(right, t) and not any(mentions(o, t) for o in others)
            and not mentions(right, simplify(question["pergunta"])))
