from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.settings_config import CORS_ORIGINS
from app.database import Base, engine
from app.routers import (
    auth,
    enquiries,
    gallery,
    packages,
    services,
    settings as settings_router,
    testimonials,
)

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Annapurna Hall API",
    description="Backend API for Annapurna Hall (अन्नपूर्णा हॉल) Banquet & Event Venue",
    version="1.0.0",
)

origins = [origin.strip() for origin in CORS_ORIGINS.split(",") if origin.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_origin_regex=r"https?://(localhost|127\.0\.0\.1)(:\d+)?",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(enquiries.router)
app.include_router(services.router)
app.include_router(packages.router)
app.include_router(gallery.router)
app.include_router(testimonials.router)
app.include_router(settings_router.router)


@app.get("/")
def root():
    return {
        "message": "Annapurna Hall API is running",
        "health": "/api/health",
        "docs": "/docs",
    }


@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "Annapurna Hall API"}
