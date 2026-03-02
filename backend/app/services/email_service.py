import os
import ssl
import smtplib
from email.message import EmailMessage

SMTP_SERVER = os.getenv("SMTP_SERVER", "smtp.gmail.com")
SMTP_PORT = 465

EMAIL_USER = os.getenv("EMAIL_USER")
EMAIL_PASSWORD = os.getenv("EMAIL_PASSWORD")
ADMIN_EMAIL = os.getenv("ADMIN_EMAIL", EMAIL_USER)


def send_email(to_email: str, subject: str, body: str) -> None:
    if not EMAIL_USER or not EMAIL_PASSWORD:
        raise ValueError("EMAIL_USER or EMAIL_PASSWORD not set")

    msg = EmailMessage()
    msg["From"] = EMAIL_USER
    msg["To"] = to_email
    msg["Subject"] = subject
    msg.set_content(body.strip())
    context = ssl.create_default_context()

    with smtplib.SMTP_SSL(SMTP_SERVER, SMTP_PORT, context=context) as server:
        server.login(EMAIL_USER, EMAIL_PASSWORD)
        server.send_message(msg)


def send_booking_email(user_email: str, booking_details: dict) -> None:
    subject = "Booking Confirmation"

    body = f"""
        Booking Confirmed!

        Event: {booking_details['event']}
        Seat: {booking_details['seat']}
        Booking ID: {booking_details['booking_id']}
        """
    send_email(user_email, subject, body)
    if ADMIN_EMAIL:
        send_email(ADMIN_EMAIL, subject, body)