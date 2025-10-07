# Recipes Assessment

Full-stack project (FastAPI backend + Next.js frontend) prepared for submission.

## What is included
- backend/  (FastAPI app, DB loader, requirements)
- frontend/ (Next.js + MUI app)
- US_recipes_null.json included in backend/

## Run backend (SQLite)
cd backend
python -m venv .venv
source .venv/bin/activate    # Linux/Mac
.venv\Scripts\activate     # Windows
pip install -r requirements.txt
python load_json.py
uvicorn app.main:app --reload --port 8000

API docs: http://localhost:8000/docs

## Run frontend
cd frontend
npm install
# create .env.local if you need to change API base:
# NEXT_PUBLIC_API_BASE=http://localhost:8000
npm run dev
Open http://localhost:3000

## Notes
- The frontend default API base is `http://localhost:8000` but you can change it by creating `frontend/.env.local` with `NEXT_PUBLIC_API_BASE=<your teacher's API URL>` if you need the frontend to call your teacher's server.
