from fastapi import APIRouter, Depends, Query, Response

from app.api.deps import get_optional_admin, require_admin, require_database
from app.models.registry import SPECS
from app.services.repository import create_document, delete_document, get_document, list_documents, update_document

router = APIRouter(dependencies=[Depends(require_database)])


def _filters(featured: bool | None, category: str | None, industry: str | None, department: str | None) -> dict:
    return {
        "featured": featured,
        "category": category,
        "industry": industry,
        "department": department,
    }


def build_router(spec: dict) -> APIRouter:
    item_router = APIRouter(prefix=f"/{spec['route']}", tags=[spec["tag"]])
    model = spec["model"]

    @item_router.get("", operation_id=f"list_{spec['collection']}")
    async def list_items(
        q: str = Query("", max_length=120),
        page: int = Query(1, ge=1),
        page_size: int = Query(24, ge=1, le=100),
        include_unpublished: bool = False,
        featured: bool | None = None,
        category: str | None = None,
        industry: str | None = None,
        department: str | None = None,
        admin: dict | None = Depends(get_optional_admin),
    ):
        if spec.get("admin_only") and not admin:
            from fastapi import HTTPException

            raise HTTPException(status_code=401, detail="Not authenticated")
        published_only = not (include_unpublished and admin)
        return await list_documents(
            spec,
            q=q,
            page=page,
            page_size=page_size,
            published_only=published_only,
            filters=_filters(featured, category, industry, department),
        )

    @item_router.get("/{key}", operation_id=f"get_{spec['collection']}")
    async def get_item(key: str, admin: dict | None = Depends(get_optional_admin)):
        return await get_document(spec, key, admin=bool(admin))

    async def create_item(payload: model, admin: dict | None = Depends(get_optional_admin)):
        created = await create_document(spec, payload.model_dump(), admin=bool(admin))
        return created

    async def update_item(key: str, payload: dict, admin: dict = Depends(require_admin)):
        del admin
        return await update_document(spec, key, payload)

    async def delete_item(key: str, admin: dict = Depends(require_admin)):
        del admin
        await delete_document(spec, key)
        return Response(status_code=204)

    item_router.add_api_route(
        "",
        create_item,
        methods=["POST"],
        operation_id=f"create_{spec['collection']}",
        status_code=201,
    )
    item_router.add_api_route(
        "/{key}",
        update_item,
        methods=["PUT"],
        operation_id=f"update_{spec['collection']}",
    )
    item_router.add_api_route(
        "/{key}",
        delete_item,
        methods=["DELETE"],
        operation_id=f"delete_{spec['collection']}",
    )
    return item_router


for spec in SPECS:
    router.include_router(build_router(spec))
