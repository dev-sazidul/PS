import pytest
from fastapi.testclient import TestClient

from app.main import app


@pytest.fixture(scope="module")
def client():
    with TestClient(app) as test_client:
        yield test_client


def test_health(client):
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_settings_shape(client):
    health = client.get("/api/v1/health").json()
    if health["database"] != "connected":
        pytest.skip("MongoDB is not running")
    response = client.get("/api/v1/settings")
    assert response.status_code == 200
    body = response.json()
    assert body["company_name"] == "FutureSolutionAI"
    assert body["hero"]["headline"]


def test_login_and_inquiry(client):
    health = client.get("/api/v1/health").json()
    if health["database"] != "connected":
        pytest.skip("MongoDB is not running")
    denied = client.post(
        "/api/v1/auth/login",
        json={"email": "admin@example.com", "password": "not-the-password"},
    )
    assert denied.status_code == 401
    login = client.post(
        "/api/v1/auth/login",
        json={"email": "admin@example.com", "password": "change-this-password"},
    )
    assert login.status_code == 200
    token = login.json()["access_token"]
    inquiry = client.post(
        "/api/v1/inquiries",
        json={
            "name": "Test Person",
            "email": "test.person@example.com",
            "company": "Example Co",
            "phone": "",
            "service": "Custom Software Development",
            "budget": "",
            "message": "This is a test inquiry from the API suite.",
        },
    )
    assert inquiry.status_code == 201
    listing = client.get(
        "/api/v1/inquiries",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert listing.status_code == 200
    assert listing.json()["total"] >= 1
    public = client.get("/api/v1/inquiries")
    assert public.status_code == 401
