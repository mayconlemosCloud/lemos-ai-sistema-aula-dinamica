"""Lista todos os concursos do Cebraspe (2022-2026) e os arquivos de prova/gabarito de cada um."""
import json, time, urllib.request, urllib.parse, pathlib, sys
from concurrent.futures import ThreadPoolExecutor
API = "https://apis.cebraspe.org.br/cebraspe/eventos"
DADOS = pathlib.Path(__file__).parent.parent / "backend/app/data/questions"; DADOS.mkdir(parents=True, exist_ok=True)

def get(url):
    for t in range(3):
        try:
            with urllib.request.urlopen(url, timeout=60) as r: return json.load(r)
        except Exception as e:
            erro = e; time.sleep(2 * (t + 1))
    print("FALHOU", url, erro, file=sys.stderr)

grupos = get(f"{API}/tipo/concursos/")
eventos = {e["eventoURL"]: e for g in grupos for e in g["eventos"] if 2022 <= (e["eventoAno"] or 0) <= 2026}
print("fases:", {g["faseEvento"]: len(g["eventos"]) for g in grupos}, "| 2022-2026:", len(eventos))

def fetch_event(url):
    d = get(f"{API}/{urllib.parse.quote(url)}"); time.sleep(0.3)
    if not d: return None
    return {"url": url, "nome": d["eventoNomeAbreviado"], "ano": d["eventoAno"],
            "cargos": [" ".join(c["area"].split()) for c in d.get("eventoCargos") or []],
            "arquivos": [{"nome": a["nomeArquivo"], "desc": " ".join((a["descricaoArquivo"] or "").split()), "data": a["dataArquivo"]}
                         for a in d.get("arquivosGabarito") or []]}
with ThreadPoolExecutor(3) as p: res = [r for r in p.map(fetch_event, eventos) if r]
(DADOS / "censo.json").write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf8")
print("lidos:", len(res), "com arquivos:", sum(bool(r["arquivos"]) for r in res))
