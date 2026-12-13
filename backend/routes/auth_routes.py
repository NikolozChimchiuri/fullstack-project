from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session
from config.database import get_db
from controllers import auth_controller

router = APIRouter(prefix="/api/auth", tags=["Authentication"])

class RegisterRequest(BaseModel):
    name: str
    email: str
    password: str

class LoginRequest(BaseModel):
    email: str
    password: str

@router.post("/register")
def register_route(data: RegisterRequest, db: Session = Depends(get_db)):
    return auth_controller.register(db, data.name, data.email, data.password)

@router.post("/login")
def login_route(data: LoginRequest, db: Session = Depends(get_db)):
    return auth_controller.login(db, data.email, data.password)