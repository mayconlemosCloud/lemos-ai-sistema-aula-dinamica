"""Monta as telas se precisar, liga o servidor do estudo se estiver desligado e abre a página. Quem chama é o Estudo.cmd."""
import json
import shutil
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent
BACKEND, FRONTEND = ROOT / "backend", ROOT / "frontend"
STORAGE = BACKEND / "storage"
BRIDGE = BACKEND / "app/pages/bridge.html"
PORT, API_VERSION = 8791, 2
CHROME = Path("C:/Program Files/Google/Chrome/Application/chrome.exe")
# o servidor continua ligado depois que a janela do Estudo.cmd fecha
DETACHED = getattr(subprocess, "DETACHED_PROCESS", 0) | getattr(subprocess, "CREATE_NEW_PROCESS_GROUP", 0)
OLD_SERVER = ("Há um servidor do estudo da versão anterior ainda ligado, e não vou abrir a versão velha.\n"
              "Reinicie o computador (ou feche o pythonw.exe no Gerenciador de Tarefas) e abra o Estudo.cmd de novo.")


class BuildError(Exception):
    pass


def server_state(body):
    """O que respondeu em /vivo: "off" (nada ou outro programa), "old" (estudo de versão anterior) ou "current"."""
    try:
        answer = json.loads(body)
        if answer["estudo"] is not True:
            return "off"
        version = answer.get("versao", 1)
        return "current" if version >= API_VERSION else "old"
    except (TypeError, ValueError, KeyError, AttributeError):
        return "off"


def probe():
    try:
        with urllib.request.urlopen(f"http://127.0.0.1:{PORT}/vivo", timeout=1) as r:
            return server_state(r.read())
    except OSError:
        return "off"


def sources(frontend):
    files = [frontend / n for n in ("index.html", "package.json", "package-lock.json", "vite.config.ts")]
    files += [f for folder in ("src", "public") for f in (frontend / folder).rglob("*") if f.is_file()]
    return [f for f in files if f.is_file()]


def needs_build(frontend):
    built = frontend / "dist/index.html"
    if not built.is_file():
        return True
    return any(f.stat().st_mtime > built.stat().st_mtime for f in sources(frontend))


def build_commands(frontend, npm):
    """Na ordem: instalar (se falta), gerar o lessons.json do back (se o front tiver o comando) e montar."""
    scripts = json.loads((frontend / "package.json").read_text(encoding="utf8")).get("scripts", {})
    commands = [] if (frontend / "node_modules").is_dir() else [[npm, "ci"]]
    if "export-lessons" in scripts:
        commands.append([npm, "run", "export-lessons"])
    return commands + [[npm, "run", "build"]]


def ensure_build(frontend, run=subprocess.run, which=shutil.which):
    """Deixa frontend/dist em dia. Volta um aviso se precisou ficar com as telas anteriores."""
    if not needs_build(frontend):
        return None
    print("Montando as telas. Na primeira vez pode demorar alguns minutos…", flush=True)
    try:
        npm = which("npm")
        if not npm:
            raise BuildError("o Node.js (npm) não está instalado")
        for command in build_commands(frontend, npm):
            run(command, cwd=frontend, check=True)
        if not (frontend / "dist/index.html").is_file():
            raise BuildError("o build terminou sem gerar o dist/index.html")
    except (BuildError, OSError, ValueError, subprocess.CalledProcessError) as e:
        if (frontend / "dist/index.html").is_file():
            return f"AVISO: não consegui montar as telas novas ({e}). Vou usar as anteriores."
        raise BuildError(f"Não consegui montar as telas: {e}") from e
    return None


def start_server():
    STORAGE.mkdir(exist_ok=True)
    python = Path(sys.executable).with_name("pythonw.exe")
    with open(STORAGE / "servidor.log", "w") as log:
        subprocess.Popen([str(python), "-m", "uvicorn", "app.main:app", "--host", "127.0.0.1", "--port", str(PORT)],
                         cwd=BACKEND, stdout=log, stderr=log, creationflags=DETACHED)


def wait_server(check=probe, pause=time.sleep, tries=120):
    """Espera até 60 s: na primeira vez o banco antigo é copiado antes de responder."""
    for _ in range(tries):
        if check() == "current":
            return True
        pause(.5)
    return False


def bridge_url(bridge, key):
    """A página-ponte é aberta como arquivo para enxergar o progresso que ficou guardado no navegador."""
    return bridge.as_uri() + "#passar=" + key


def main():
    state = probe()
    if state == "old":
        sys.exit(OLD_SERVER)
    try:
        warning = ensure_build(FRONTEND)
    except BuildError as e:
        sys.exit(str(e))
    if state == "off":
        start_server()
        if not wait_server():
            sys.exit("O servidor não ligou. Veja backend/storage/servidor.log")
    key = STORAGE / "estudo.chave"
    subprocess.Popen([str(CHROME), bridge_url(BRIDGE, key.read_text() if key.exists() else "")])
    if warning:
        print(warning)
        if sys.stdin and sys.stdin.isatty():
            input("Aperte Enter para fechar esta janela.")


if __name__ == "__main__":
    main()
