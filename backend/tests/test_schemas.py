import pytest
from fastapi.routing import APIRoute
from pydantic import ValidationError

from app.main import create_app
from app.schemas.plan import Plan
from app.schemas.progress import Finish, Progress
from app.schemas.tutor import Message


def api_routes():
    schema = create_app().openapi()
    return [(path, method, spec) for path, methods in schema["paths"].items() for method, spec in methods.items()]


def test_every_route_declares_what_it_returns():
    for path, method, spec in api_routes():
        content = spec["responses"]["200"]["content"]
        if path == "/receber":   # é uma página
            assert "text/html" in content
        else:
            assert content["application/json"]["schema"], (method, path)


def test_no_address_disappeared():
    found = {(m, p) for p, m, _ in api_routes()}
    assert found == {("get", "/vivo"), ("get", "/receber"), ("post", "/api/receber"), ("get", "/api/progresso"),
                     ("put", "/api/progresso"), ("post", "/api/eventos"), ("get", "/api/plano"),
                     ("post", "/api/orientacao"), ("post", "/api/conversa"), ("post", "/api/avaliar"),
                     ("get", "/api/treino"), ("post", "/api/terminou"), ("get", "/api/como-estou"),
                     ("post", "/api/anotacao/{id}/discordo")}


FIELDS = {"Event": "id dia quando aula tipo alvo certo repete modo dica conceito escolhida", "Events": "eventos",
          "Progress": "aulas edital quando", "Arrival": "aulas edital eventos", "Finish": "aula modo erros",
          "Message": "pergunta momento texto conversa resposta", "Rating": "chamada ajudou"}


def test_input_fields_are_the_same_as_before():
    components = create_app().openapi()["components"]["schemas"]
    for name, fields in FIELDS.items():
        found = next(v for k, v in components.items() if k in (name, f"{name}-Input"))
        assert set(found["properties"]) == set(fields.split()), name


def test_attribute_and_header_inputs():
    spec = create_app().openapi()["paths"]
    assert [p["name"] for p in spec["/api/treino"]["get"]["parameters"]] == ["c"]
    assert [p["name"] for p in spec["/api/receber"]["post"]["parameters"]] == ["x-chave"]


def test_defaults_and_limits():
    assert Finish().model_dump() == {"aula": None, "modo": "aula", "erros": 0}
    for bad in (lambda: Finish(erros=-1), lambda: Message(pergunta="a", momento="antes", texto="x" * 601),
                lambda: Progress(aulas={}, edital={"a": "b"}, quando=1),
                lambda: Plan(opcoes=[], erros=False, treino=0)):
        with pytest.raises(ValidationError):
            bad()


def test_routes_do_not_repeat():
    routes = [(r.path, m) for r in create_app().routes if isinstance(r, APIRoute) for m in r.methods]
    assert len(routes) == len(set(routes))
