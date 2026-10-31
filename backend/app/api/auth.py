from fastapi import APIRouter, Depends, HTTPException

from app.api.deps import require_admin, require_database
from app.core.security import create_access_token, hash_password, verify_password
from app.core.text import utcnow
from app.database.db import get_db
from app.schemas.content import LoginIn, PasswordChangeIn

router = APIRouter(prefix="/auth", tags=["Authentication"])


def public_admin(admin: dict) -> dict:
    return {"email": admin.get("email"), "name": admin.get("name"), "role": admin.get("role")}


@router.post("/login")
async def login(body: LoginIn, _: None = Depends(require_database)):
    email = str(body.email).lower()
    admin = await get_db().admins.find_one({"email": email})
    valid = bool(admin) and verify_password(body.password, admin.get("password_hash", ""))
    if not valid:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    token = create_access_token(email, "admin")
    return {"access_token": token, "token_type": "bearer", "admin": public_admin(admin)}


@router.get("/me")
async def me(admin: dict = Depends(require_admin)):
    return public_admin(admin)


@router.post("/change-password")
async def change_password(body: PasswordChangeIn, admin: dict = Depends(require_admin)):
    if not verify_password(body.current_password, admin.get("password_hash", "")):
        raise HTTPException(status_code=400, detail="Current password is incorrect")
    await get_db().admins.update_one(
        {"_id": admin["_id"]},
        {"$set": {"password_hash": hash_password(body.new_password), "updated_at": utcnow()}},
    )
    return {"updated": True}
