"""A ficha do aluno e a tela "Como estou"."""
import logging
import threading

from ..core import clock
from ..repositories import conversations, events, notes, questions
from . import ai, insight, level
from .errors import AiFailure

queue = threading.Lock()  # uma ficha por vez. É outra trava para a conversa não esperar por ela
MAX_GROUPS = MAX_ERRORS = 6


def close_firm(today):
    """Quem firmou sai da ficha, com data. Isso é conta, não opinião da IA."""
    notes.close_firm([c for c, m in insight.measures().items() if m["estado"] == "firmou"], today)


def new_errors():
    """Conceitos com erro que a IA ainda não leu, com o que ele disse nas conversas."""
    groups, said = {}, conversations.said_by_concept()
    for e in notes.recent_errors():
        groups.setdefault(e["conceito"], []).append(e)
    fresh = {c: errors[:MAX_ERRORS] for c, errors in groups.items()
             if not all(e["lido"] for e in errors[:MAX_ERRORS])
             and (len(errors) >= 2 or c in said)}   # um erro só, sem conversa, não prova nada
    return dict(list(fresh.items())[:MAX_GROUPS]), said


def update(today=None):
    """No fim da aula ou do treino. Roda sozinho, sem travar a tela."""
    today = today or clock.today()
    if not queue.acquire(blocking=False):
        return
    try:
        close_firm(today)
        # até 6 conceitos por vez; o que sobrou, ou chegou enquanto a IA lia, entra na próxima volta
        while read_once(today):
            pass
    except AiFailure as e:
        logging.getLogger("uvicorn.error").warning("ficha não atualizada: %s", e)
    finally:
        queue.release()


def prompt_entries(groups, said):
    """Numera conceitos e erros para a IA. Volta (lista para a IA, {número do erro: erro})."""
    numbered, entries = {}, []
    for n, (concept, errors) in enumerate(groups.items(), 1):
        listed = []
        for e in errors:
            numbered[len(numbered) + 1] = e
            listed.append({"numero": len(numbered), "pergunta": f"{e['titulo']} {e['texto']}".strip(),
                           "marcou": e["escolhida"] or "não sei ainda", "certa": e["certa"], "explicacao": e["porque"]})
        entries.append({"numero": n, "conceito": errors[0]["nome"], "engano_comum": errors[0]["confusao"],
                        "anotacao_que_existe": notes.active_text(concept), "erros": listed,
                        "ele_disse": said.get(concept, [])[:4]})
    return entries, numbered


def valid_notes(reply, concepts, numbered, said):
    """Anotação sem prova de verdade é jogada fora."""
    good, seen = [], set()
    for a in reply["anotacoes"]:
        n, evidence = int(a["conceito"]), sorted({int(p) for p in a["provas"]})
        if not 1 <= n <= len(concepts) or n in seen:
            continue
        concept = concepts[n - 1]
        evidence = [p for p in evidence if p in numbered and numbered[p]["conceito"] == concept]
        if len(evidence) >= 2 or evidence and concept in said:
            seen.add(n)
            good.append({"conceito": concept, "texto": ai.shorten(a["texto"], 160),
                         "provas": [numbered[p]["id"] for p in evidence]})
    return good


def read_once(today):
    groups, said = new_errors()
    if not groups:
        return False
    entries, numbered = prompt_entries(groups, said)
    call_id, reply = ai.annotate(entries, lambda r: {"anotacoes": valid_notes(r, list(groups), numbered, said)})
    notes.save(reply["anotacoes"], [e["id"] for e in numbered.values()], call_id, today)
    return True


def disagree(note_id, today=None):
    return notes.disagree(note_id, today or clock.today())


def overview(today=None):
    today = today or clock.today()
    close_firm(today)
    answers = events.answers()
    measured, names = insight.measures(answers), questions.concepts()
    by_concept, proofs = {}, {}
    for a in notes.all_notes():
        by_concept.setdefault(a["conceito_id"], []).append(a)
    for p in notes.evidence():
        proofs.setdefault(p["anotacao_id"], []).append({"dia": p["dia"], "pergunta": p["texto"],
                                                        "marcou": p["escolhida"] or "não sei ainda", "certa": p["certa"]})
    groups, released = {"voltar": [], "melhorando": [], "firmou": []}, insight.released()
    for concept, measure in measured.items():
        history = by_concept.get(concept, [])
        active = next((a for a in history if a["ate"] is None), None)
        beaten = next((a for a in reversed(history) if a["fim"] == "firmou"), None)
        groups[measure["estado"]].append({
            "id": concept, "nome": names[concept]["nome"], "aula": names[concept]["aula"],
            "materia": names[concept]["materia"], **measure, "treina": concept.split(".")[0] in released,
            "anotacao": active and {"id": active["id"], "texto": active["texto"], "desde": active["desde"],
                                    "provas": proofs.get(active["id"], [])},
            "venceu": beaten and {"texto": beaten["texto"], "ate": beaten["ate"]}})
    for items in groups.values():
        items.sort(key=lambda x: (not x["anotacao"], not x["volta"], names[x["id"]]["ordem"]))
    return {**groups, "dias": level.pace(answers, today), "respostas": len(answers)}
