from typing import Any, Literal

from pydantic import BaseModel, Field


class Event(BaseModel):
    id: str = Field(max_length=60)
    dia: str = Field(pattern=r"^\d{4}-\d\d-\d\d$")
    quando: int
    aula: str = Field(max_length=40)
    tipo: Literal["resposta", "outro_jeito"]
    alvo: str | None = Field(None, max_length=60)
    certo: bool | None = None
    repete: bool = False
    modo: Literal["aula", "revisao", "erros", "treino"] = "aula"
    dica: int = Field(0, ge=0, le=5)
    conceito: str | None = Field(None, max_length=40)
    escolhida: str | None = Field(None, max_length=200)


class Events(BaseModel):
    eventos: list[Event] = Field(max_length=5000)


class Progress(BaseModel):
    """Por aula: p (passo em que parou), r (respostas do meio), feito, rev, n. No edital: assunto -> 1 ou 2."""

    aulas: dict[str, dict]
    edital: dict[str, int]
    quando: int


class ProgressUpdate(Progress):
    base: int | None = None   # hora do último progresso que este navegador viu do servidor


class Arrival(BaseModel):
    aulas: dict[str, dict] = {}
    edital: dict[str, int] = {}
    eventos: list[Event] = Field([], max_length=5000)


class Finish(BaseModel):
    aula: str | None = Field(None, max_length=40)   # vazio: terminou um treino, que não mexe nas revisões
    modo: Literal["aula", "revisao", "erros"] = "aula"
    erros: int = Field(0, ge=0)


class Finished(BaseModel):
    situacao: Literal["estudou", "refez", "cedo", "firmou", "nao_firmou", "erros"]
    dias: int | None
    estado: dict[str, Any]
    edital: dict[str, int]
    quando: int
