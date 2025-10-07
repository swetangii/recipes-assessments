from sqlalchemy.orm import Session
from sqlalchemy import func, select
from .models import Recipe
from .query_ops import parse_op

def get_total(db: Session) -> int:
    return db.scalar(select(func.count(Recipe.id))) or 0

def get_recipes(db: Session, page: int, limit: int):
    stmt = (
        select(Recipe)
        .order_by(Recipe.rating.desc().nullslast())
        .offset((page - 1) * limit)
        .limit(limit)
    )
    return db.scalars(stmt).all()

def search_recipes(db: Session, title: str | None, cuisine: str | None,
                   rating: str | None, total_time: str | None, calories: str | None):
    stmt = select(Recipe)

    if title:
        stmt = stmt.where(func.lower(Recipe.title).like(f"%{title.lower()}%"))
    if cuisine:
        stmt = stmt.where(Recipe.cuisine == cuisine)

    def apply_numeric(column, raw):
        nonlocal stmt
        op, num = parse_op(raw)
        if num is None: return
        ops = {
            "<": column < num, "<=": column <= num,
            ">": column > num, ">=": column >= num,
            "=": column == num
        }
        stmt = stmt.where(ops[op])

    apply_numeric(Recipe.rating, rating)
    apply_numeric(Recipe.total_time, total_time)
    apply_numeric(Recipe.calories_kcal, calories)

    return db.scalars(stmt.order_by(Recipe.rating.desc().nullslast())).all()
