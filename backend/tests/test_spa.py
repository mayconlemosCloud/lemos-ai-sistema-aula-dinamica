from pathlib import Path

import pytest

from app.core import config


@pytest.fixture
def dist():
    (config.DIST / "assets").mkdir(parents=True)
    (config.DIST / "index.html").write_text("<p>app</p>", encoding="utf8")
    (config.DIST / "assets/app.js").write_text("1", encoding="utf8")
    (config.DIST.parent / "segredo.txt").write_text("segredo", encoding="utf8")


@pytest.mark.parametrize("address", ["/", "/aulas", "/aula/dado?modo=revisao", "/treino?c=dado.sensivel",
                                     "/checklist.html#estou", "/aula.html?a=dado", "/progresso"])
def test_screen_addresses_go_to_the_index(dist, client, address):
    r = client.get(address)
    assert r.status_code == 200 and r.text == "<p>app</p>"


def test_files_are_served(dist, client):
    r = client.get("/assets/app.js")
    assert r.text == "1" and r.headers["content-type"].startswith("text/javascript")


@pytest.mark.parametrize("method,address", [("get", "/api"), ("get", "/api/nada"), ("post", "/api/nada/outra"),
                                            ("delete", "/api/progresso/x"), ("get", "/assets/sumiu.js"),
                                            ("get", "/js/estado.js.map/../../assets/x")])
def test_unknown_api_and_assets_are_404_json(dist, client, method, address):
    r = client.request(method, address)
    assert r.status_code == 404 and r.json()["detail"]


def test_cannot_leave_the_folder(dist, client):
    for address in ("/..%2Fsegredo.txt", "/%2e%2e/segredo.txt", "/assets/..%2F..%2Fsegredo.txt"):
        assert "segredo" not in client.get(address).text


@pytest.mark.parametrize("address", ["/%5C%5C127.0.0.1%5Cnada%5Cx", "/%2F%2F127.0.0.1%2Fnada%2Fx", "/C:%5CWindows%5Cwin.ini",
                                     "/assets%5Capp.js", "/C:%2FWindows%2Fwin.ini"])
def test_network_and_drive_paths_never_touch_the_disk(dist, client, monkeypatch, address):
    seen = []
    resolve = Path.resolve
    monkeypatch.setattr(Path, "resolve", lambda self, *a, **k: seen.append(str(self)) or resolve(self, *a, **k))
    assert client.get(address).text == "<p>app</p>"
    assert set(seen) <= {str(config.DIST)}


def test_without_build_says_what_to_do(client):
    r = client.get("/")
    assert r.status_code == 503 and "Estudo.cmd" in r.text
    assert client.get("/vivo").json() == {"estudo": True, "versao": 2}


def test_receive_page_posts_with_the_key_and_goes_home(client):
    page = client.get("/receber").text
    assert "/api/receber" in page and '"X-Chave"' in page and 'location.replace("/")' in page


def test_bridge_page_takes_the_browser_progress_to_the_server():
    page = (config.APP / "pages/bridge.html").read_text(encoding="utf8")
    for key in ("anpd-aulas", "anpd-edital", "anpd-fila", "anpd-passado", "#passar=",
                "http://127.0.0.1:8791/receber"):
        assert key in page
