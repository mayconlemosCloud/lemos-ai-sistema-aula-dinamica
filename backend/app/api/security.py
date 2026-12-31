"""Só atende este computador: outro site aberto no navegador não pode ler nem mudar o progresso."""
from fastapi import Request
from fastapi.responses import JSONResponse
from starlette.middleware.trustedhost import TrustedHostMiddleware


async def only_from_here(request: Request, call_next):
    headers = request.headers
    outside = (headers.get("sec-fetch-site") in ("cross-site", "same-site")
               and headers.get("sec-fetch-mode") != "navigate")
    origin = headers.get("origin")
    if outside or (request.method != "GET" and origin and origin != f"http://{headers.get('host')}"):
        return JSONResponse({"detail": "só esta página pode"}, 403)
    response = await call_next(request)
    response.headers["Cache-Control"] = "no-cache"
    return response


def protect(app):
    app.middleware("http")(only_from_here)
    app.add_middleware(TrustedHostMiddleware, allowed_hosts=["127.0.0.1", "localhost"])
