import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, Response
from fastapi.staticfiles import StaticFiles

from app.api.auth import router as auth_router
from app.api.content import router as content_router
from app.api.site import build_sitemap_xml, ensure_upload_dir, router as site_router
from app.core.config import get_settings
from app.database.db import connect, database_connected, disconnect, ensure_indexes
from app.seed import ensure_admin

logging.basicConfig(level=logging.INFO, format="%(levelname)s %(name)s: %(message)s")
logger = logging.getLogger("fsolution")


@asynccontextmanager
async def lifespan(_: FastAPI):
    settings = get_settings()
    ensure_upload_dir()
    if "replace-with" in settings.jwt_secret:
        logger.warning("JWT_SECRET is still a placeholder. Set a long random secret before deployment.")
    if settings.admin_password and "change-this" in settings.admin_password:
        logger.warning("ADMIN_PASSWORD is still the example value. Change it before deployment.")
    try:
        await connect()
        await ensure_indexes()
        await ensure_admin()
    except Exception:
        logger.exception("Database startup failed. API routes that need MongoDB will return 503.")
    yield
    await disconnect()


def create_app() -> FastAPI:
    settings = get_settings()
    app = FastAPI(
        title="FutureSolutionAI API",
        version="1.0.0",
        summary="Content, inquiries, and admin APIs for the FutureSolutionAI website.",
        lifespan=lifespan,
    )
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origin_list,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.middleware("http")
    async def cache_public_reads(request: Request, call_next):
        response = await call_next(request)
        if (
            request.method == "GET"
            and request.url.path.startswith("/api/")
            and "authorization" not in {key.lower() for key in request.headers.keys()}
            and response.status_code == 200
        ):
            response.headers["Cache-Control"] = "public, max-age=30"
        return response

    @app.exception_handler(RequestValidationError)
    async def validation_handler(_: Request, exc: RequestValidationError):
        messages = []
        for err in exc.errors():
            loc = ".".join(str(item) for item in err["loc"] if item != "body")
            messages.append(f"{loc}: {err['msg']}" if loc else err["msg"])
        return JSONResponse(status_code=422, content={"detail": "; ".join(messages)})

    app.include_router(auth_router, prefix="/api/v1")
    app.include_router(site_router, prefix="/api/v1")
    app.include_router(content_router, prefix="/api/v1")

    @app.get("/", tags=["Meta"])
    async def root():
        return {"name": "FutureSolutionAI API", "docs": "/docs", "health": "/api/v1/health"}

    @app.get("/api/v1/health", tags=["Meta"])
    async def health():
        return {
            "status": "ok",
            "database": "connected" if database_connected() else "disconnected",
        }

    @app.get("/sitemap.xml", tags=["Meta"])
    async def sitemap():
        xml = await build_sitemap_xml()
        return Response(content=xml, media_type="application/xml")

    ensure_upload_dir()
    app.mount("/uploads", StaticFiles(directory=str(settings.upload_path)), name="uploads")
    return app


app = create_app()
