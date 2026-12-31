from typing import Literal

from pydantic import BaseModel


class Trend(BaseModel):
    antes: int
    agora: int
    de: int


class Proof(BaseModel):
    dia: str
    pergunta: str
    marcou: str
    certa: str


class Note(BaseModel):
    id: int
    texto: str
    desde: str
    provas: list[Proof]


class Beaten(BaseModel):
    texto: str
    ate: str


class Concept(BaseModel):
    id: str
    nome: str
    aula: str
    materia: str
    estado: Literal["voltar", "melhorando", "firmou"]
    grau: int
    maximo: int
    respostas: int
    certas: int
    ultima: str
    esqueceu: bool
    volta: bool
    seguidos: int
    tendencia: Trend | None
    treina: bool
    anotacao: Note | None
    venceu: Beaten | None


class Overview(BaseModel):
    voltar: list[Concept]
    melhorando: list[Concept]
    firmou: list[Concept]
    dias: int
    respostas: int
