"""Fala com o Claude Code instalado no computador. Usa a conta em que ele está conectado (o limite do plano).
Cada função recebe os dados prontos, confere o que voltou e guarda a chamada no banco. A IA não tem ferramenta nem acesso a nada."""
import hashlib
import json
import os
import shutil
import subprocess
import tempfile
import time

from ..core import config
from ..repositories import ai_calls
from . import hint_guard, prompts
from .errors import AiFailure

NOT_UNDERSTOOD = "A IA respondeu algo que não entendi. Tente de novo."
NO_HINT = "Não consegui uma pista que não entregasse a resposta. Tente responder: depois a gente vê o porquê."


def run(role, schema, data):
    """Uma pergunta, uma resposta. Volta (resposta, (tokens de entrada, tokens de saída))."""
    exe = shutil.which("claude")
    if not exe:
        raise AiFailure("O Claude Code não está instalado neste computador.")
    # sem as variáveis de outra sessão nem chave de API: vale a conta do Claude Code
    clean = {k: v for k, v in os.environ.items() if not k.upper().startswith(("CLAUDE", "ANTHROPIC"))}
    command = [exe, "-p", "--model", config.MODEL, "--effort", "medium", "--tools", "", "--setting-sources", "",
               "--strict-mcp-config", "--disable-slash-commands", "--no-session-persistence", "--output-format", "json",
               "--system-prompt", role, "--json-schema", json.dumps(schema)]
    try:
        process = subprocess.run(command, input=json.dumps(data, ensure_ascii=False), capture_output=True, text=True,
                                 encoding="utf-8", timeout=150, cwd=tempfile.gettempdir(), env=clean,
                                 creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
        reply = json.loads(process.stdout)
    except subprocess.TimeoutExpired:
        raise AiFailure("A IA demorou demais. Tente de novo.")
    except ValueError:
        raise AiFailure(NOT_UNDERSTOOD)
    except OSError:
        raise AiFailure("Não consegui abrir o Claude Code. Tente de novo.")
    if reply.get("is_error"):
        raise AiFailure(error_message(str(reply.get("result", ""))))
    usage = reply.get("usage") or {}
    spent = sum(usage.get(k) or 0 for k in ("input_tokens", "cache_creation_input_tokens", "cache_read_input_tokens"))
    return reply.get("structured_output") or reply.get("result"), (spent, usage.get("output_tokens"))


def error_message(detail):
    text = detail.lower()
    if any(x in text for x in ("authenticate", "oauth", "login", "logged")):
        return "O login do Claude Code venceu. No terminal, rode: claude auth login"
    if "limit" in text:
        return "O limite do seu plano acabou por agora. O resto continua funcionando sem a IA."
    return "A IA não respondeu. Tente de novo."


def ask(purpose, role, schema, data, check, key=None):
    """Chama, confere com `check(resposta)` e registra. Volta (id da chamada, resposta conferida)."""
    role = prompts.TEACHER + "\n" + role
    # muda sozinha quando as instruções mudam
    version = hashlib.sha256((role + json.dumps(schema)).encode()).hexdigest()[:12]
    start, output, error, usage = time.time(), None, None, (None, None)
    try:
        output, usage = run(role, schema, data)
        try:
            output = check(json.loads(output) if isinstance(output, str) else output)
        except (ValueError, KeyError, TypeError, AttributeError, IndexError):
            raise AiFailure(NOT_UNDERSTOOD)
    except Exception as e:   # qualquer falha fica registrada como falha, nunca como resposta boa
        error = str(e) or type(e).__name__
        raise
    finally:
        elapsed = int((time.time() - start) * 1000)
        call_id = ai_calls.record(purpose, key, config.MODEL, version, data, output, error, elapsed, usage)
    return call_id, output


def shorten(text, limit):
    text = str(text).strip()
    if not text:
        raise ValueError("vazio")
    return text if len(text) <= limit else text[:limit].rsplit(" ", 1)[0] + "…"


def orient(options, data, key):
    def check(reply):
        n = int(reply["escolha"])
        if not 1 <= n <= len(options) or reply["causa"] not in prompts.CAUSES:
            raise ValueError
        return {"opcao": options[n - 1], "motivo": shorten(reply["motivo"], 320), "dica": shorten(reply["dica"], 320),
                "causa": reply["causa"]}

    numbered = [{"numero": n, **{k: o[k] for k in ("tipo", "nome", "materia", "motivo")}} for n, o in enumerate(options, 1)]
    schema = prompts.object_of(escolha=prompts.NUMBER, motivo=prompts.TEXT,
                               causa=prompts.TEXT | {"enum": list(prompts.CAUSES)}, dica=prompts.TEXT)
    return ask("orientar", prompts.GUIDE, schema, {"opcoes": numbered, **data}, check, key)


def converse(question, moment, level, messages, note):
    before = moment == "antes"
    now = prompts.LAST_HINT_BEFORE if level == 5 and before else prompts.HINTS[level]
    data = {"questao": question, "conversa": messages, "anotacao": note, "agora": now}
    if before and level == 1:   # sem o gabarito na mão, a primeira pista não tem como entregar
        data["questao"] = {k: question[k] for k in ("conceito", "pergunta")}
    role = prompts.CHAT + (prompts.BEFORE_ANSWER if before else prompts.AFTER_ANSWER)
    schema = prompts.object_of(mensagem=prompts.TEXT, entendeu=prompts.YES_NO)

    def check(reply):
        return {"mensagem": shorten(reply["mensagem"], 520), "entendeu": bool(reply["entendeu"]) and moment == "depois"}

    call_id, reply = ask("conversar", role, schema, data, check)
    checked = {**question, "certa": question["gabarito"]}
    # uma segunda chance; se insistir, melhor sem pista do que com a resposta
    if before and hint_guard.reveals(reply["mensagem"], checked):
        warning = "Sua última pista contava a resposta: " + reply["mensagem"] + " Escreva outra que não conte."
        call_id, reply = ask("conversar", role, schema, data | {"aviso": warning}, check)
        if hint_guard.reveals(reply["mensagem"], checked):
            return call_id, reply | {"mensagem": NO_HINT}
    return call_id, reply


def annotate(groups, check):
    one = prompts.object_of(conceito=prompts.NUMBER, texto=prompts.TEXT, provas={"type": "array", "items": prompts.NUMBER})
    schema = prompts.object_of(anotacoes={"type": "array", "items": one})
    return ask("anotar", prompts.NOTE, schema, {"conceitos": groups}, check)
