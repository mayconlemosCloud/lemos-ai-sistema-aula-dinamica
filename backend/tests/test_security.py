def test_another_site_cannot_enter(client):
    headers = {"Sec-Fetch-Site": "cross-site", "Sec-Fetch-Mode": "no-cors"}
    assert client.get("/api/progresso", headers=headers).status_code == 403
    assert client.post("/api/eventos", json={"eventos": []}, headers={"Origin": "http://mau.com"}).status_code == 403
    assert client.get("/vivo", headers={"Host": "mau.com"}).status_code == 400


def test_same_site_from_another_port_cannot_read(client):
    headers = {"Sec-Fetch-Site": "same-site", "Sec-Fetch-Mode": "cors"}
    assert client.get("/api/progresso", headers=headers).status_code == 403


def test_navigation_and_own_origin_pass(client):
    headers = {"Sec-Fetch-Site": "cross-site", "Sec-Fetch-Mode": "navigate"}
    assert client.get("/receber", headers=headers).status_code == 200
    own = {"Origin": "http://127.0.0.1:8791"}
    assert client.post("/api/eventos", json={"eventos": []}, headers=own).status_code == 200


def test_nothing_is_cached(client):
    assert client.get("/vivo").headers["Cache-Control"] == "no-cache"
