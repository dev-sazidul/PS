import logging

from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase

from app.core.config import get_settings

logger = logging.getLogger("fsolution")

_client: AsyncIOMotorClient | None = None
_db: AsyncIOMotorDatabase | None = None


async def connect() -> None:
    global _client, _db
    settings = get_settings()
    _client = AsyncIOMotorClient(settings.mongodb_uri, serverSelectionTimeoutMS=4000)
    await _client.admin.command("ping")
    _db = _client[settings.mongodb_db]
    logger.info("Connected to MongoDB database %s", settings.mongodb_db)


async def disconnect() -> None:
    global _client, _db
    if _client is not None:
        _client.close()
    _client = None
    _db = None


def get_db() -> AsyncIOMotorDatabase:
    if _db is None:
        raise RuntimeError("Database is not connected")
    return _db


def database_connected() -> bool:
    return _db is not None


async def ensure_indexes() -> None:
    db = get_db()
    slug_collections = [
        "services",
        "industries",
        "products",
        "projects",
        "case_studies",
        "team_members",
        "resources",
        "job_openings",
    ]
    for name in slug_collections:
        await db[name].create_index("slug", unique=True)
        await db[name].create_index([("published", 1), ("order", 1)])
    await db.admins.create_index("email", unique=True)
    await db.testimonials.create_index([("published", 1), ("order", 1)])
    await db.contact_inquiries.create_index([("created_at", -1)])
    await db.contact_inquiries.create_index("status")
    await db.job_applications.create_index([("created_at", -1)])
    await db.job_applications.create_index("status")
    await db.resources.create_index("category")
    await db.projects.create_index("industry")
