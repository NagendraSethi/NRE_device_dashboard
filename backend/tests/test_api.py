from fastapi.testclient import TestClient
from app.main import app
from app import crud

client = TestClient(app)

def test_health_check():
    resp = client.get("/health")
    assert resp.status_code == 200
    assert resp.json()["status"] == "ok"

def test_get_devices_success(monkeypatch):
    mock_data = [
        {"id": 1, "name": "RouterX", "ip_address": "10.0.0.1", "status": "Up"}
    ]
    monkeypatch.setattr(crud, "get_mock_devices", lambda: mock_data)

    resp = client.get("/api/devices")
    assert resp.status_code == 200
    data = resp.json()
    assert isinstance(data, list)
    assert data[0]["name"] == "RouterX"

def test_get_devices_filter(monkeypatch):
    mock_data = [
        {"id": 1, "name": "RouterX", "ip_address": "10.0.0.1", "status": "Up"},
        {"id": 2, "name": "SwitchY", "ip_address": "10.0.0.2", "status": "Down"},
    ]
    monkeypatch.setattr(crud, "get_mock_devices", lambda: mock_data)

    resp = client.get("/api/devices?status=Up")
    assert resp.status_code == 200
    assert len(resp.json()) == 1
    assert resp.json()[0]["status"] == "Up"

def test_get_devices_failure(monkeypatch):
    monkeypatch.setattr(crud, "get_mock_devices", lambda: (_ for _ in ()).throw(Exception("Sim error")))
    resp = client.get("/api/devices")
    assert resp.status_code == 500
    assert "Error fetching devices" in resp.json()["detail"]