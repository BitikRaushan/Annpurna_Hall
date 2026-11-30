# Annapurna Hall (अन्नपूर्णा हॉल) — Full-Stack Web Application

A modern, mobile-first banquet and event venue website built for **Annapurna Hall**, Patna–Daniyawan–Samsera Road, Bihar, India.

## Tech Stack
- **Frontend:** React.js, Vite, JavaScript, Tailwind CSS, React Router, Axios, Lucide React
- **Backend:** Python, FastAPI, SQLAlchemy, Pydantic, Alembic, Passlib (bcrypt), PyJWT
- **Database:** PostgreSQL (Neon / Render PostgreSQL in production; SQLite supported for local testing)
- **Deployment:** Vercel (Frontend) + Render (Backend) + Neon (PostgreSQL)

## Local Setup

### 1. Backend Setup
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install fastapi uvicorn sqlalchemy psycopg2-binary pydantic passlib[bcrypt] PyJWT alembic pytest httpx
```

Set the following environment variables in your shell or environment file:
- `DATABASE_URL`: PostgreSQL connection string (e.g., from Neon)
- `TOKEN_KEY`: A long random signing string for JWT tokens
- `ACCESS_TOKEN_EXPIRE_MINUTES`: `720`
- `CORS_ORIGINS`: `http://localhost:5173`

Seed initial services, packages, business settings, and create your admin account:
```bash
python -m app.seed
```

Run the FastAPI server:
```bash
uvicorn app.main:app --reload --port 8000
```

### 2. Frontend Setup
```bash
cd frontend
npm install
```

Set `VITE_API_BASE_URL=http://localhost:8000/api` and `VITE_SITE_URL=http://localhost:5173` in your environment, then run:
```bash
npm run dev
```

## Running Backend Tests
```bash
cd backend
pytest
```

## Deployment Guide

### 1. Database (Neon PostgreSQL)
1. Create a free project on Neon (`https://neon.tech`).
2. Copy the PostgreSQL connection string (`postgresql://...`).

### 2. Backend (Render)
1. Push your repository to GitHub.
2. Create a new **Web Service** on Render pointing to `backend/`.
3. **Build Command:** `pip install fastapi uvicorn sqlalchemy psycopg2-binary pydantic passlib[bcrypt] PyJWT alembic`
4. **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5. Add `DATABASE_URL`, `TOKEN_KEY`, and `CORS_ORIGINS` (your Vercel URL) in Render Environment Variables.
6. Run `python -m app.seed` once in Render Shell to seed initial data and create your admin login.

### 3. Frontend (Vercel)
1. Import the repository on Vercel and set the Root Directory to `frontend`.
2. Add `VITE_API_BASE_URL` pointing to your Render backend `/api` URL and `VITE_SITE_URL` pointing to your Vercel URL.
3. Deploy — `vercel.json` handles React Router SPA routes.
