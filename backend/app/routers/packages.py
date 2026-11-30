from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.dependencies import get_current_admin, get_db
from app.models import AdminUser, Package
from app.schemas import PackageBase, PackageResponse

router = APIRouter(prefix="/api/packages", tags=["Packages"])


@router.get("", response_model=List[PackageResponse])
def list_packages(db: Session = Depends(get_db)):
    return db.query(Package).order_by(Package.id.asc()).all()


@router.post("", response_model=PackageResponse, status_code=status.HTTP_201_CREATED)
def create_package(
    payload: PackageBase,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    pkg = Package(
        name=payload.name.strip(),
        description=payload.description.strip(),
        starting_price=(payload.starting_price or "Contact us for customized pricing").strip(),
        included_services=payload.included_services.strip(),
        guest_capacity=payload.guest_capacity.strip(),
        is_active=payload.is_active,
    )
    db.add(pkg)
    db.commit()
    db.refresh(pkg)
    return pkg


@router.put("/{package_id}", response_model=PackageResponse)
def update_package(
    package_id: int,
    payload: PackageBase,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    pkg = db.query(Package).filter(Package.id == package_id).first()
    if not pkg:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Package not found"
        )
    pkg.name = payload.name.strip()
    pkg.description = payload.description.strip()
    pkg.starting_price = (payload.starting_price or "Contact us for customized pricing").strip()
    pkg.included_services = payload.included_services.strip()
    pkg.guest_capacity = payload.guest_capacity.strip()
    pkg.is_active = payload.is_active
    db.commit()
    db.refresh(pkg)
    return pkg


@router.delete("/{package_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_package(
    package_id: int,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    pkg = db.query(Package).filter(Package.id == package_id).first()
    if not pkg:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Package not found"
        )
    db.delete(pkg)
    db.commit()
