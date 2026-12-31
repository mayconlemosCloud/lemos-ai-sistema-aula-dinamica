from fastapi import APIRouter, HTTPException

from ...schemas.common import Ok
from ...schemas.record import Overview
from ...services import catalog, student_record

router = APIRouter(prefix="/api")


@router.get("/como-estou", response_model=Overview)
def overview():
    catalog.lessons()
    return student_record.overview()


@router.post("/anotacao/{id}/discordo", response_model=Ok)
def disagree(id: int):
    if not student_record.disagree(id):
        raise HTTPException(404, "Esta anotação já não está na ficha.")
    return {"ok": True}
