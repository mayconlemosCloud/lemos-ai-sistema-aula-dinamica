from fastapi import APIRouter, BackgroundTasks, HTTPException

from ...schemas.common import Ok
from ...schemas.progress import Events, Finish, Finished, Progress, ProgressUpdate
from ...services import finishing, intake, student_record
from ...services import progress as progress_service

router = APIRouter(prefix="/api")


@router.get("/progresso", response_model=Progress)
def get_progress():
    return progress_service.load()


@router.put("/progresso", response_model=Ok)
def put_progress(body: ProgressUpdate):
    if not progress_service.save(body.aulas, body.edital, body.quando, body.base):
        raise HTTPException(409, "O progresso mudou em outro lugar.")
    return {"ok": True}


@router.post("/eventos", response_model=Ok)
def post_events(body: Events):
    intake.record([e.model_dump() for e in body.eventos])
    return {"ok": True}


@router.post("/terminou", response_model=Finished | Ok)
def finished(tasks: BackgroundTasks, body: Finish = Finish()):
    """Fim de aula, revisão ou treino. Marca a revisão e o edital, e a ficha é atualizada por trás, sem prender a tela."""
    lesson = body.aula and finishing.find(body.aula)
    if body.aula and not lesson:
        raise HTTPException(404, "Não achei esta aula.")
    tasks.add_task(student_record.update)
    return finishing.conclude(lesson, body.modo, body.erros) if lesson else {"ok": True}
