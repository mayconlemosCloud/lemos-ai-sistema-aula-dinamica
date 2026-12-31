from pydantic import BaseModel


class Ok(BaseModel):
    ok: bool


class Alive(BaseModel):
    estudo: bool
    versao: int
