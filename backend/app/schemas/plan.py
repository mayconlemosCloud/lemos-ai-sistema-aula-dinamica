from typing import Literal

from pydantic import BaseModel


class Option(BaseModel):
    aula: str
    nome: str
    materia: str
    erros: list[str]
    tipo: Literal["revisar", "erros", "continuar", "nova"]
    motivo: str
    botao: str
    link: str


class Plan(BaseModel):
    opcoes: list[Option]
    erros: bool
    treino: int
    feita: str | None


class Orientation(BaseModel):
    opcao: Option
    motivo: str
    dica: str
    causa: Literal["nao_sabia", "confundiu", "pegadinha", "sem_dados"]
    chamada: int
