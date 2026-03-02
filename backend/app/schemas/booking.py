from pydantic import BaseModel
from uuid import UUID
from typing import List

class BookingCreate(BaseModel):
    event_id: UUID
    seat_number: List[str]

class BookingResponse(BaseModel):
    id: UUID
    event_id: UUID
    seat_number: str
    status: str

    class Config:
        from_attributes = True