"""Confere o gabarito extraído contra os PDFs oficiais de 'justificativas de alteração de gabarito' (fonte independente)."""
import json, re, collections, urllib.request
from concurrent.futures import ThreadPoolExecutor
import download_exams as P
G = collections.defaultdict(dict)
for ev, k, nome, p, g, b in P.exam_pairs():
    m = re.fullmatch(r"CONHECIMENTOS ESPECIFICOS CARGO (\d+)", k)
    if m: G[ev["url"]][int(m[1])] = g
def check_exam(u):
    out = []
    try:
        d = json.load(urllib.request.urlopen(f"https://apis.cebraspe.org.br/cebraspe/eventos/{u}", timeout=30))
        for a in d["arquivosEdital"]:
            s = P.unaccented(a["descricaoArquivo"] or "")
            if "JUSTIFICATIVA" not in s or "ALTERA" not in s or "FORMACAO" in s: continue
            cargo = None
            for l in P.pdf_text(u, a["nomeArquivo"], True).splitlines():
                l2 = P.unaccented(l)
                if re.match(r"\s*(CARGO|CONHECIMENTOS|BLOCO|PROVA)", l2):
                    m = re.match(r"\s*(?:CONHECIMENTOS ESPECIFICOS\W+)?CARGO (\d+)\s*[:–-]", l2); cargo = int(m[1]) if m else None
                m = re.match(r"\s*(\d{1,3})\s+([CE])\s+([CE–-])\s+Deferido", l)
                if m and cargo in G[u]: out.append((u, cargo, int(m[1]), m[3] if m[3] in "CE" else "X"))
    except Exception as e: print("pulado", u, repr(e)[:80])
    return out
with ThreadPoolExecutor(5) as ex: L = [x for y in ex.map(check_exam, list(G)) for x in y]
bate, dif, fora = 0, [], 0
for u, c, n, v in L:
    g = P.answer_key(P.pdf_text(u, G[u][c], True)); r = g.get(n)
    if not g: fora += 1; continue          # múltipla escolha: não entra no banco
    if r == v: bate += 1
    else: dif.append((u, c, n, v, r))
print("concursos", len({l[0] for l in L}), "itens alterados conferidos", len(L), "iguais", bate, "fora do banco", fora, "diferentes", len(dif)); print(dif[:12])
