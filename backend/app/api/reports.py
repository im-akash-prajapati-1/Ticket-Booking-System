from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.db.session import SessionLocal
from app.models.booking import Booking
from app.models.event import Event
from app.core.security import require_admin, get_current_user

router = APIRouter(prefix="/reports", tags=["Reports"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/total")
def total_bookings(
    db: Session = Depends(get_db),
    admin=Depends(require_admin)
):
    count = db.query(func.count(Booking.id)).scalar()
    return {"total_bookings": count}


@router.get("/event-wise")
def event_wise_bookings(
    db: Session = Depends(get_db),
    admin=Depends(require_admin)
):
    result = (
        db.query(Booking.event_id, func.count(Booking.id))
        .group_by(Booking.event_id)
        .all()
    )

    return [
        {"event_id": r[0], "bookings": r[1]}
        for r in result
    ]


@router.get("/my-bookings")
def my_bookings(
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):
    # join with Event to include event name and date/time in the response
    result = (
        db.query(Booking, Event)
        .join(Event, Booking.event_id == Event.id)
        .filter(Booking.user_id == user.id)
        .all()
    )

    return [
        {
            "id": b.id,
            "event_id": b.event_id,
            "event_name": e.name,
            "event_date": e.date.isoformat() if e.date else None,
            "seat_number": b.seat_number,
            "status": b.status,
            "created_at": b.created_at.isoformat() if b.created_at else None,
        }
        for b, e in result
    ]