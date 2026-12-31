"""Leitura de perguntas e conceitos."""
import json

from ..core import database


def active():
    return database.query("select id, aula_id as aula, conceito_id as conceito, grau, uso from perguntas where ativa = 1")


def find(id):
    rows = database.query("""select p.aula_id, p.conceito_id, p.alvo, p.origem, p.grau, c.nome as conceito, c.confusao,
                                    v.titulo, v.texto, v.opcoes, v.certa, v.porque
                             from perguntas p join conceitos c on c.id = p.conceito_id join versoes v on v.pergunta_id = p.id
                             where p.id = ? order by v.id desc limit 1""", id)
    return rows[0] | {"opcoes": json.loads(rows[0]["opcoes"])} if rows else None


def concepts():
    rows = database.query("""select c.id, c.nome, c.ordem, a.nome as aula, a.materia
                             from conceitos c join aulas a on a.id = c.aula_id""")
    return {r["id"]: r for r in rows}
