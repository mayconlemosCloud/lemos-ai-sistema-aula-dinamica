from pydantic import BaseModel


class TrainingQuestion(BaseModel):
    aula: str
    alvo: str
    conceito: str
    grau: int
    uso: str
    origem: str
    texto: str
    certa: str
    porque: str
    explicar: bool


class Training(BaseModel):
    questoes: list[TrainingQuestion]
