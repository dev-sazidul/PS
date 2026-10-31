import argparse
import asyncio
import logging

from app.core.config import get_settings
from app.core.security import hash_password
from app.core.text import utcnow
from app.data.catalog import CONTENT, default_settings
from app.database.db import connect, disconnect, ensure_indexes, get_db

logger = logging.getLogger("fsolution")

CONTENT_COLLECTIONS = [
    "services",
    "industries",
    "products",
    "projects",
    "case_studies",
    "team_members",
    "testimonials",
    "resources",
    "job_openings",
]


async def ensure_admin() -> None:
    settings = get_settings()
    email = settings.admin_email.strip().lower()
    password = settings.admin_password
    if not email or not password:
        logger.warning("ADMIN_EMAIL or ADMIN_PASSWORD is empty. Skipping admin bootstrap.")
        return
    existing = await get_db().admins.find_one({"email": email})
    if existing:
        return
    now = utcnow()
    await get_db().admins.insert_one(
        {
            "email": email,
            "name": settings.admin_name,
            "password_hash": hash_password(password),
            "role": "admin",
            "created_at": now,
            "updated_at": now,
        }
    )
    logger.info("Created initial administrator %s", email)


async def seed_content(force: bool = False) -> None:
    db = get_db()
    now = utcnow()
    for name in CONTENT_COLLECTIONS:
        collection = db[name]
        count = await collection.count_documents({})
        if count and not force:
            logger.info("Skipping %s (%s records already exist)", name, count)
            continue
        if force:
            await collection.delete_many({})
        documents = []
        for item in CONTENT[name]:
            documents.append({**item, "created_at": now, "updated_at": now})
        if documents:
            await collection.insert_many(documents)
        logger.info("Seeded %s records into %s", len(documents), name)

    settings_count = await db.company_settings.count_documents({"_id": "company"})
    if settings_count and not force:
        logger.info("Skipping company settings")
    else:
        payload = default_settings()
        payload["updated_at"] = now
        await db.company_settings.update_one(
            {"_id": "company"},
            {"$set": payload, "$setOnInsert": {"created_at": now}},
            upsert=True,
        )
        logger.info("Seeded company settings")


async def run(force: bool = False) -> None:
    await connect()
    try:
        await ensure_indexes()
        await ensure_admin()
        await seed_content(force=force)
    finally:
        await disconnect()


def main() -> None:
    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(name)s: %(message)s")
    parser = argparse.ArgumentParser(description="Seed the FSolution database")
    parser.add_argument("--force", action="store_true", help="Replace existing sample collections and settings")
    args = parser.parse_args()
    asyncio.run(run(force=args.force))


if __name__ == "__main__":
    main()
