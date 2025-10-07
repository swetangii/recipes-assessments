from pydantic import BaseModel
from typing import Optional, Dict

class RecipeOut(BaseModel):
    id: int
    cuisine: Optional[str]
    title: str
    rating: Optional[float]
    prep_time: Optional[int]
    cook_time: Optional[int]
    total_time: Optional[int]
    description: Optional[str]
    nutrients: Optional[Dict]
    serves: Optional[str]

    class Config:
        orm_mode = True

class PaginatedRecipes(BaseModel):
    page: int
    limit: int
    total: int
    data: list[RecipeOut]
