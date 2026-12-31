from fastapi import APIRouter

from ...schemas.training import Training
from ...services import catalog, training

router = APIRouter(prefix="/api")


@router.get("/treino", response_model=Training)
def get_training(c: str | None = None):
    catalog.lessons()
    return {"questoes": training.questions_for(concept=c)}
