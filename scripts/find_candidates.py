"""Procura questões reais no banco (backend/app/data/questions/questoes.js) para o treino por nível.
py -3.12 scripts/find_candidates.py "dado(s)? sensíve" [mais expressões]   mostra as que têm todas as expressões, com a referência para copiar."""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).parent.parent
sys.path.insert(0, str(ROOT / "backend"))
from app.repositories.exam_bank import all_questions, ref

USED = ROOT / "frontend/src/content/questions.generated.ts"

if __name__ == "__main__":
    ja = USED.read_text(encoding="utf8") if USED.exists() else ""
    achou = [q for q in all_questions() if all(re.search(x, q["i"], re.I) for x in sys.argv[1:])]
    for q in achou:
        usada = " [JÁ ESTÁ NUMA AULA]" if json.dumps(q["i"], ensure_ascii=False)[1:-1] in ja else ""
        print(f"{ref(q)}\n   {q['g']} · {q['a']}{usada} · {q['i']}\n")
    print(len(achou), "questões")
