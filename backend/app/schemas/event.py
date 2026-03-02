from pydantic import BaseModel
from datetime import datetime
from uuid import UUID


class EventCreate(BaseModel):
    name: str
    description: str
    location: str
    date: datetime
    price: int
    total_seats: int


class EventResponse(BaseModel):
    id: UUID
    name: str
    description: str
    location: str
    date: datetime
    price: int
    total_seats: int

    class Config:
        from_attributes = True