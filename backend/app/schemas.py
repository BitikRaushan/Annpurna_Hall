from datetime import date, datetime
from typing import List, Optional, Union
from pydantic import BaseModel, Field


# --- Auth ---
class LoginRequest(BaseModel):
    username: str
    password: str


class AdminInfo(BaseModel):
    id: int
    username: str
    full_name: str

    class Config:
        from_attributes = True


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    admin: AdminInfo


# --- Enquiries ---
VALID_STATUSES = {"New", "Contacted", "Quotation Sent", "Confirmed", "Cancelled"}


class EnquiryCreate(BaseModel):
    customer_name: str = Field(..., min_length=2, max_length=120)
    phone: str = Field(..., min_length=10, max_length=20)
    event_type: str = Field(..., min_length=2, max_length=100)
    event_date: date
    guest_count: int = Field(..., gt=0, le=50000)
    preferred_services: str = ""
    catering_required: bool = False
    decoration_required: bool = False
    message: str = ""


class EnquiryStatusUpdate(BaseModel):
    status: str


class EnquiryResponse(BaseModel):
    id: int
    customer_name: str
    phone: str
    event_type: str
    event_date: date
    guest_count: int
    preferred_services: str
    catering_required: bool
    decoration_required: bool
    message: str
    status: str
    created_at: datetime

    class Config:
        from_attributes = True


class EnquirySummary(BaseModel):
    total_enquiries: int
    new_enquiries: int
    confirmed_bookings: int
    upcoming_confirmed: int


# --- Services ---
class ServiceBase(BaseModel):
    category: str = Field(..., min_length=2, max_length=120)
    title: str = Field(..., min_length=2, max_length=150)
    description: str = Field(..., min_length=2)
    items: Union[List[str], str] = ""
    is_active: bool = True


class ServiceResponse(BaseModel):
    id: int
    category: str
    title: str
    description: str
    items: List[str]
    is_active: bool

    class Config:
        from_attributes = True


# --- Packages ---
class PackageBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=150)
    description: str = Field(..., min_length=2)
    starting_price: str = "Contact us for customized pricing"
    included_services: str = ""
    guest_capacity: str = ""
    is_active: bool = True


class PackageResponse(PackageBase):
    id: int

    class Config:
        from_attributes = True


# --- Gallery ---
class GalleryImageCreate(BaseModel):
    title: str = Field(..., min_length=2, max_length=150)
    category: str = Field(..., min_length=2, max_length=80)
    image_url: str = Field(..., min_length=5, max_length=500)
    caption: str = ""


class GalleryImageResponse(GalleryImageCreate):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


# --- Testimonials ---
class TestimonialCreate(BaseModel):
    author_name: str = Field(..., min_length=2, max_length=120)
    event_type: str = ""
    quote: str = Field(..., min_length=5)
    is_active: bool = True


class TestimonialResponse(TestimonialCreate):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


# --- Business Settings ---
class BusinessSettingsUpdate(BaseModel):
    business_name: Optional[str] = None
    business_name_hindi: Optional[str] = None
    proprietor_name: Optional[str] = None
    phone: Optional[str] = None
    whatsapp_number: Optional[str] = None
    address: Optional[str] = None
    address_hindi: Optional[str] = None
    google_maps_url: Optional[str] = None
    hero_heading_hindi: Optional[str] = None
    hero_heading_english: Optional[str] = None
    hero_description: Optional[str] = None
    hero_description_hindi: Optional[str] = None
    about_intro: Optional[str] = None


class BusinessSettingsResponse(BaseModel):
    id: int
    business_name: str
    business_name_hindi: str
    proprietor_name: str
    phone: str
    whatsapp_number: str
    address: str
    address_hindi: str
    google_maps_url: str
    hero_heading_hindi: str
    hero_heading_english: str
    hero_description: str
    hero_description_hindi: str
    about_intro: str

    class Config:
        from_attributes = True
