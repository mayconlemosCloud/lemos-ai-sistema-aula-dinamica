"""Baixa provas C/E relevantes + gabarito definitivo e extrai questão por questão.
uso: provas.py PARTE TOTAL [LIMITE]   (partes independentes rodam em paralelo)"""
import json, re, sys, subprocess, tempfile, pathlib, urllib.request, urllib.parse, time, unicodedata
from concurrent.futures import ThreadPoolExecutor
RAIZ = pathlib.Path(__file__).parent.parent
CENSO = json.loads((RAIZ / "backend/app/data/questions/censo.json").read_text(encoding="utf8"))
CACHE = pathlib.Path(tempfile.gettempdir()) / "cebraspe_txt"; CACHE.mkdir(exist_ok=True)
def unaccented(s):
    return unicodedata.normalize("NFD", s).encode("ascii", "ignore").decode().upper()

# cargos cujo conteúdo específico cai na ANPD (dados, TI, regulação, economia, direito, gestão)
AREA = re.compile(r"DADOS|TECNOLOG\w* DA INFORM|INFORMATIC|SISTEMAS|COMPUTAC|SOFTWARE|REGULA|ECONOM|ESTATIST|DIREITO|JURIDIC|"
                  r"ADMINISTRA|GESTAO|POLITICAS PUB|CONTROLE EXTERNO|AUDITOR|CIBER|SEGURANCA DA INF|INFRAESTRUTURA|QUALQUER|GERAL|PERITO")

def exam_key(desc):
    d = unaccented(desc)
    d = re.sub(r"PROVAS? OBJE\w*|GABARITOS?|DEFINITIV\w*|OFICIA\w*|PRELIMINAR\w*|\(P\d\)", " ", d)
    return " ".join(re.findall(r"[A-Z0-9]+", d))

def exam_pairs():
    for ev in CENSO:
        gab, prova = {}, {}
        for a in ev["arquivos"]:
            d = unaccented(a["desc"])
            if re.search(r"DISCURS|PADRAO|ORAL|LIBRAS|JUSTIFIC|CAPA", d): continue
            if "GABARITO" in d:
                if "DEFINIT" in d and "PROVA E" not in d: gab[exam_key(a["desc"])] = a["nome"]
            elif "PROVA" in d: prova[exam_key(a["desc"])] = a["nome"]
        for k, p in prova.items():
            if k not in gab: continue
            basico = "BASICO" in k
            m = re.search(r"CARGOS? (\d+)$", k); nome = ""
            if m:
                nome = next((c for c in ev["cargos"] if re.match(rf"CARGO 0*{int(m[1])}\b", unaccented(c))), "")
            if basico or AREA.search(unaccented(nome) or k):
                yield ev, k, nome, p, gab[k], basico

def pdf_text(ev, nome, layout):
    f = CACHE / (re.sub(r"\W", "_", ev + "_" + nome)[-150:] + (".l" if layout else ".r") + ".txt")
    if f.exists(): return f.read_text(encoding="utf8")
    url = f"https://cdn.cebraspe.org.br/concursos/{urllib.parse.quote(ev)}/arquivos/{urllib.parse.quote(nome)}"
    for t in range(3):
        try: b = urllib.request.urlopen(url, timeout=60).read(); break
        except Exception:
            if t == 2: raise
            time.sleep(2 * (t + 1))
    with tempfile.NamedTemporaryFile(suffix=".pdf", delete=False) as h: h.write(b)
    r = subprocess.run(["pdftotext", "-enc", "UTF-8"] + (["-layout"] if layout else []) + [h.name, "-"], capture_output=True)
    pathlib.Path(h.name).unlink()
    t = r.stdout.decode("utf8", "replace"); f.write_text(t, encoding="utf8"); return t

def answer_key(t):
    g, itens = {}, []
    for l in t.splitlines():
        if re.match(r"\s*Item\b", l): itens = [int(x) for x in re.findall(r"\d+", l)]
        elif re.match(r"\s*Gabarito\b", l) and itens:
            resp = re.findall(r"[A-EX0]", l.split("abarito", 1)[1])
            if len(resp) == len(itens): g.update({i: r for i, r in zip(itens, resp) if i and r != "0"})
            itens = []
    return g

RUIM = re.compile(r"[\u0590-\u08ff\u0c00-\u0dff\u1000-\u1fff\ue000-\uf8ff\ufffd\U0001d400-\U0001d7ff]")
LIXO = re.compile(r"^(CEBRASPE\b.*|\d{2,4}\w*_?\w*N\d+|-- .* --|Espaço livre|RASCUNHO|\d+)$", re.I)
VISUAL = re.compile(r"figura|gráfico|tabela|imagem|diagrama|código|consulta|comando a seguir|exemplo a seguir|script|algoritmo a seguir|expressão a seguir", re.I)

def extract_questions(t, g):
    """Acha os itens em ordem numérica; o texto com 'julgue' entre dois itens é o enunciado do próximo grupo."""
    linhas = [l.strip() for l in t.replace("\f", "\n").splitlines()]
    t = "\n".join(l for l in linhas if l and not LIXO.match(l))
    pos, ini = [], 0
    for n in sorted(g):
        m = re.compile(rf"(?:^|(?<=\s)){n}\s+(?=[\"“‘'(\[A-ZÀ-Ý∀∃¬≠]|[a-z]\w*\b)").search(t, ini)
        if not m: pos.append((n, None, None)); continue
        pos.append((n, m.start(), m.end())); ini = m.end()
    achados = [p for p in pos if p[1] is not None]
    saida, ctx = [], ""
    if achados: ctx = t[max(0, achados[0][1] - 4000):achados[0][1]]
    for k, (n, a, b) in enumerate(achados):
        corpo = t[b:achados[k + 1][1]] if k + 1 < len(achados) else t[b:b + 900]
        prox, contexto = None, ctx
        if re.search(r"julgue", corpo, re.I):
            m = re.search(r"[.?!;:”\"]\s*\n", corpo)
            if m: corpo, prox = corpo[:m.end()], corpo[m.end():]
        elif k + 1 == len(achados):
            m = re.search(r"[.?!]\s*\n", corpo + "\n"); corpo = corpo[:m.end()] if m else corpo
        limpo = lambda s: re.sub(r"(\w)-\n(\w)", r"\1\2", s).strip()
        item = " ".join(limpo(corpo).split())
        if prox is not None: ctx = prox
        c = limpo(contexto)
        saida.append({"n": n, "item": item, "ctx": c, "gab": g[n],
            "ok": g[n] in "CE" and 25 <= len(item) <= 900 and len(c) < 4000 and bool(re.search("julgue", c, re.I))
                  and not RUIM.search(item + c) and not VISUAL.search(item + c)})
    return saida

def process_exam(x):
    ev, k, nome, p, gb, basico = x
    try:
        g = answer_key(pdf_text(ev["url"], gb, True))
        if not g: return {"erro": "múltipla escolha" if re.search(r"^\s*Quest", pdf_text(ev["url"], gb, True), re.M) else "gabarito ilegível", "id": f"{ev['url']}|{k}"}
        if set(g.values()) & set("ABD"): return {"erro": "múltipla escolha", "id": f"{ev['url']}|{k}"}
        q = extract_questions(pdf_text(ev["url"], p, False), g)
        base = f"https://cdn.cebraspe.org.br/concursos/{ev['url']}/arquivos/"
        return {"concurso": ev["nome"], "url": ev["url"], "ano": ev["ano"], "prova": k, "cargo": nome, "basico": basico,
                "pdf": base + urllib.parse.quote(p), "gabarito": base + urllib.parse.quote(gb), "itens": len(g), "questoes": q}
    except Exception as e: return {"erro": repr(e)[:120], "id": f"{ev['url']}|{k}"}

if __name__ == "__main__":
    parte, total = int(sys.argv[1]), int(sys.argv[2]); lim = int(sys.argv[3]) if len(sys.argv) > 3 else None
    P = list(exam_pairs()); print("pares relevantes:", len(P)); meus = P[parte::total][:lim]
    with ThreadPoolExecutor(3) as ex: R = list(ex.map(process_exam, meus))
    (RAIZ / f"backend/app/data/questions/parte{parte}.json").write_text(json.dumps(R, ensure_ascii=False), encoding="utf8")
    from collections import Counter
    ok = [r for r in R if "erro" not in r]
    print("provas ok", len(ok), "erros", Counter(r["erro"] for r in R if "erro" in r))
    print("itens no gabarito", sum(r["itens"] for r in ok), "achados", sum(len(r["questoes"]) for r in ok), "aproveitáveis", sum(q["ok"] for r in ok for q in r["questoes"]))
