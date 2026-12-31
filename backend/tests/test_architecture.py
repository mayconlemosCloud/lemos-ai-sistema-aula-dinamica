"""Os limites entre as camadas: api -> services -> repositories -> core."""
import ast
import re
import sys

import pytest

from app.core import config

PURE = ("plan", "level", "review")
SQL = re.compile(r"\b(select\s[\s\S]*?\bfrom\b|insert\s+(or\s+\w+\s+)?into|update\s+\w+\s+set|delete\s+from|"
                 r"create\s+(table|index|trigger|view)|alter\s+table|drop\s+table|pragma\s+\w+)", re.I)
FORBIDDEN = {"core": ("api", "services", "repositories", "schemas", "main"),
             "repositories": ("api", "services", "schemas", "main"),
             "services": ("api", "schemas", "main"), "schemas": ("api", "services", "repositories", "core"),
             "api": ("repositories",)}
FILES = sorted(config.APP.rglob("*.py"))


def imports(file):
    """Os módulos importados, com os relativos resolvidos para app.algo."""
    package = ["app", *file.relative_to(config.APP).parts[:-1]]
    for node in ast.walk(ast.parse(file.read_text(encoding="utf8"))):
        if isinstance(node, ast.Import):
            yield from (a.name for a in node.names)
        elif isinstance(node, ast.ImportFrom):
            base = package[:len(package) - node.level + 1] if node.level else []
            module = ".".join([*base, *([node.module] if node.module else [])])
            yield from (f"{module}.{a.name}" for a in node.names)


def layer(file):
    return file.relative_to(config.APP).parts[0].removesuffix(".py")


@pytest.mark.parametrize("name", PURE)
def test_calculation_services_know_no_database_web_or_ai(name):
    for imported in imports(config.APP / f"services/{name}.py"):
        root = imported.split(".")[0]
        assert root in sys.stdlib_module_names and root not in ("sqlite3", "subprocess", "urllib", "http"), imported


@pytest.mark.parametrize("file", FILES, ids=lambda f: f.relative_to(config.APP).as_posix())
def test_layers_only_depend_downwards(file):
    for imported in imports(file):
        parts = imported.split(".")
        if parts[0] == "app" and len(parts) > 1:
            assert parts[1] not in FORBIDDEN.get(layer(file), ()), imported
        if layer(file) not in ("core", "repositories"):
            assert parts[0] != "sqlite3", imported
        if layer(file) not in ("api", "schemas", "main"):
            assert parts[0] not in ("fastapi", "starlette", "pydantic"), imported


@pytest.mark.parametrize("file", [f for f in FILES if layer(f) not in ("core", "repositories")],
                         ids=lambda f: f.relative_to(config.APP).as_posix())
def test_sql_only_in_repositories_and_core(file):
    for node in ast.walk(ast.parse(file.read_text(encoding="utf8"))):
        if isinstance(node, ast.Constant) and isinstance(node.value, str):
            assert not SQL.search(node.value), node.value


def test_the_sql_detector_detects():
    for sql in ("select * from x", "insert or ignore into x values (1)", "update x set a = 1", "delete from x",
                "pragma user_version"):
        assert SQL.search(sql), sql


def test_back_never_reads_inside_the_front():
    for file in FILES:
        if file.name != "config.py":
            assert "frontend/" not in file.read_text(encoding="utf8").replace("frontend/dist", ""), file
