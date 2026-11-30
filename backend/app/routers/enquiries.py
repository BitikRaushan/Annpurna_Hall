from datetime import date
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from app.dependencies import get_current_admin, get_db
from app.models import AdminUser, BookingEnquiry
from app.schemas import (
    VALID_STATUSES,
    EnquiryCreate,
    EnquiryResponse,
    EnquiryStatusUpdate,
    EnquirySummary,
)

router = APIRouter(prefix="/api/enquiries", tags=["Booking Enquiries"])


@router.post("", response_model=EnquiryResponse, status_code=status.HTTP_201_CREATED)
def create_enquiry(payload: EnquiryCreate, db: Session = Depends(get_db)):
    clean_phone = "".join(ch for ch in payload.phone if ch.isdigit())
    if len(clean_phone) < 10:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Please provide a valid 10-digit mobile number.",
        )

    normalized_phone = clean_phone[-10:]

    # Prevent accidental duplicate submission for same phone, event type, and date
    existing = (
        db.query(BookingEnquiry)
        .filter(
            BookingEnquiry.phone == normalized_phone,
            BookingEnquiry.event_type == payload.event_type,
            BookingEnquiry.event_date == payload.event_date,
            BookingEnquiry.status != "Cancelled",
        )
        .first()
    )
    if existing:
        return existing

    enquiry = BookingEnquiry(
        customer_name=payload.customer_name.strip(),
        phone=normalized_phone,
        event_type=payload.event_type.strip(),
        event_date=payload.event_date,
        guest_count=payload.guest_count,
        preferred_services=payload.preferred_services.strip(),
        catering_required=payload.catering_required,
        decoration_required=payload.decoration_required,
        message=payload.message.strip(),
        status="New",
    )
    db.add(enquiry)
    db.commit()
    db.refresh(enquiry)
    return enquiry


@router.get("/summary", response_model=EnquirySummary)
def get_enquiries_summary(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    today = date.today()
    total = db.query(BookingEnquiry).count()
    new_count = db.query(BookingEnquiry).filter(BookingEnquiry.status == "New").count()
    confirmed = (
        db.query(BookingEnquiry).filter(BookingEnquiry.status == "Confirmed").count()
    )
    upcoming = (
        db.query(BookingEnquiry)
        .filter(
            BookingEnquiry.status == "Confirmed",
            BookingEnquiry.event_date >= today,
        )
        .count()
    )
    return EnquirySummary(
        total_enquiries=total,
        new_enquiries=new_count,
        confirmed_bookings=confirmed,
        upcoming_confirmed=upcoming,
    )


@router.get("", response_model=List[EnquiryResponse])
def list_enquiries(
    search: Optional[str] = Query(default=None),
    status_filter: Optional[str] = Query(default=None, alias="status"),
    event_type: Optional[str] = Query(default=None),
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    query = db.query(BookingEnquiry)
    if search:
        pattern = f"%{search.strip()}%"
        query = query.filter(
            (BookingEnquiry.customer_name.ilike(pattern))
            | (BookingEnquiry.phone.ilike(pattern))
        )
    if status_filter:
        query = query.filter(BookingEnquiry.status == status_filter)
    if event_type:
        query = query.filter(BookingEnquiry.event_type == event_type)

    return query.order_by(BookingEnquiry.created_at.desc()).all()


@router.patch("/{enquiry_id}/status", response_model=EnquiryResponse)
def update_enquiry_status(
    enquiry_id: int,
    payload: EnquiryStatusUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    if payload.status not in VALID_STATUSES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid status. Must be one of: {', '.join(sorted(VALID_STATUSES))}",
        )

    enquiry = db.query(BookingEnquiry).filter(BookingEnquiry.id == enquiry_id).first()
    if not enquiry:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Enquiry not found"
        )

    enquiry.status = payload.status
    db.commit()
    db.refresh(enquiry)
    return enquiry
