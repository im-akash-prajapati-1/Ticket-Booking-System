import uuid
from sqlalchemy import Column, String, Integer, DateTime, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.db.base import Base

class Event(Base):
    __tablename__ = "events"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String, nullable=False)
    description = Column(String)
    location = Column(String)
    date = Column(DateTime, nullable=False)
    price = Column(Integer, nullable=False)
    total_seats = Column(Integer, nullable=False)

    created_by = Column(UUID(as_uuid=True), ForeignKey("users.id"))
    creator = relationship("User")

    created_at = Column(DateTime(timezone=True), server_default=func.now())