import json
import os
import subprocess
import sys

import pytest

from app.core import config

sys.path.insert(0, str(config.PROJECT))
import abrir  # noqa: E402


def front(tmp_path, built=True, modules=True, scripts=("build", "export-lessons")):
    folder = tmp_path / "front"
    (folder / "src").mkdir(parents=True)
    (folder / "src/main.tsx").write_text("x")
    (folder / "package.json").write_text(json.dumps({"scripts": dict.fromkeys(scripts, "x")}))
    if modules:
        (folder / "node_modules").mkdir()
    for f in (folder / "src/main.tsx", folder / "package.json"):
        os.utime(f, (1000, 1000))
    if built:
        (folder / "dist").mkdir()
        (folder / "dist/index.html").write_text("pronto")
        os.utime(folder / "dist/index.html", (2000, 2000))
    return folder


def test_api_version_is_the_same_as_the_server():
    assert abrir.API_VERSION == config.API_VERSION


@pytest.mark.parametrize("body,state", [
    (b'{"estudo": true, "versao": 2}', "current"), (b'{"estudo":true,"versao":3}', "current"),
    (b'{"estudo": true}', "old"), (b'{"estudo": true, "versao": 1}', "old"), (b'{"estudo": false}', "off"),
    (b"<html>outro programa</html>", "off"), (b"[1]", "off"), (None, "off")])
def test_server_state(body, state):
    assert abrir.server_state(body) == state


def test_probe_without_server(monkeypatch):
    def refused(*a, **k):
        raise ConnectionRefusedError
    monkeypatch.setattr(abrir.urllib.request, "urlopen", refused)
    assert abrir.probe() == "off"


def test_needs_build(tmp_path):
    folder = front(tmp_path)
    assert not abrir.needs_build(folder)
    os.utime(folder / "src/main.tsx", (3000, 3000))
    assert abrir.needs_build(folder)


def test_without_dist_needs_build(tmp_path):
    assert abrir.needs_build(front(tmp_path, built=False))


def test_commands_install_only_when_missing(tmp_path):
    assert abrir.build_commands(front(tmp_path), "npm") == [["npm", "run", "export-lessons"], ["npm", "run", "build"]]
    bare = front(tmp_path / "b", modules=False, scripts=("build",))
    assert abrir.build_commands(bare, "npm") == [["npm", "ci"], ["npm", "run", "build"]]


def never(*a, **k):
    raise AssertionError("não era para rodar")


def test_up_to_date_runs_nothing(tmp_path):
    assert abrir.ensure_build(front(tmp_path), run=never, which=never) is None


def failing(command, **k):
    raise subprocess.CalledProcessError(1, command)


@pytest.mark.parametrize("which,run", [(lambda _: None, never), (lambda _: "npm", failing)])
def test_failed_build_uses_the_old_screens_with_a_warning(tmp_path, which, run):
    folder = front(tmp_path)
    os.utime(folder / "src/main.tsx", (3000, 3000))
    assert abrir.ensure_build(folder, run=run, which=which).startswith("AVISO")


def test_failed_build_without_old_screens_stops(tmp_path):
    with pytest.raises(abrir.BuildError):
        abrir.ensure_build(front(tmp_path, built=False), run=failing, which=lambda _: "npm")


def test_build_that_creates_nothing_stops(tmp_path):
    with pytest.raises(abrir.BuildError, match="index.html"):
        abrir.ensure_build(front(tmp_path, built=False), run=lambda *a, **k: None, which=lambda _: "npm")


def test_good_build_runs_in_the_front_folder(tmp_path):
    folder, ran = front(tmp_path, built=False), []

    def run(command, cwd, check):
        assert cwd == folder and check
        ran.append(command[1:])
        (folder / "dist").mkdir(exist_ok=True)
        (folder / "dist/index.html").write_text("novo")

    assert abrir.ensure_build(folder, run=run, which=lambda _: "npm") is None
    assert ran == [["run", "export-lessons"], ["run", "build"]]


def test_waits_for_the_server():
    states = iter(["off", "off", "current"])
    assert abrir.wait_server(check=lambda: next(states), pause=lambda _: None)
    assert not abrir.wait_server(check=lambda: "off", pause=lambda _: None, tries=3)


def test_bridge_url_carries_the_key():
    url = abrir.bridge_url(abrir.BRIDGE, "k-1")
    assert url.startswith("file:") and url.endswith("/app/pages/bridge.html#passar=k-1") and abrir.BRIDGE.is_file()


@pytest.fixture
def launcher(tmp_path, monkeypatch):
    done = {"server": 0, "opened": []}
    monkeypatch.setattr(abrir, "STORAGE", tmp_path)
    monkeypatch.setattr(abrir, "ensure_build", lambda f: None)
    monkeypatch.setattr(abrir, "start_server", lambda: done.update(server=done["server"] + 1))
    monkeypatch.setattr(abrir, "wait_server", lambda: True)
    monkeypatch.setattr(abrir.subprocess, "Popen", lambda command: done["opened"].append(command[1]))
    return done


def test_old_server_is_not_opened_silently(launcher, monkeypatch):
    monkeypatch.setattr(abrir, "probe", lambda: "old")
    with pytest.raises(SystemExit, match="versão anterior"):
        abrir.main()
    assert not launcher["opened"] and not launcher["server"]


@pytest.mark.parametrize("state,started", [("off", 1), ("current", 0)])
def test_starts_only_when_off_and_opens_the_bridge(launcher, monkeypatch, tmp_path, state, started):
    (tmp_path / "estudo.chave").write_text("abc")
    monkeypatch.setattr(abrir, "probe", lambda: state)
    abrir.main()
    assert launcher["server"] == started and launcher["opened"][0].endswith("#passar=abc")


def test_server_that_does_not_start_is_reported(launcher, monkeypatch):
    monkeypatch.setattr(abrir, "probe", lambda: "off")
    monkeypatch.setattr(abrir, "wait_server", lambda: False)
    with pytest.raises(SystemExit, match="servidor.log"):
        abrir.main()
