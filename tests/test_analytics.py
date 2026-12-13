from server.store import Store


def test_task_dates_idempotent_and_isolated(tmp_path, monkeypatch):
    monkeypatch.setenv("WORKSPACE_PASSWORD", "test-password")
    store = Store(tmp_path / "analytics.sqlite")
    owner = store.owner()["id"]
    other = store.create_user("other", "other-long-password")["id"]
    first = store.put("task", "a", True, user_id=owner)
    assert first
    assert store.put("task", "a", True, user_id=owner) == first
    assert store.all(user_id=owner)[0]["completed_at"] == first
    assert store.all(user_id=other) == []
    store.put("task", "a", False, user_id=owner)
    assert "completed_at" not in store.all(user_id=owner)[0]


def test_shared_ai_quota(tmp_path, monkeypatch):
    monkeypatch.setenv("WORKSPACE_PASSWORD", "test-password")
    store = Store(tmp_path / "analytics.sqlite")
    owner = store.owner()["id"]
    other = store.create_user("other", "other-long-password")["id"]
    assert store.charge_ai(owner, 5, 1)
    assert not store.charge_ai(other, 5, 1)
    store.refund_ai(owner)
    assert store.charge_ai(other, 5, 1)
