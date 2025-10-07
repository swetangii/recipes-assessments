from fastapi import FastAPI, Depends, Query
from sqlalchemy.orm import Session
from .database import Base, engine, SessionLocal
from .schemas import RecipeOut, PaginatedRecipes
from .crud import get_recipes, get_total, search_recipes

Base.metadata.create_all(bind=engine)
app = FastAPI(title="Recipes API")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/api/recipes", response_model=PaginatedRecipes)
def list_recipes(
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db)
):
    total = get_total(db)
    data = get_recipes(db, page, limit)
    return {"page": page, "limit": limit, "total": total, "data": data}

@app.get("/api/recipes/search", response_model=list[RecipeOut])
def search(
    calories: str | None = None,
    title: str | None = None,
    cuisine: str | None = None,
    total_time: str | None = None,
    rating: str | None = None,
    db: Session = Depends(get_db)
):
    return search_recipes(db, title, cuisine, rating, total_time, calories)
