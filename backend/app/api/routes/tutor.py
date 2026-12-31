from fastapi import APIRouter, HTTPException

from ...schemas.common import Ok
from ...schemas.tutor import Message, Rating, Reply
from ...services import catalog, tutor

router = APIRouter(prefix="/api")


@router.post("/conversa", response_model=Reply)
def conversation(body: Message):
    return tutor.converse(catalog.lessons(), body.pergunta, body.momento, body.texto.strip() or "Não sei.",
                          body.conversa, body.resposta)


@router.post("/avaliar", response_model=Ok)
def rate(body: Rating):
    if not tutor.rate(body.chamada, body.ajudou):
        raise HTTPException(404, "Não achei esta resposta.")
    return {"ok": True}
