import os
from pydantic import BaseModel

class Settings(BaseModel):
    PROJECT_NAME: str = "Cyber Scam City API"
    VERSION: str = "1.0.0"
    API_V1_PREFIX: str = "/api/v1"
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite+aiosqlite:///./cyber_scam_city.db")
    ADMIN_API_KEY: str = os.getenv("ADMIN_API_KEY", "cyber-scam-city-admin-2026")
    CORS_ORIGINS: list[str] = ["http://localhost:5173", "http://localhost:3000", "*"]

settings = Settings()
