import os

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://admin:akash123@postgres:5432/ticketdb"
)