import json, math, re, os
from app.database import Base, engine, SessionLocal
from app.models import Recipe

DATA = os.getenv("RECIPES_PATH", "./US_recipes_null.json")

def kcal_from_nutrients(nutr):
    if not isinstance(nutr, dict): return None
    raw = nutr.get("calories") or ""
    m = re.search(r"(\d+(\.\d+)?)", str(raw))
    return int(float(m.group(1))) if m else None

def to_int(v):
    if v is None: return None
    try:
        if isinstance(v, str) and v.lower() == "nan":
            return None
        return int(float(v))
    except Exception:
        return None

def to_float(v):
    if v is None: return None
    try:
        f = float(v)
        return None if math.isnan(f) else f
    except Exception:
        return None

if __name__ == "__main__":
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    with open(DATA, "r", encoding="utf-8") as f:
        j = json.load(f)

    # j might be dict keyed by indices or list
    items = j if isinstance(j, list) else list(j.values())

    for r in items:
        rec = Recipe(
            cuisine=r.get("cuisine"),
            title=r.get("title") or "Untitled",
            rating=to_float(r.get("rating")),
            prep_time=to_int(r.get("prep_time")),
            cook_time=to_int(r.get("cook_time")),
            total_time=to_int(r.get("total_time")),
            description=r.get("description"),
            nutrients=r.get("nutrients"),
            serves=r.get("serves"),
            calories_kcal=kcal_from_nutrients(r.get("nutrients")),
        )
        db.add(rec)
    db.commit()
    db.close()
    print("Loaded recipes.")
