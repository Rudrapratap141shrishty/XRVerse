from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"

def test_preview():
    response = client.post(
        "/v1/experiences/preview",
        json={"asset_name": "Factory Training", "experience_type": "VR"},
    )
    assert response.status_code == 200
    assert response.json()["experience_type"] == "VR"
