import pytest

from fastapi.testclient import TestClient

from backend.main import app
from backend.database import connection as database


@pytest.fixture
def client(tmp_path, monkeypatch):

    monkeypatch.setattr(
        database,
        "DATABASE_PATH",
        tmp_path / "test_history.db"
    )

    with TestClient(app) as test_client:
        yield test_client
def test_health_check(client):

    response = client.get("/api/health")

    assert response.status_code == 200
    assert response.json()["status"] == "running"
    assert response.json()["model_loaded"] is True
def test_analyze_normal_query(client):

    response = client.post(
        "/api/analyze",
        json={"query": "SELECT * FROM products;"}
    )

    assert response.status_code == 200

    result = response.json()

    assert result["prediction"] == 0
    assert result["label"] == "Normal"
    assert result["is_attack"] is False
    assert 0 <= result["confidence"] <= 1
    assert result["risk_level"] == "LOW"
def test_analysis_saved_to_history(client):

    query = "SELECT * FROM products;"

    client.post(
        "/api/analyze",
        json={"query": query}
    )

    response = client.get("/api/history")

    assert response.status_code == 200
    assert len(response.json()) == 1
    assert response.json()[0]["query"] == query
def test_preview_not_saved(client):

    response = client.post(
        "/api/preview",
        json={"query": "SELECT * FROM products;"}
    )

    assert response.status_code == 200
    assert response.json()["prediction"] == 0

    history = client.get("/api/history")

    assert history.json() == []
def test_history_search(client):

    client.post(
        "/api/analyze",
        json={"query": "SELECT * FROM products;"}
    )

    response = client.get(
        "/api/history",
        params={"search": "products"}
    )

    assert response.status_code == 200
    assert len(response.json()) == 1

    response = client.get(
        "/api/history",
        params={"search": "nonexistent"}
    )

    assert response.json() == []
def test_history_filter(client):

    client.post(
        "/api/analyze",
        json={"query": "SELECT * FROM products;"}
    )

    response = client.get(
        "/api/history",
        params={"label": "Normal"}
    )

    assert response.status_code == 200
    assert len(response.json()) == 1

    response = client.get(
        "/api/history",
        params={"label": "Malicious"}
    )

    assert response.json() == []
def test_clear_history(client):

    client.post(
        "/api/analyze",
        json={"query": "SELECT * FROM products;"}
    )

    response = client.delete("/api/history")

    assert response.status_code == 200
    assert response.json()["deleted_count"] == 1

    history = client.get("/api/history")

    assert history.json() == []
def test_model_metrics(client):

    response = client.get("/api/models/metrics")

    assert response.status_code == 200

    data = response.json()

    assert data["best_model"] == "Random Forest"
    assert len(data["validation_results"]) == 3
    assert "test_results" in data
    assert "test_confusion_matrix" in data
@pytest.mark.parametrize("query", [
    "",
    "   ",
    "a" * 10001
])
def test_invalid_query(client, query):

    response = client.post(
        "/api/analyze",
        json={"query": query}
    )

    assert response.status_code == 422
def test_cors(client):

    response = client.options(
        "/api/analyze",
        headers={
            "Origin": "http://localhost:5173",
            "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "Content-Type"
        }
    )

    assert response.status_code == 200

    assert response.headers[
        "access-control-allow-origin"
    ] == "http://localhost:5173"