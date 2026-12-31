"""Junta as partes, tira repetidas, classifica nas matérias do edital (Dados e Regulação) e mede os padrões da banca."""
import json, re, pathlib, collections
R = pathlib.Path(__file__).parent.parent
provas = [r for i in range(3) for r in json.loads((R / f"backend/app/data/questions/parte{i}.json").read_text(encoding="utf8")) if "erro" not in r]
I = re.I
# (matéria, bloco, regra no enunciado do grupo, regra no item). A primeira que bater vence.
M = [
 ("Proteção de dados e LGPD", "B", r"LGPD|prote[çc][ãa]o de dados|13\.709|dados pessoais|\bANPD\b", None),
 ("ECA Digital e Marco Civil", "B", r"ECA Digital|15\.211|Marco Civil|12\.965", None),
 ("Regulação", "E", r"regula[çc][ãa]o (econ|d[eo]s? (mercado|servi))|ag[êe]ncias? reguladora|regulat[óo]ri|teoria da captura|13\.848|10\.411|sandbox", None),
 ("Economia", "E", r"microeconom|falhas? de mercado|economia do setor p|externalidade|estruturas? de mercado|fun[çc][õo]es do governo|bens p[úu]blicos.*mercado|oligop|monop[óo]li", None),
 ("Aprendizado de máquina e IA", "E", r"aprendizado (de m[áa]quina|supervision|profundo)|machine learning|deep learning|redes? neura|intelig[êe]ncia artificial|linguagem natural|\bLLMs?\b|random forest|\bSVM\b|\bKNN\b|agrupamento|cluster", None),
 ("Ciência de dados e BI", "E", r"ci[êe]ncia de dados|CRISP|minera[çc][ãa]o de dados|big data|business intelligence|\bBI\b|data ?(warehouse|lake|mart|mesh)|modelagem dimensional|governan[çc]a de dados|qualidade dos dados|visualiza[çc][ãa]o.*dados|an[áa]lise explorat[óo]ria|\bETL\b|geoprocessamento", None),
 ("Bancos de dados e SQL", "E", r"bancos? de dados|\bSQL\b|\bSGBD|modelo relacional|modelagem relacional|NoSQL", None),
 ("Python e programação", "E", r"\bPython\b|\bpandas\b", None),
 ("Estatística", "E", r"estat[íi]stic(a|as|o)\b.*(descritiva|inferen|amostr|dados)|probabilidade|amostra|regress[ãa]o|testes? de hip[óo]tese|vari[áa]ve(l|is) aleat[óo]ria|distribui[çc][ãa]o normal|intervalos? de confian[çc]a|correla[çc][ãa]o|vari[âa]ncia", None),
 ("Ética pública e Lei 8.112", "B", r"1\.171|[ée]tica (p[úu]blica|no servi|profissional do servidor)|c[óo]digo de [ée]tica|8\.112", None),
 ("Direito administrativo", "B", r"direito administrativo|atos? administrativo|poder(es)? (administrativ|de pol[íi]cia)|9\.784|14\.133|licita[çc]|improbidade|8\.429|responsabilidade civil do Estado|organiza[çc][ãa]o administrativa|princ[íi]pios.*administra[çc][ãa]o p[úu]blica|servi[çc]os p[úu]blicos|agentes p[úu]blicos", None),
 ("Português", "B", r"gramatic|sentidos? (do|e )|aspectos (lingu|sem[âa]ntic|sint[áa]tic|estrutura)|mecanismos de coes|reda[çc][ãa]o oficial|correspond[êe]ncia oficial|Manual de Reda|ideias (do|veiculadas|e)", None),
]
M = [(a, b, re.compile(c, I)) for a, b, c, _ in M]
def subject_of(ctx, item):
    cmd = "\n".join(l for l in ctx.splitlines() if not l.isupper())[-700:]
    for alvo in (cmd[max(0, cmd.lower().rfind("julgue") - 330):], ):
        for a, b, rx in M:
            if rx.search(alvo): return a, b
    if re.search(r"LGPD|13\.709|\bANPD\b", item): return "Proteção de dados e LGPD", "B"
    return None, None

vistos, Q, todas, sem_texto = set(), [], [], 0
for ip, p in enumerate(sorted(provas, key=lambda r: -r["ano"])):
    ns = [q["n"] for q in p["questoes"]]
    textos = {}                                   # "CB1A1" -> texto-base, para os grupos seguintes que só o citam
    for q in p["questoes"]:
        for cod in re.findall(r"^\W*[Tt]exto (C[A-Z]\w+)", q["ctx"], re.M):
            if len(q["ctx"]) > 700: textos.setdefault(cod, q["ctx"])
    for k, q in enumerate(p["questoes"]):
        if not q["ok"] or (k + 1 < len(ns) and ns[k + 1] != q["n"] + 1): continue      # vizinho perdido: texto pode ter colado
        if not re.search(r"[.!?”\")]$", q["item"]): continue
        ch = re.sub(r"\W", "", q["item"].lower())
        if ch in vistos: continue
        vistos.add(ch); todas.append(q)
        m, b = subject_of(q["ctx"], q["item"])
        if not m: continue
        ctx, base_txt = q["ctx"], ""
        cod = re.search(r"texto (C[A-Z]\w+)", ctx[-400:] + " " + q["item"])
        if cod and len(ctx) < 700:
            base_txt = textos.get(cod[1], "")
            if not base_txt: sem_texto += 1; continue          # sem o texto não dá para responder
            base_txt = re.split(r"\n(?=[^\n]*[Jj]ulgue)", base_txt)[0]
        elif m == "Português" and len(ctx) < 700: sem_texto += 1; continue
        Q.append({"m": m, "b": b, "c": (base_txt + "\n\n" + ctx).strip(), "i": q["item"], "g": q["gab"], "n": q["n"], "o": p["concurso"], "a": p["ano"],
                  "p": p["pdf"], "t": p["gabarito"]})
print("provas", len(provas), "concursos", len({p["url"] for p in provas}), "questões únicas", len(todas), "nas matérias da ANPD", len(Q), "descartadas sem texto-base", sem_texto)
for k, v in collections.Counter(q["m"] for q in Q).most_common(): print(f"{v:5} {k}")
base = sum(q["gab"] == "E" for q in todas) / len(todas); print(f"\nErrado no geral: {base:.1%}")
T = [("sempre", r"\bsempre\b"), ("nunca/jamais", r"\b(nunca|jamais)\b"), ("somente/apenas", r"\b(somente|apenas)\b"), ("exclusivamente", r"\bexclusiv(amente|[oa]s?)\b"),
     ("todos/qualquer", r"\b(tod[oa]s?|qualquer)\b"), ("independentemente", r"\bindependentemente\b"), ("vedado/proibido", r"\b(vedad|pro[íi]b)"),
     ("deve/obrigatório", r"\b(dever?[áã]o?|deve|devem|obrigat[óo]ri\w+)\b"), ("pode/podem", r"\b(pode|podem|poder[áã]o?)\b"), ("em regra", r"\bem regra\b|\bvia de regra\b"),
     ("prescinde/dispensa", r"\b(prescind|dispensa)"), ("entre outros", r"\bentre outr|, por exemplo"), ("sem exceção/em hipótese alguma", r"hip[óo]tese alguma|nenhuma hip|sem exce[çc]")]
P = []
for nome, rx in T:
    s = [q for q in todas if re.search(rx, q["item"], I)]; e = sum(q["gab"] == "E" for q in s)
    P.append({"termo": nome, "n": len(s), "errado": round(100 * e / len(s))}); print(f"{nome:32} n={len(s):5} errado={100*e/len(s):.0f}%")
tam = sorted(todas, key=lambda q: len(q["item"])); t3 = len(tam) // 3
for nome, s in (("curtas", tam[:t3]), ("médias", tam[t3:2*t3]), ("longas", tam[2*t3:])): print(nome, len(s[0]["item"]), len(s[-1]["item"]), f"errado={sum(q['gab']=='E' for q in s)/len(s):.0%}")
meta = {"provas": len(provas), "concursos": len({p["url"] for p in provas}), "unicas": len(todas), "errado": round(100 * base), "padroes": P}
(R / "backend/app/data/questions/questoes.js").write_text("window.META=" + json.dumps(meta, ensure_ascii=False) + ";\nwindow.QUESTOES=" + json.dumps(Q, ensure_ascii=False, separators=(",", ":")) + ";", encoding="utf8")
print((R / "backend/app/data/questions/questoes.js").stat().st_size // 1024, "KB")
