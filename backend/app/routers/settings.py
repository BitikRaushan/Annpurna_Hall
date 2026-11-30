from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.dependencies import get_current_admin, get_db
from app.models import AdminUser, BusinessSettings
from app.schemas import BusinessSettingsResponse, BusinessSettingsUpdate

router = APIRouter(prefix="/api/settings", tags=["Business Settings"])


def get_or_create_settings(db: Session) -> BusinessSettings:
    record = db.query(BusinessSettings).first()
    if not record:
        record = BusinessSettings(
            hero_description=(
                "A warm, traditional, and thoughtfully arranged banquet venue for weddings, "
                "birthday celebrations, family gatherings, and corporate events on "
                "Patna–Daniyawan–Samsera Road, Bihar."
            ),
            hero_description_hindi=(
                "पटना–दनियावां–समसेरा रोड पर शादी, विवाह, जन्मदिन, सालगिरह और पारिवारिक व "
                "कॉर्पोरेट आयोजनों के लिए एक भव्य एवं सुसज्जित बैंक्वेट हॉल।"
            ),
            about_intro=(
                "Annapurna Hall (अन्नपूर्णा हॉल), led by proprietor Ajay Kumar, welcomes families "
                "and organizations across the Patna–Daniyawan–Samsera corridor with warm hospitality, "
                "traditional Indian elegance, and customizable event arrangements."
            ),
        )
        db.add(record)
        db.commit()
        db.refresh(record)
    return record


@router.get("", response_model=BusinessSettingsResponse)
def get_settings(db: Session = Depends(get_db)):
    return get_or_create_settings(db)


@router.put("", response_model=BusinessSettingsResponse)
def update_settings(
    payload: BusinessSettingsUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    record = get_or_create_settings(db)
    update_data = payload.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        if value is not None:
            setattr(record, key, value)
    db.commit()
    db.refresh(record)
    return record
