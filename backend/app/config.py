import os
from pydantic import BaseModel, Field

def parse_cors_origins() -> list[str]:
    raw = os.getenv("CORS_ORIGINS")
    if raw:
        return [orig.strip() for orig in raw.split(",") if orig.strip()]
    return ["http://localhost:5173", "http://localhost:3000", "*"]

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEFAULT_DB_PATH = os.path.join(BASE_DIR, "cyber_scam_city.db")

class Settings(BaseModel):
    PROJECT_NAME: str = Field(default_factory=lambda: os.getenv("PROJECT_NAME", "Cyber Scam City API"))
    VERSION: str = "1.0.0"
    API_V1_PREFIX: str = "/api/v1"
    DATABASE_URL: str = Field(default_factory=lambda: os.getenv("DATABASE_URL", f"sqlite+aiosqlite:///{DEFAULT_DB_PATH}"))
    ADMIN_API_KEY: str = Field(default_factory=lambda: os.getenv("ADMIN_API_KEY", "cyber-scam-city-admin-2026"))
    CORS_ORIGINS: list[str] = Field(default_factory=parse_cors_origins)

settings = Settings()
