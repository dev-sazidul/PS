from app.core.security import hash_password, verify_password
from app.core.text import slugify


def test_slugify():
    assert slugify("AI & Machine Learning") == "ai-machine-learning"
    assert slugify("  Hello, World! ") == "hello-world"
    assert slugify("***") == "item"


def test_password_roundtrip():
    hashed = hash_password("change-this-password")
    assert verify_password("change-this-password", hashed)
    assert not verify_password("wrong-password", hashed)
