from sqlalchemy import Column, Integer, String, Float, Text
from sqlalchemy.dialects.sqlite import JSON as SQLITE_JSON
try:
    from sqlalchemy.dialects.postgresql import JSONB as PG_JSONB
    JSONType = PG_JSONB
except Exception:
    JSONType = SQLITE_JSON

from .database import Base

class Recipe(Base):
    __tablename__ = "recipes"
    id = Column(Integer, primary_key=True, index=True)
    cuisine = Column(String)
    title = Column(String, nullable=False, index=True)
    rating = Column(Float)
    prep_time = Column(Integer)
    cook_time = Column(Integer)
    total_time = Column(Integer)
    description = Column(Text)
    nutrients = Column(JSONType)
    serves = Column(String)
    calories_kcal = Column(Integer)
