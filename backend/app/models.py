from datetime import datetime, timezone
from sqlalchemy import Boolean, Column, Date, DateTime, Integer, String, Text
from app.database import Base


def utc_now():
    return datetime.now(timezone.utc)


class AdminUser(Base):
    __tablename__ = "admin_users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(80), unique=True, nullable=False, index=True)
    full_name = Column(String(120), nullable=False, default="Ajay Kumar")
    hashed_password = Column(String(255), nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime(timezone=True), default=utc_now, nullable=False)


class BookingEnquiry(Base):
    __tablename__ = "booking_enquiries"

    id = Column(Integer, primary_key=True, index=True)
    customer_name = Column(String(120), nullable=False)
    phone = Column(String(20), nullable=False, index=True)
    event_type = Column(String(100), nullable=False, index=True)
    event_date = Column(Date, nullable=False, index=True)
    guest_count = Column(Integer, nullable=False)
    preferred_services = Column(String(255), default="", nullable=False)
    catering_required = Column(Boolean, default=False, nullable=False)
    decoration_required = Column(Boolean, default=False, nullable=False)
    message = Column(Text, default="", nullable=False)
    status = Column(String(40), default="New", nullable=False, index=True)
    created_at = Column(DateTime(timezone=True), default=utc_now, nullable=False)
    updated_at = Column(
        DateTime(timezone=True), default=utc_now, onupdate=utc_now, nullable=False
    )


class Service(Base):
    __tablename__ = "services"

    id = Column(Integer, primary_key=True, index=True)
    category = Column(String(120), nullable=False)
    title = Column(String(150), nullable=False)
    description = Column(Text, nullable=False)
    items = Column(Text, default="", nullable=False)  # Comma-separated or JSON string
    is_active = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime(timezone=True), default=utc_now, nullable=False)


class Package(Base):
    __tablename__ = "packages"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(150), nullable=False)
    description = Column(Text, nullable=False)
    starting_price = Column(
        String(120), default="Contact us for customized pricing", nullable=False
    )
    included_services = Column(Text, default="", nullable=False)
    guest_capacity = Column(String(120), default="", nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime(timezone=True), default=utc_now, nullable=False)


class GalleryImage(Base):
    __tablename__ = "gallery_images"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(150), nullable=False)
    category = Column(String(80), nullable=False, index=True)
    image_url = Column(String(500), nullable=False)
    caption = Column(Text, default="", nullable=False)
    created_at = Column(DateTime(timezone=True), default=utc_now, nullable=False)


class Testimonial(Base):
    __tablename__ = "testimonials"

    id = Column(Integer, primary_key=True, index=True)
    author_name = Column(String(120), nullable=False)
    event_type = Column(String(100), default="", nullable=False)
    quote = Column(Text, nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime(timezone=True), default=utc_now, nullable=False)


class BusinessSettings(Base):
    __tablename__ = "business_settings"

    id = Column(Integer, primary_key=True, index=True)
    business_name = Column(String(150), default="Annapurna Hall", nullable=False)
    business_name_hindi = Column(String(150), default="अन्नपूर्णा हॉल", nullable=False)
    proprietor_name = Column(String(120), default="Ajay Kumar", nullable=False)
    phone = Column(String(20), default="7631282611", nullable=False)
    whatsapp_number = Column(String(20), default="7631282611", nullable=False)
    address = Column(
        String(255),
        default="Patna–Daniyawan–Samsera Road, Bihar, India",
        nullable=False,
    )
    address_hindi = Column(
        String(255),
        default="पटना–दनियावां–समसेरा रोड, बिहार, भारत",
        nullable=False,
    )
    google_maps_url = Column(
        String(500),
        default="https://www.google.com/maps/search/?api=1&query=Patna+Daniyawan+Samsera+Road+Bihar+India",
        nullable=False,
    )
    hero_heading_hindi = Column(
        String(255), default="आपके हर खास पल को बनाएं यादगार!", nullable=False
    )
    hero_heading_english = Column(
        String(255),
        default="Celebrate Your Special Moments at Annapurna Hall",
        nullable=False,
    )
    hero_description = Column(Text, default="", nullable=False)
    hero_description_hindi = Column(Text, default="", nullable=False)
    about_intro = Column(Text, default="", nullable=False)
    updated_at = Column(
        DateTime(timezone=True), default=utc_now, onupdate=utc_now, nullable=False
    )
