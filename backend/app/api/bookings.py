from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from uuid import uuid4
from app.db.session import SessionLocal
from app.models.booking import Booking
from app.models.event import Event
from app.schemas.booking import BookingCreate, BookingResponse
from app.core.security import get_current_user
from app.core.redis_client import redis_client
from app.tasks.celery_worker import process_booking_email
from random import choice

router = APIRouter(prefix="/bookings", tags=["Bookings"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/event/{event_id}/seats")
def get_booked_seats(event_id: str, db: Session = Depends(get_db)):
    bookings = db.query(Booking).filter(
        Booking.event_id == event_id,
        Booking.status == "CONFIRMED"
    ).all()

    return [b.seat_number for b in bookings]

@router.post("/", response_model=list[BookingResponse])
def book_seat(
    booking: BookingCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    event = db.query(Event).filter(Event.id == booking.event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    created_bookings = []
    locked_keys = []

    try:
        # lock all seats first
        for seat in booking.seat_number:
            seat_key = f"seat:{booking.event_id}:{seat}"

            locked = redis_client.set(
                seat_key,
                str(current_user.id),
                nx=True,
                ex=300
            )

            if not locked:
                raise HTTPException(
                    status_code=400,
                    detail=f"Seat {seat} already booked or locked"
                )

            locked_keys.append(seat_key)

        #Checking DB for existing bookings
        for seat in booking.seat_number:
            existing = db.query(Booking).filter(
                Booking.event_id == booking.event_id,
                Booking.seat_number == seat,
                Booking.status == "CONFIRMED"
            ).first()

            if existing:
                raise HTTPException(
                    status_code=400,
                    detail=f"Seat {seat} already booked"
                )

        #Create all bookings
        for seat in booking.seat_number:
            new_booking = Booking(
                id=uuid4(),
                user_id=current_user.id,
                event_id=booking.event_id,
                seat_number=seat,
                status="CONFIRMED"
            )

            db.add(new_booking)
            created_bookings.append(new_booking)

        db.commit()

        #Trigger email
        booking_details = {
            "event": event.name,
            "description": event.description,
            "Location": event.location,
            "Time": event.date,
            "seat": ", ".join(booking.seat_number),
            "booking_id": str(created_bookings[0].id)
        }

        process_booking_email.delay(
            current_user.id,
            booking_details,
        )

        return created_bookings

    except HTTPException:
        db.rollback()
        raise

    finally:
        for key in locked_keys:
            redis_client.delete(key)

@router.post("/cancel/{booking_id}")
def cancel_booking(
    booking_id: str,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    booking = db.query(Booking).filter(
        Booking.id == booking_id,
        Booking.user_id == current_user.id
    ).first()

    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")

    if booking.status != "CONFIRMED":
        raise HTTPException(status_code=400, detail="Only confirmed bookings can be cancelled")

    booking.status = "CANCELLED"
    db.commit()

    return {"message": "Booking cancelled successfully"}