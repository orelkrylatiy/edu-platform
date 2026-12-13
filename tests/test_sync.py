from fastapi.testclient import TestClient

from server import app as module
from server.store import Store, RevisionConflict


def test_atomic_versions_preserve_existing_data_and_retry(tmp_path, monkeypatch):
    monkeypatch.setenv("WORKSPACE_PASSWORD", "test-password")
    store = Store(tmp_path / "sync.sqlite")
    owner = store.owner()["id"]
    store.put("note", "lesson", "original", user_id=owner)
    original = store.all(user_id=owner)[0]
    assert original["revision"] == 1
    updated = store.put("note", "lesson", "device A", user_id=owner, expected_revision=1, include_revision=True)
    assert updated["revision"] == 2
    assert store.put("note", "lesson", "device A", user_id=owner, expected_revision=1, include_revision=True)["revision"] == 2
    try:
        store.put("note", "lesson", "device B", user_id=owner, expected_revision=1)
    except RevisionConflict as exc:
        assert exc.record["value"] == "device A"
        assert exc.record["revision"] == 2
    else:
        raise AssertionError("Stale write must conflict")
    assert Store(store.path).get("note", "lesson", user_id=owner) == "device A"


def test_sync_api_conflict_and_account_guard(tmp_path, monkeypatch):
    monkeypatch.setenv("WORKSPACE_PASSWORD", "test-password")
    monkeypatch.setenv("WORKSPACE_USER", "learner")
    monkeypatch.setenv("WORKSPACE_COOKIE_SECURE", "0")
    monkeypatch.setattr(module, "store", Store(tmp_path / "api-sync.sqlite"))
    client = TestClient(module.app)
    headers = {"X-Workspace": "1"}
    login = client.post("/api/auth/login", headers=headers, json={"username": "learner", "password": "test-password"})
    assert login.status_code == 200
    user_id = login.json()["user"]["id"]
    headers["X-Workspace-Account"] = str(user_id)
    url = "/api/state/task/sa-01-task-01"
    first = client.put(url, headers=headers, json={"value": True, "expected_revision": 0})
    assert first.status_code == 200
    assert first.json()["revision"] == 1
    retry = client.put(url, headers=headers, json={"value": True, "expected_revision": 0})
    assert retry.json() == first.json()
    conflict = client.put(url, headers=headers, json={"value": False, "expected_revision": 0})
    assert conflict.status_code == 409
    assert conflict.json()["detail"]["record"]["value"] is True
    assert client.put(url, headers=headers, json={"value": False, "expected_revision": 1}).json()["revision"] == 2
    wrong = {**headers, "X-Workspace-Account": str(user_id + 100)}
    assert client.get("/api/state", headers=wrong).status_code == 401
    assert client.put(url, headers=wrong, json={"value": True}).status_code == 401
    assert client.post("/api/auth/logout", headers=wrong).status_code == 401
    assert client.get("/api/state", headers=headers).status_code == 200


def test_concurrent_compare_and_set_has_one_winner(tmp_path, monkeypatch):
    from concurrent.futures import ThreadPoolExecutor
    from threading import Barrier

    monkeypatch.setenv("WORKSPACE_PASSWORD", "test-password")
    store = Store(tmp_path / "concurrent.sqlite")
    owner = store.owner()["id"]
    store.put("note", "shared", "initial", user_id=owner)
    barrier = Barrier(2)

    def update(value):
        barrier.wait()
        try:
            return store.put("note", "shared", value, user_id=owner, expected_revision=1, include_revision=True)["revision"]
        except RevisionConflict:
            return "conflict"

    with ThreadPoolExecutor(max_workers=2) as pool:
        results = list(pool.map(update, ["device A", "device B"]))
    assert results.count(2) == 1
    assert results.count("conflict") == 1


def test_offline_access_is_bounded_and_only_for_remembered_session(tmp_path, monkeypatch):
    import time

    monkeypatch.setenv("WORKSPACE_PASSWORD", "test-password")
    monkeypatch.setenv("WORKSPACE_USER", "learner")
    monkeypatch.setenv("WORKSPACE_COOKIE_SECURE", "0")
    monkeypatch.setattr(module, "store", Store(tmp_path / "offline.sqlite"))
    client = TestClient(module.app)
    headers = {"X-Workspace": "1"}
    for remember in (False, True):
        reply = client.post("/api/auth/login", headers=headers, json={"username": "learner", "password": "test-password", "remember": remember})
        assert reply.status_code == 200
        until = reply.json()["offline_until"]
        if remember:
            assert int(time.time()) < until <= int(time.time()) + 7 * 86400
            refreshed = client.get("/api/auth/me").json()["offline_until"]
            assert until <= refreshed <= int(time.time()) + 7 * 86400
        else:
            assert until is None
            assert client.get("/api/auth/me").json()["offline_until"] is None
    assert client.post("/api/auth/logout", headers=headers).status_code == 200
    assert client.get("/api/auth/me").json()["offline_until"] is None
