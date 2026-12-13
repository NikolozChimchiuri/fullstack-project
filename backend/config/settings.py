class Settings:
    PROJECT_NAME: str = "FullStack Modern App"
    VERSION: str = "1.0.0"
    SECRET_KEY: str = "super-secret-key-change-in-production"
    ALLOWED_ORIGINS: list = ["http://localhost:5173"]

settings = Settings()