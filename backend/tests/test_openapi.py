from app import openapi
from app.core import config


def test_saved_contract_is_up_to_date():
    saved = (config.BACKEND / "openapi.json").read_text(encoding="utf8")
    assert saved == openapi.render(), "rode: py -3.12 -m app.openapi openapi.json"
