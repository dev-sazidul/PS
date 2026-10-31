from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from xml.sax.saxutils import escape

from app.api.deps import require_admin, require_database
from app.core.config import get_settings
from app.core.text import utcnow
from app.database.db import database_connected, get_db
from app.schemas.settings import CompanySettingsIn
from app.services.repository import published, serialize
from app.services.storage import save_upload
from app.data.catalog import default_settings

router = APIRouter(dependencies=[Depends(require_database)])

STATIC_PATHS = [
    "",
    "/about",
    "/services",
    "/industries",
    "/products",
    "/work",
    "/case-studies",
    "/resources",
    "/leadership",
    "/careers",
    "/contact",
    "/privacy",
    "/terms",
]

COLLECTION_ROUTES = [
    ("services", "/services"),
    ("industries", "/industries"),
    ("products", "/products"),
    ("projects", "/work"),
    ("case_studies", "/case-studies"),
    ("resources", "/resources"),
    ("job_openings", "/careers"),
]


def present_settings(document: dict | None) -> dict:
    base = CompanySettingsIn.model_validate(default_settings()).model_dump()
    if not document:
        return base
    for key, value in document.items():
        if key in {"_id", "id"}:
            continue
        if isinstance(value, dict) and isinstance(base.get(key), dict):
            base[key] = {**base[key], **value}
        elif key not in {"created_at", "updated_at"}:
            base[key] = value
    base["id"] = str(document.get("_id", "company"))
    for stamp in ("created_at", "updated_at"):
        value = document.get(stamp)
        if hasattr(value, "isoformat"):
            base[stamp] = value.isoformat()
    return base


async def navigation_items(collection: str, fields: list[str], limit: int = 100) -> list[dict]:
    projection = {field: 1 for field in fields}
    cursor = (
        get_db()[collection]
        .find({"published": True}, projection)
        .sort([("order", 1), ("created_at", -1)])
        .limit(limit)
    )
    return [serialize(doc) or {} async for doc in cursor]


@router.get("/settings", tags=["Settings"])
async def read_settings():
    document = await get_db().company_settings.find_one({"_id": "company"})
    return present_settings(document)


@router.put("/settings", tags=["Settings"])
async def write_settings(payload: CompanySettingsIn, _: dict = Depends(require_admin)):
    data = payload.model_dump()
    now = utcnow()
    data["updated_at"] = now
    await get_db().company_settings.update_one(
        {"_id": "company"},
        {"$set": data, "$setOnInsert": {"created_at": now}},
        upsert=True,
    )
    document = await get_db().company_settings.find_one({"_id": "company"})
    return present_settings(document)


@router.get("/navigation", tags=["Site"])
async def navigation():
    document = await get_db().company_settings.find_one({"_id": "company"})
    return {
        "settings": present_settings(document),
        "services": await navigation_items("services", ["title", "slug", "summary", "icon", "featured", "order"]),
        "industries": await navigation_items(
            "industries", ["title", "slug", "summary", "icon", "image_url", "featured", "order"]
        ),
        "products": await navigation_items(
            "products", ["name", "slug", "tagline", "summary", "mark_color", "featured", "order"]
        ),
        "resources": await navigation_items(
            "resources", ["title", "slug", "category", "excerpt", "featured", "order"]
        ),
    }


@router.get("/homepage", tags=["Site"])
async def homepage():
    document = await get_db().company_settings.find_one({"_id": "company"})
    return {
        "settings": present_settings(document),
        "services": await published("services"),
        "industries": await published("industries"),
        "products": await published("products"),
        "projects": await published("projects", 8),
        "case_studies": await published("case_studies", 8),
        "team": await published("team_members"),
        "testimonials": await published("testimonials"),
        "resources": await published("resources", 8),
        "jobs": await published("job_openings", 8),
    }


@router.get("/analytics/overview", tags=["Analytics"])
async def analytics(_: dict = Depends(require_admin)):
    db = get_db()
    names = [
        "services",
        "industries",
        "products",
        "projects",
        "case_studies",
        "team_members",
        "testimonials",
        "resources",
        "job_openings",
        "job_applications",
        "contact_inquiries",
    ]
    counts = {name: await db[name].count_documents({}) for name in names}
    recent_cursor = db.contact_inquiries.find().sort("created_at", -1).limit(6)
    recent = [serialize(doc) or {} async for doc in recent_cursor]
    return {
        "counts": counts,
        "inquiries": {
            "total": counts["contact_inquiries"],
            "new": await db.contact_inquiries.count_documents({"status": "new"}),
            "in_review": await db.contact_inquiries.count_documents({"status": "in_review"}),
        },
        "applications": {
            "total": counts["job_applications"],
            "new": await db.job_applications.count_documents({"status": "new"}),
        },
        "recent_inquiries": recent,
        "note": "This overview counts records stored in MongoDB. It is not website traffic analytics.",
    }


@router.post("/uploads", tags=["Uploads"])
async def upload_image(file: UploadFile = File(...), _: dict = Depends(require_admin)):
    return await save_upload(file, public=False)


@router.post("/uploads/public", tags=["Uploads"])
async def upload_public(file: UploadFile = File(...)):
    return await save_upload(file, public=True)


async def build_sitemap_xml() -> str:
    settings = get_settings()
    base = settings.site_url.rstrip("/")
    paths = list(STATIC_PATHS)
    if database_connected():
        for collection, prefix in COLLECTION_ROUTES:
            cursor = get_db()[collection].find({"published": True}, {"slug": 1})
            async for doc in cursor:
                slug = doc.get("slug")
                if slug:
                    paths.append(f"{prefix}/{slug}")
    urls = "\n".join(f"  <url><loc>{escape(base + path)}</loc></url>" for path in paths)
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        f"{urls}\n"
        "</urlset>\n"
    )


def ensure_upload_dir() -> None:
    get_settings().upload_path.mkdir(parents=True, exist_ok=True)


async def load_settings_document() -> dict | None:
    try:
        return await get_db().company_settings.find_one({"_id": "company"})
    except RuntimeError as exc:
        raise HTTPException(status_code=503, detail="Database is not connected") from exc
