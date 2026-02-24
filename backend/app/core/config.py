from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    PROJECT_NAME: str = "ETR Engine"
    VERSION: str = "0.1.0"
    API_V1_STR: str = "/api/v1"

    # CORS — comma-separated origins in .env
    ALLOWED_ORIGINS: list[str] = ["http://localhost:5173"]

    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()
