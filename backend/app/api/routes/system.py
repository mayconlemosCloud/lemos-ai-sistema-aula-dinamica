"""Se está ligado, e a chegada do progresso que ficou no navegador de quando a página era um arquivo."""
import secrets

from fastapi import APIRouter, Header, HTTPException, Request
from fastapi.responses import HTMLResponse

from ...core import config
from ...schemas.common import Alive, Ok
from ...schemas.progress import Arrival
from ...services import intake

router = APIRouter()


@router.get("/vivo", response_model=Alive)
def alive():
    return {"estudo": True, "versao": config.API_VERSION}


@router.get("/receber", response_class=HTMLResponse)
def receive_page():
    """Outro site pode abrir este endereço com um progresso inventado.
    Por isso ele só entra junto da chave, que o abrir.py lê do disco."""
    return HTMLResponse(config.RECEIVE_PAGE.read_text(encoding="utf8"))


@router.post("/api/receber", response_model=Ok)
def receive(arrival: Arrival, request: Request, x_chave: str = Header("")):
    if not secrets.compare_digest(x_chave.encode(), request.app.state.key.encode()):
        raise HTTPException(403, "Abra pelo Estudo.cmd.")
    intake.receive(arrival.aulas, arrival.edital, [e.model_dump() for e in arrival.eventos])
    return {"ok": True}
