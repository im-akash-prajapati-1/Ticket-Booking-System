from fastapi import FastAPI
from app.db.session import engine, wait_for_db
from app.db.base import Base
from app.api import auth, events, bookings, reports
from app.models import user, event, booking
from fastapi.middleware.cors import CORSMiddleware
from fastapi import WebSocket, WebSocketDisconnect
from app.core.websocket_manager import manager

app = FastAPI(title="Ticket Booking API")

app.include_router(auth.router)
app.include_router(events.router)
app.include_router(bookings.router)
app.include_router(reports.router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.websocket("/ws/{user_id}")
async def websocket_endpoint(websocket: WebSocket, user_id: str):
    await manager.connect(user_id, websocket)
    try:
        while True:
            await websocket.receive_text()
    except WebSocketDisconnect:
        manager.disconnect(user_id, websocket)

@app.on_event("startup")
def startup():
    wait_for_db()
    Base.metadata.create_all(bind=engine)

@app.get("/")
def health_check():
    return {"status": "API Running with DB"}