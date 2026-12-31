"""Mede o nível por conceito e escolhe a próxima questão. Só contas, sem IA.
Degraus: 1 reconhecer, 2 diferenciar, 3 item de prova, 4 item com pegadinha.
Só conta a primeira tentativa. A repetição logo depois do erro (repete) não mede nada, e acertar com pista não faz subir."""
from collections import defaultdict
from datetime import date, timedelta

PER_TRAINING = 5


def days_between(a, b):
    return (date.fromisoformat(b) - date.fromisoformat(a)).days


def measure(respostas, perguntas):
    """{conceito: situação}, para cada conceito que já teve resposta. `perguntas`: as ativas, com conceito e grau."""
    tem = defaultdict(lambda: defaultdict(int))
    for p in perguntas:
        tem[p["conceito"]][p["grau"]] += 1
    por = defaultdict(list)
    for r in respostas:
        if not r["repete"]:
            por[r["conceito"]].append(r)
    return {c: status(rs, tem[c]) for c, rs in por.items()}


def status(rs, tem):
    graus = sorted(tem) or [1]
    todas, rs = rs, [r for r in rs if not (r["certo"] and r["dica"])]   # certas com pista ficam de fora da medida
    if not rs:
        return {"estado": "melhorando", "grau": graus[0], "maximo": graus[-1], "respostas": len(todas),
                "certas": len(todas), "ultima": todas[-1]["dia"], "esqueceu": False, "volta": False, "seguidos": 0,
                "tendencia": None}
    onde, seguidas, erros, contadas = 0, set(), 0, set()   # onde: posição em graus
    for r in rs:
        grau = graus[onde]
        if r["certo"]:
            erros = 0
            # acertar a mesma duas vezes no dia conta uma
            if r["grau"] >= grau and (r["pergunta_id"], r["dia"]) not in contadas:
                contadas.add((r["pergunta_id"], r["dia"]))
                seguidas.add((r["pergunta_id"], r["dia"]))
            if len(seguidas) >= min(2, tem.get(grau, 1) or 1):   # se só há uma questão deste degrau, uma basta
                onde, seguidas = min(onde + 1, len(graus) - 1), set()
        elif r["grau"] <= grau:   # errar uma acima do degrau dele não derruba
            seguidas, erros = set(), erros + 1
            if erros >= 2:
                onde, erros = max(onde - 1, 0), 0
        else:
            seguidas = set()
    dias, firme, esqueceu = set(), False, False   # dias: os dias de acerto desde o último erro
    for r in rs:
        if r["certo"]:
            dias.add(r["dia"])
            firme = len(dias) >= 2
            if firme:
                esqueceu = False
        else:
            esqueceu, dias, firme = esqueceu or firme, set(), False   # já tinha firmado e errou
    seguidos = next((n for n, r in enumerate(reversed(rs)) if r["certo"]), len(rs))
    dias_errados = {r["dia"] for r in rs if not r["certo"]}
    estado = "firmou" if firme else "melhorando" if rs[-1]["certo"] else "voltar"
    return {"estado": estado, "grau": graus[onde], "maximo": graus[-1], "respostas": len(todas),
            "certas": sum(r["certo"] for r in todas), "ultima": todas[-1]["dia"], "esqueceu": esqueceu,
            "volta": len(dias_errados) >= 2 and not firme, "seguidos": seguidos, "tendencia": trend(rs)}


def trend(rs):
    """Compara as primeiras com as últimas. Com pouca resposta, diz que ainda não dá para saber."""
    if len(rs) < 6 or len({r["dia"] for r in rs}) < 2:
        return None
    n = min(4, len(rs) // 2)
    return {"antes": sum(r["certo"] for r in rs[:n]), "agora": sum(r["certo"] for r in rs[-n:]), "de": n}


def pace(respostas, hoje):
    inicio = (date.fromisoformat(hoje) - timedelta(6)).isoformat()
    return len({r["dia"] for r in respostas if inicio <= r["dia"] <= hoje})


def choose(perguntas, respostas, medidas, liberadas, hoje, conceito=None, quantas=PER_TRAINING):
    """Questões do treino: uma por conceito, no degrau dele, da mais fácil para a mais difícil.
    `liberadas`: aulas já feitas. Nada que ele ainda não estudou."""
    ultima = {}
    for r in respostas:
        ultima[r["pergunta_id"]] = r
    por = defaultdict(list)
    for p in perguntas:
        if p["aula"] in liberadas and (conceito is None or p["conceito"] == conceito):
            por[p["conceito"]].append(p)

    def urgency(c):
        m = medidas.get(c)
        if not m:
            return (2, 0)
        if m["estado"] == "voltar":
            return (0, -m["volta"] - m["esqueceu"])
        return (1 if m["estado"] == "melhorando" else 3, -days_between(m["ultima"], hoje))

    def best(c):
        grau = medidas[c]["grau"] if c in medidas else min(p["grau"] for p in por[c])
        if conceito:   # treino de um assunto só: vai também ao próximo degrau, senão faltaria questão
            grau = min((p["grau"] for p in por[c] if p["grau"] > grau), default=grau)
        # a certa de hoje não volta hoje; depois, a do degrau; entre iguais, a que ele não vê há mais tempo
        livres = [p for p in por[c]
                  if not (p["id"] in ultima and ultima[p["id"]]["dia"] == hoje and ultima[p["id"]]["certo"])]
        return sorted((p for p in livres if p["grau"] <= grau),
                      key=lambda p: (grau - p["grau"], p["id"] in ultima, ultima.get(p["id"], {}).get("quando", 0)))

    filas = [f for c in sorted(por, key=lambda c: (urgency(c), c)) if (f := best(c))]
    saida = []
    while filas and len(saida) < quantas:   # uma de cada conceito; se faltar, a segunda de cada
        saida += [f.pop(0) for f in filas][:quantas - len(saida)]
        filas = [f for f in filas if f]
    return sorted(saida, key=lambda p: p["grau"])
