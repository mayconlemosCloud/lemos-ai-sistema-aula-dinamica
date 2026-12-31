"""Servidor do estudo: entrega as telas, guarda o rendimento e monta o plano do dia. Só atende este computador."""
import secrets
from contextlib import asynccontextmanager

from fastapi import FastAPI

from .api import errors, security, spa
from .api.routes import plan, progress, record, system, training, tutor
from .core import config
from .services import catalog


@asynccontextmanager
async def lifespan(app):
    catalog.lessons()
    app.state.key = secrets.token_urlsafe(24)   # nova a cada vez que liga. Só quem lê este computador a conhece
    config.database_file().with_suffix(".chave").write_text(app.state.key)
    yield


def create_app(dist=None):
    app = FastAPI(title="Aula Dinâmica", lifespan=lifespan)
    security.protect(app)
    errors.register(app)
    for module in (system, progress, plan, tutor, training, record):
        app.include_router(module.router)
    spa.serve(app, dist or config.DIST)   # por último: pega o que sobrou
    return app


app = create_app()
