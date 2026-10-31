import logging
import re
from typing import Any

from bson import ObjectId
from fastapi import HTTPException
from pydantic import ValidationError
from pymongo.errors import DuplicateKeyError

from app.core.text import slugify, utcnow
from app.database.db import get_db

logger = logging.getLogger("fsolution")

SERVER_FIELDS = {"id", "_id", "created_at", "updated_at"}


def _validation_detail(exc: ValidationError) -> str:
    messages = []
    for err in exc.errors():
        loc = ".".join(str(item) for item in err["loc"])
        messages.append(f"{loc}: {err['msg']}" if loc else err["msg"])
    return "; ".join(messages)


def serialize(document: dict | None) -> dict | None:
    if not document:
        return None
    output = dict(document)
    if "_id" in output:
        output["id"] = str(output.pop("_id"))
    for key, value in list(output.items()):
        if hasattr(value, "isoformat") and not isinstance(value, str):
            output[key] = value.isoformat()
        elif isinstance(value, ObjectId):
            output[key] = str(value)
    return output


async def unique_slug(collection, base: str, ignore_id: ObjectId | None = None) -> str:
    slug = slugify(base)
    candidate = slug
    number = 2
    while True:
        query: dict[str, Any] = {"slug": candidate}
        if ignore_id is not None:
            query["_id"] = {"$ne": ignore_id}
        existing = await collection.find_one(query, {"_id": 1})
        if not existing:
            return candidate
        candidate = f"{slug}-{number}"
        number += 1


def _oid(key: str) -> ObjectId | None:
    if ObjectId.is_valid(key) and len(key) == 24:
        return ObjectId(key)
    return None


async def list_documents(spec: dict, *, q: str, page: int, page_size: int, published_only: bool, filters: dict) -> dict:
    collection = get_db()[spec["collection"]]
    query: dict[str, Any] = {}
    if spec.get("has_published", True) and published_only:
        query["published"] = True
    if q:
        query["$or"] = [{field: {"$regex": re.escape(q), "$options": "i"}} for field in spec["search"]]
    for key, value in filters.items():
        if value is None or value == "" or key not in spec.get("filters", []):
            continue
        query[key] = value
    total = await collection.count_documents(query)
    sort = spec.get("sort", [("order", 1), ("created_at", -1)])
    cursor = collection.find(query).sort(sort).skip((page - 1) * page_size).limit(page_size)
    items = [serialize(doc) async for doc in cursor]
    return {"items": items, "total": total, "page": page, "page_size": page_size}


async def get_document(spec: dict, key: str, *, admin: bool) -> dict:
    if spec.get("admin_only") and not admin:
        raise HTTPException(status_code=401, detail="Not authenticated")
    collection = get_db()[spec["collection"]]
    oid = _oid(key)
    document = await collection.find_one({"_id": oid}) if oid else None
    if document is None and spec.get("slug_from") is not None:
        document = await collection.find_one({"slug": key})
    if document is None:
        raise HTTPException(status_code=404, detail="Not found")
    if spec.get("has_published", True) and not document.get("published", True) and not admin:
        raise HTTPException(status_code=404, detail="Not found")
    return serialize(document) or {}


async def create_document(spec: dict, payload: dict, *, admin: bool) -> dict:
    if spec.get("admin_only") and not spec.get("public_create") and not admin:
        raise HTTPException(status_code=401, detail="Not authenticated")
    if not spec.get("public_create") and not admin:
        raise HTTPException(status_code=401, detail="Not authenticated")
    model = spec["model"]
    try:
        data = model.model_validate(payload).model_dump()
    except ValidationError as exc:
        raise HTTPException(status_code=422, detail=_validation_detail(exc)) from exc
    if spec["collection"] == "job_applications" and not admin and data.get("job_id"):
        job = None
        jobs = get_db().job_openings
        oid = _oid(data["job_id"])
        if oid:
            job = await jobs.find_one({"_id": oid, "published": True})
        if job is None:
            job = await jobs.find_one({"slug": data["job_id"], "published": True})
        if job is None:
            raise HTTPException(status_code=400, detail="That role is not open")
        data["job_id"] = str(job["_id"])
        data["job_title"] = data.get("job_title") or job.get("title", "")
    if isinstance(data.get("email"), str):
        data["email"] = data["email"].lower()
    if data.get("fax_number"):
        return {"accepted": True, "stored": False}
    data.pop("fax_number", None)
    if spec.get("public_create") and not admin:
        data["status"] = "new"
        data["is_sample"] = False
    collection = get_db()[spec["collection"]]
    if spec.get("slug_from"):
        source = data.get("slug") or data.get(spec["slug_from"]) or "item"
        data["slug"] = await unique_slug(collection, source)
    else:
        data.pop("slug", None)
    now = utcnow()
    data["created_at"] = now
    data["updated_at"] = now
    try:
        result = await collection.insert_one(data)
    except DuplicateKeyError as exc:
        raise HTTPException(status_code=409, detail="A record with this slug already exists") from exc
    data["_id"] = result.inserted_id
    return serialize(data) or {}


async def update_document(spec: dict, key: str, payload: dict) -> dict:
    collection = get_db()[spec["collection"]]
    oid = _oid(key)
    current = await collection.find_one({"_id": oid}) if oid else None
    if current is None and spec.get("slug_from") is not None:
        current = await collection.find_one({"slug": key})
    if current is None:
        raise HTTPException(status_code=404, detail="Not found")
    merged = {key: value for key, value in current.items() if key not in SERVER_FIELDS}
    incoming = {
        key: value
        for key, value in payload.items()
        if key not in SERVER_FIELDS and key != "fax_number"
    }
    try:
        patch = spec["model"].model_validate({**merged, **incoming}).model_dump()
    except ValidationError as exc:
        raise HTTPException(status_code=422, detail=_validation_detail(exc)) from exc
    patch.pop("fax_number", None)
    if spec.get("slug_from"):
        if patch.get("slug"):
            patch["slug"] = await unique_slug(collection, patch["slug"], ignore_id=current["_id"])
        else:
            patch["slug"] = current.get("slug")
    else:
        patch.pop("slug", None)
    patch["updated_at"] = utcnow()
    try:
        await collection.update_one({"_id": current["_id"]}, {"$set": patch})
    except DuplicateKeyError as exc:
        raise HTTPException(status_code=409, detail="A record with this slug already exists") from exc
    saved = await collection.find_one({"_id": current["_id"]})
    return serialize(saved) or {}


async def delete_document(spec: dict, key: str) -> None:
    collection = get_db()[spec["collection"]]
    oid = _oid(key)
    current = await collection.find_one({"_id": oid}) if oid else None
    if current is None and spec.get("slug_from") is not None:
        current = await collection.find_one({"slug": key})
    if current is None:
        raise HTTPException(status_code=404, detail="Not found")
    await collection.delete_one({"_id": current["_id"]})


async def published(collection_name: str, limit: int = 100, sort: list | None = None) -> list[dict]:
    sort = sort or [("order", 1), ("created_at", -1)]
    cursor = get_db()[collection_name].find({"published": True}).sort(sort).limit(limit)
    return [serialize(doc) or {} async for doc in cursor]
