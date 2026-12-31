"""Grava o contrato da API, de onde o front gera os tipos: py -3.12 -m app.openapi openapi.json"""
import json
import sys
from pathlib import Path

from .main import create_app


def render():
    return json.dumps(create_app().openapi(), ensure_ascii=False, indent=2) + "\n"


if __name__ == "__main__":
    Path(sys.argv[1] if len(sys.argv) > 1 else "openapi.json").write_text(render(), encoding="utf8", newline="\n")
