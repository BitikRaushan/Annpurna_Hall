import os
from datetime import date, timedelta
from fastapi.testclient import TestClient

os.environ["DATABASE_URL"] = "sqlite:///./test_annapurna.db"
os.environ["JWT_SIGNING_VALUE"] = "test-suite-ephemeral-signing-key-32chars"

from app.database import Base, SessionLocal, engine
from app.main import app
from app.models import AdminUser
from app.utils.security import hash_password

Base.metadata.drop_all(bind=engine)
Base.metadata.create_all(bind=engine)

db = SessionLocal()
db.add(
    AdminUser(
        username="admin_test",
        full_name="Ajay Kumar",
        hashed_password=hash_password("StrongPass123!"),
    )
)
db.commit()
db.close()

client = TestClient(app)


def test_health():
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"


def test_public_enquiry_and_admin_workflow():
    future_date = (date.today() + timedelta(days=30)).isoformat()
    res = client.post(
        "/api/enquiries",
        json={
            "customer_name": "Ramesh Prasad",
            "phone": "9876543210",
            "event_type": "Wedding / Marriage",
            "event_date": future_date,
            "guest_count": 300,
            "preferred_services": "Wedding Celebration Package",
            "catering_required": True,
            "decoration_required": True,
            "message": "Looking for evening reception slot.",
        },
    )
    assert res.status_code == 201
    enquiry_id = res.json()["id"]
    assert res.json()["status"] == "New"

    # Public cannot list private enquiries
    unauth = client.get("/api/enquiries")
    assert unauth.status_code == 401

    # Admin login
    login_res = client.post(
        "/api/auth/login",
        json={"username": "admin_test", "password": "StrongPass123!"},
    )
    assert login_res.status_code == 200
    token = login_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # Admin lists and updates status
    list_res = client.get("/api/enquiries", headers=headers)
    assert list_res.status_code == 200
    assert len(list_res.json()) == 1

    patch_res = client.patch(
        f"/api/enquiries/{enquiry_id}/status",
        json={"status": "Confirmed"},
        headers=headers,
    )
    assert patch_res.status_code == 200
    assert patch_res.json()["status"] == "Confirmed"

    summary_res = client.get("/api/enquiries/summary", headers=headers)
    assert summary_res.status_code == 200
    assert summary_res.json()["confirmed_bookings"] == 1
