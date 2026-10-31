from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from app.core.security import decode_access_token
from app.database.db import database_connected, get_db

bearer = HTTPBearer(auto_error=False)


async def require_database() -> None:
    if not database_connected():
        raise HTTPException(status_code=503, detail="Database is not connected")


async def get_optional_admin(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer),
) -> dict | None:
    if credentials is None or not database_connected():
        return None
    try:
        payload = decode_access_token(credentials.credentials)
    except HTTPException:
        return None
    admin = await get_db().admins.find_one({"email": payload.get("sub")})
    if not admin or admin.get("role") != "admin":
        return None
    return admin


async def require_admin(admin: dict | None = Depends(get_optional_admin)) -> dict:
    if not admin:
        raise HTTPException(status_code=401, detail="Not authenticated")
    return admin
