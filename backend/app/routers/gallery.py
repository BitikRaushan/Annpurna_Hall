from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from app.dependencies import get_current_admin, get_db
from app.models import AdminUser, GalleryImage
from app.schemas import GalleryImageCreate, GalleryImageResponse

router = APIRouter(prefix="/api/gallery", tags=["Gallery"])


@router.get("", response_model=List[GalleryImageResponse])
def list_gallery(
    category: Optional[str] = Query(default=None),
    db: Session = Depends(get_db),
):
    query = db.query(GalleryImage)
    if category and category.lower() != "all":
        query = query.filter(GalleryImage.category.ilike(category))
    return query.order_by(GalleryImage.id.desc()).all()


@router.post("", response_model=GalleryImageResponse, status_code=status.HTTP_201_CREATED)
def add_gallery_image(
    payload: GalleryImageCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    image = GalleryImage(
        title=payload.title.strip(),
        category=payload.category.strip(),
        image_url=payload.image_url.strip(),
        caption=payload.caption.strip(),
    )
    db.add(image)
    db.commit()
    db.refresh(image)
    return image


@router.delete("/{image_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_gallery_image(
    image_id: int,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    image = db.query(GalleryImage).filter(GalleryImage.id == image_id).first()
    if not image:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Gallery image not found"
        )
    db.delete(image)
    db.commit()
