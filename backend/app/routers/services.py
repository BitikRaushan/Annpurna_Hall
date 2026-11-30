from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.dependencies import get_current_admin, get_db
from app.models import AdminUser, Service
from app.schemas import ServiceBase, ServiceResponse

router = APIRouter(prefix="/api/services", tags=["Services"])


def _serialize_service(srv: Service) -> ServiceResponse:
    items_list = [i.strip() for i in (srv.items or "").split(",") if i.strip()]
    return ServiceResponse(
        id=srv.id,
        category=srv.category,
        title=srv.title,
        description=srv.description,
        items=items_list,
        is_active=srv.is_active,
    )


def _items_to_str(items) -> str:
    if isinstance(items, list):
        return ", ".join(str(i).strip() for i in items if str(i).strip())
    return str(items or "").strip()


@router.get("", response_model=List[ServiceResponse])
def list_services(db: Session = Depends(get_db)):
    services = db.query(Service).order_by(Service.id.asc()).all()
    return [_serialize_service(s) for s in services]


@router.post("", response_model=ServiceResponse, status_code=status.HTTP_201_CREATED)
def create_service(
    payload: ServiceBase,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    srv = Service(
        category=payload.category.strip(),
        title=payload.title.strip(),
        description=payload.description.strip(),
        items=_items_to_str(payload.items),
        is_active=payload.is_active,
    )
    db.add(srv)
    db.commit()
    db.refresh(srv)
    return _serialize_service(srv)


@router.put("/{service_id}", response_model=ServiceResponse)
def update_service(
    service_id: int,
    payload: ServiceBase,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    srv = db.query(Service).filter(Service.id == service_id).first()
    if not srv:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Service not found"
        )
    srv.category = payload.category.strip()
    srv.title = payload.title.strip()
    srv.description = payload.description.strip()
    srv.items = _items_to_str(payload.items)
    srv.is_active = payload.is_active
    db.commit()
    db.refresh(srv)
    return _serialize_service(srv)


@router.delete("/{service_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_service(
    service_id: int,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    srv = db.query(Service).filter(Service.id == service_id).first()
    if not srv:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Service not found"
        )
    db.delete(srv)
    db.commit()
