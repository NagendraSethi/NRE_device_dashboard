from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    APP_NAME: str = "NRE Device Dashboard"
    DEBUG: bool = True
    BACKEND_PORT: int = 8000
    ALLOWED_ORIGINS: list[str] = ["http://localhost:5173", "http://127.0.0.1:5173"]

    class Config:
        env_file = ".env"

settings = Settings()