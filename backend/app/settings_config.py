import os


def get_db_uri():
    return os.environ.get("DATABASE_URL", "sqlite:///./annapurna_hall.db")


def get_app_key():
    return os.environ.get("JWT_SIGNING_VALUE", "local-dev-only")


ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 720
CORS_ORIGINS = os.environ.get("CORS_ORIGINS", "http://localhost:5173")
