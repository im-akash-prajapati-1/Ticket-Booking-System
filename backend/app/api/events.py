from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.session import SessionLocal
from app.models.event import Event
from app.schemas.event import EventCreate, EventResponse
from app.core.security import require_admin, get_current_user
from uuid import uuid4

router = APIRouter(prefix="/events", tags=["Events"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/", response_model=EventResponse)
def create_event(
    event: EventCreate,
    db: Session = Depends(get_db),
    admin_user=Depends(require_admin)  # 🔥 Only admin allowed
):
    new_event = Event(
        id=uuid4(),
        name=event.name,
        description=event.description,
        location=event.location,
        date=event.date,
        price=event.price,
        total_seats=event.total_seats,
        created_by=admin_user.id
    )

    db.add(new_event)
    db.commit()
    db.refresh(new_event)

    return new_event


@router.get("/", response_model=list[EventResponse])
def list_events(
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):
    return db.query(Event).all()