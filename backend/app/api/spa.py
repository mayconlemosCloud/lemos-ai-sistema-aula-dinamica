"""Entrega as telas montadas (frontend/dist). Endereço que não é arquivo volta ao index.html, menos os de /api."""
import mimetypes

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse, PlainTextResponse

# no Windows o tipo vem do registro e, em algumas máquinas, .js sai como texto: o navegador recusa o módulo
for suffix, kind in ((".js", "text/javascript"), (".css", "text/css"), (".svg", "image/svg+xml"), (".woff2", "font/woff2")):
    mimetypes.add_type(kind, suffix)

NOT_BUILT = "As telas ainda não foram montadas. Abra pelo Estudo.cmd."


def leaves_folder(path):
    """No Windows, só consultar um caminho como \\\\maquina\\pasta já liga para a outra máquina: recusa antes de tocar no disco."""
    return path.startswith("/") or "\\" in path or ":" in path


def serve(app: FastAPI, dist):
    @app.api_route("/api/{path:path}", methods=["GET", "POST", "PUT", "PATCH", "DELETE"], include_in_schema=False)
    def unknown_api(path: str):
        raise HTTPException(404, "Não existe este endereço.")

    @app.api_route("/{path:path}", methods=["GET", "HEAD"], include_in_schema=False)
    def page(path: str):
        root = dist.resolve()
        if path and not leaves_folder(path):
            file = (root / path).resolve()
            if file.is_relative_to(root) and file.is_file():
                return FileResponse(file)
        if path == "api" or path.startswith("assets/"):
            raise HTTPException(404, "Não existe este endereço.")
        if (index := root / "index.html").is_file():
            return FileResponse(index)
        return PlainTextResponse(NOT_BUILT, 503)
