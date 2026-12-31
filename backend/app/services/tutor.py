"""O professor: a conversa sobre uma questão e a orientação do que estudar.
Regra da casa: a IA propõe, o programa confere e só então grava."""
import hashlib
import json
import threading

from ..core import clock
from ..repositories import ai_calls, conversations, events, notes, questions
from . import ai, insight, plan
from .errors import Refusal

MAX_TURNS = 12          # por conversa, para não virar bate-papo
turn = threading.Lock()   # um pedido do aluno por vez: dois toques não gastam a IA duas vezes


def converse(lessons, pergunta, momento, texto, conversa=None, resposta=None):
    question = questions.find(pergunta)
    if not question:
        raise Refusal("Não achei esta pergunta.")
    with turn:
        previous = conversa and conversations.find(conversa)
        if conversa and (not previous or previous["pergunta_id"] != pergunta or previous["momento"] != momento):
            raise Refusal("Esta conversa é de outra pergunta.")
        # a resposta errada que abriu a conversa
        wrong = events.answer(previous["resposta_id"] if previous else resposta, pergunta)
        messages = conversations.messages(conversa) if conversa else []
        if len(messages) >= MAX_TURNS:
            raise Refusal("Já conversamos bastante sobre esta. Veja a explicação e siga em frente.")
        hint = min(5, max((m["dica"] for m in messages), default=0) + 1)
        messages = [{"autor": m["autor"], "texto": m["texto"]} for m in messages] + [{"autor": "aluno", "texto": texto}]
        data = {"conceito": question["conceito"], "engano_comum": question["confusao"],
                "pergunta": insight.question_text(question), "opcoes": question["opcoes"], "gabarito": question["certa"],
                "explicacao": question["porque"],
                "texto_da_aula": insight.lesson_text(lessons, question["aula_id"], question["conceito_id"])}
        if wrong:
            data["ele_marcou"] = wrong["escolhida"] or "não sei ainda"
        call_id, reply = ai.converse(data, momento, hint, messages, notes.active_text(question["conceito_id"]))
        # só grava depois que a IA respondeu: se falhar, dá para mandar de novo
        conversa = conversations.save_turn(conversa, pergunta, question["conceito_id"], momento, wrong and wrong["id"],
                                           texto, reply["mensagem"], hint, call_id, reply["entendeu"])
    done = reply["entendeu"] or hint == 5 and momento == "antes"
    return {"conversa": conversa, "chamada": call_id, "dica": hint, "acabou": done, **reply}


def orient(lessons, answers, options, today=None):
    today = today or clock.today()
    errors = describe_errors(lessons, answers, {o["aula"] for o in options})
    if not errors:   # sem erro, a IA só repetiria o que a tela já diz
        raise Refusal("Ainda não há erro para o professor olhar.")
    data = {"rendimento": plan.performance(lessons, answers), "erros": errors}
    key = hashlib.sha256(json.dumps([today, options, data], sort_keys=True).encode()).hexdigest()
    with turn:   # a mesma pergunta no mesmo dia reaproveita a resposta
        call_id, reply = ai_calls.cached(key) or ai.orient(options, data, key)
    return reply | {"chamada": call_id}


def describe_errors(lessons, answers, lesson_ids, limit=12):
    """Os erros com a pergunta, o texto da aula e a ficha, para a IA não ter de adivinhar."""
    pending = sorted((e for i, items in plan.pending(answers).items() if i in lesson_ids for e in items),
                     key=lambda e: -e["quando"])
    names, described = {a["id"]: a["nome"] for a in lessons}, []
    for e in pending[:limit]:
        question = questions.find(e["pergunta_id"])
        described.append({"aula": names.get(e["aula"], ""), "dia": e["dia"], "conceito": question["conceito"],
                          "pergunta": insight.question_text(question), "respondeu": e["escolhida"] or "não sei ainda",
                          "certa": question["certa"], "explicacao": question["porque"],
                          "texto_da_aula": insight.lesson_text(lessons, e["aula"], e["conceito"]),
                          "anotacao": notes.active_text(e["conceito"])})
    return described


def rate(call_id, helped):
    return ai_calls.rate(call_id, helped)
