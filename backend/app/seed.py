import getpass
import os
from app.database import Base, SessionLocal, engine
from app.models import AdminUser, Package, Service
from app.routers.settings import get_or_create_settings
from app.utils.security import hash_password


def seed_initial_data():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        get_or_create_settings(db)

        if db.query(Service).count() == 0:
            default_services = [
                Service(
                    category="Wedding & Marriage Functions",
                    title="Wedding & Marriage Functions",
                    description="Proposed venue arrangements for auspicious wedding ceremonies, engagements, receptions, pre-wedding rituals, and family celebrations.",
                    items="Wedding ceremony, Engagement, Reception, Pre-wedding functions, Family wedding celebrations",
                ),
                Service(
                    category="Birthday & Anniversary",
                    title="Birthday & Anniversary Celebrations",
                    description="Warm, joyful setups tailored for milestone birthdays, wedding anniversaries, baby showers, naming ceremonies, and family get-togethers.",
                    items="Birthday parties, Anniversary celebrations, Baby shower, Naming ceremony, Other family celebrations",
                ),
                Service(
                    category="Catering Services",
                    title="Catering Services",
                    description="Pure vegetarian dining, customized regional & festive menus, hygienic buffet layouts, and snacks & refreshments.",
                    items="Vegetarian food arrangements, Customized menus, Buffet arrangements, Snacks and refreshments, Enquire for outdoor catering availability",
                ),
                Service(
                    category="Decoration Services",
                    title="Decoration Services",
                    description="Traditional floral mandaps, wedding stage backdrops, themed birthday balloon setups, and warm festive lighting.",
                    items="Wedding stage decoration, Floral decoration, Balloon decoration, Birthday theme decoration, Lighting arrangements, Customized event decoration",
                ),
                Service(
                    category="Corporate & Meeting Facilities",
                    title="Corporate & Meeting Facilities",
                    description="Organized indoor seating and hospitality support for business meetings, seminars, training workshops, and local conferences.",
                    items="Business meetings, Conferences, Training sessions, Small corporate events, Seminar arrangements",
                ),
                Service(
                    category="Additional Event Facilities",
                    title="Additional Event Facilities",
                    description="Supporting coordination for sound systems, DJ setup, photography/videography, seating layouts, and event planning.",
                    items="Sound system, DJ arrangements, Photography and videography coordination, Seating arrangements, Event planning assistance",
                ),
            ]
            db.add_all(default_services)

        if db.query(Package).count() == 0:
            default_packages = [
                Package(
                    name="Wedding Celebration Package",
                    description="Comprehensive banquet hall booking with customizable stage decoration, seating, lighting, and vegetarian catering options.",
                    starting_price="Contact us for customized pricing",
                    included_services="Main banquet hall, stage & floral decor options, guest seating, lighting, catering coordination",
                    guest_capacity="Customizable based on your guest list",
                ),
                Package(
                    name="Birthday Party Package",
                    description="Cheerful indoor celebration setup with themed balloon decor, music support, and snack or dinner buffet arrangements.",
                    starting_price="Contact us for customized pricing",
                    included_services="Event space, balloon & theme decor, seating, snacks & refreshments",
                    guest_capacity="Small to medium family gatherings",
                ),
                Package(
                    name="Anniversary Package",
                    description="Elegant evening setup with warm floral accents, stage backdrop, and customized family dining.",
                    starting_price="Contact us for customized pricing",
                    included_services="Hall booking, floral stage backdrop, lighting, customized dinner menu",
                    guest_capacity="Intimate to mid-sized gatherings",
                ),
                Package(
                    name="Corporate Meeting Package",
                    description="Clean theatre or cluster seating for seminars, dealer meets, and training sessions with tea, snacks, and lunch options.",
                    starting_price="Contact us for customized pricing",
                    included_services="Meeting hall setup, sound & mic support, tea/snacks & buffet lunch",
                    guest_capacity="Flexible seating layouts",
                ),
                Package(
                    name="Catering Package",
                    description="Customizable pure vegetarian festive menus prepared for events hosted at Annapurna Hall.",
                    starting_price="Contact us for customized pricing",
                    included_services="Menu planning, buffet counters, serving staff, snacks & sweets",
                    guest_capacity="Tailored to guest count",
                ),
                Package(
                    name="Decoration Package",
                    description="Traditional marigold & rose floral arrangements, burgundy-gold drapes, lighting, and custom stage styling.",
                    starting_price="Contact us for customized pricing",
                    included_services="Entrance gate, mandap/stage backdrop, lighting & seating accents",
                    guest_capacity="All event sizes",
                ),
            ]
            db.add_all(default_packages)

        db.commit()
        print("Initial services, packages, and settings seeded.")
    finally:
        db.close()


def create_initial_admin():
    db = SessionLocal()
    try:
        username = os.environ.get("INITIAL_ADMIN_USERNAME") or input("Enter admin username: ").strip()
        password = os.environ.get("INITIAL_ADMIN_PASSWORD") or getpass.getpass("Enter admin password: ")
        full_name = os.environ.get("INITIAL_ADMIN_NAME", "Ajay Kumar")

        existing = db.query(AdminUser).filter(AdminUser.username == username).first()
        if existing:
            print(f"Admin user '{username}' already exists.")
            return

        admin = AdminUser(
            username=username,
            full_name=full_name,
            hashed_password=hash_password(password),
        )
        db.add(admin)
        db.commit()
        print(f"Admin user '{username}' created successfully.")
    finally:
        db.close()


if __name__ == "__main__":
    seed_initial_data()
    create_initial_admin()
