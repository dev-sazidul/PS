import hashlib
import time
import uuid
from pathlib import Path

import httpx
from fastapi import HTTPException, UploadFile

from app.core.config import get_settings

IMAGE_TYPES = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/gif": ".gif",
}
PUBLIC_TYPES = {
    **IMAGE_TYPES,
    "application/pdf": ".pdf",
}


async def save_upload(upload: UploadFile, *, public: bool = False) -> dict:
    settings = get_settings()
    content_type = (upload.content_type or "").split(";")[0].strip().lower()
    allowed = PUBLIC_TYPES if public else IMAGE_TYPES
    extension = allowed.get(content_type)
    if extension is None:
        raise HTTPException(status_code=400, detail="Unsupported file type")
    data = await upload.read()
    limit = settings.max_upload_mb * 1024 * 1024
    if not data:
        raise HTTPException(status_code=400, detail="Empty file")
    if len(data) > limit:
        raise HTTPException(status_code=400, detail=f"File exceeds {settings.max_upload_mb} MB")
    if settings.cloudinary_enabled:
        url = await _upload_cloudinary(data, content_type)
        return {"url": url, "provider": "cloudinary"}
    settings.upload_path.mkdir(parents=True, exist_ok=True)
    filename = f"{uuid.uuid4().hex}{extension}"
    destination = Path(settings.upload_path) / filename
    destination.write_bytes(data)
    return {"url": f"/uploads/{filename}", "provider": "local"}


async def _upload_cloudinary(data: bytes, content_type: str) -> str:
    settings = get_settings()
    timestamp = str(int(time.time()))
    signature = hashlib.sha1(f"timestamp={timestamp}{settings.cloudinary_api_secret}".encode()).hexdigest()
    url = f"https://api.cloudinary.com/v1_1/{settings.cloudinary_cloud_name}/image/upload"
    try:
        async with httpx.AsyncClient(timeout=30) as client:
            response = await client.post(
                url,
                data={
                    "api_key": settings.cloudinary_api_key,
                    "timestamp": timestamp,
                    "signature": signature,
                },
                files={"file": ("upload", data, content_type)},
            )
    except httpx.HTTPError as exc:
        raise HTTPException(status_code=502, detail="Image storage request failed") from exc
    if response.status_code >= 400:
        raise HTTPException(status_code=502, detail="Image storage rejected the upload")
    payload = response.json()
    secure_url = payload.get("secure_url")
    if not secure_url:
        raise HTTPException(status_code=502, detail="Image storage did not return a URL")
    return secure_url
