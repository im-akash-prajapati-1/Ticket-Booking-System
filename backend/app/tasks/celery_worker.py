import os
import asyncio
from datetime import datetime, timedelta
from celery import Celery
from app.db.session import SessionLocal
import app.models.user
import app.models.booking
import app.models.event
from app.models.booking import Booking
from app.models.user import User
from app.services.email_service import send_booking_email
from app.core.websocket_manager import manager

REDIS_URL = os.getenv("REDIS_URL", "redis://redis:6379/0")

celery = Celery(
    "ticket_worker",
    broker=REDIS_URL,
    backend=REDIS_URL
)

celery.conf.update(
    task_serializer="json",
    result_serializer="json",
    accept_content=["json"],
    timezone="UTC",
    enable_utc=True,
)

@celery.task
def process_booking_email(user_id, booking_details):
    db = SessionLocal()
    try:
        user = db.query(User).filter(User.id == user_id).first()
        if not user:
            return
        send_booking_email(user.email, booking_details)

    finally:
        db.close()
