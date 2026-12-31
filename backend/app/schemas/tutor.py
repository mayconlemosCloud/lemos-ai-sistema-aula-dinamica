from typing import Literal

from pydantic import BaseModel, Field


class Message(BaseModel):
    pergunta: str = Field(max_length=100)
    momento: Literal["antes", "depois"]
    texto: str = Field(min_length=1, max_length=600)
    conversa: int | None = None
    resposta: str | None = Field(None, max_length=60)


class Reply(BaseModel):
    conversa: int
    chamada: int
    dica: int
    acabou: bool
    mensagem: str
    entendeu: bool


class Rating(BaseModel):
    chamada: int
    ajudou: bool
