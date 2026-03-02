from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.exc import OperationalError
import time
from app.core.config import DATABASE_URL

engine = create_engine(DATABASE_URL)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

def wait_for_db():
    retries = 10
    while retries > 0:
        try:
            engine.connect()
            print("Database connected successfully")
            return
        except OperationalError:
            print("Waiting for database...")
            retries -= 1
            time.sleep(3)

    raise Exception("Could not connect to database")