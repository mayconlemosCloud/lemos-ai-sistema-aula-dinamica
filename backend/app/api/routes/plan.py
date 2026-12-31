from fastapi import APIRouter

from ...schemas.plan import Orientation, Plan
from ...services import today

router = APIRouter(prefix="/api")


@router.get("/plano", response_model=Plan)
def get_plan():
    return today.view()


@router.post("/orientacao", response_model=Orientation)
def orientation():
    return today.orientation()
