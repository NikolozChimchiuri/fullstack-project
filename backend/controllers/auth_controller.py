from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from services import auth_service

def register(db: Session, name: str, email: str, password: str):
    user = auth_service.create_user(db, name, email, password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="ეს ელ-ფოსტა უკვე გამოყენებულია"
        )
    return {"id": user.id, "name": user.name, "email": user.email}

def login(db: Session, email: str, password: str):
    user = auth_service.authenticate_user(db, email, password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="არასწორი ელ-ფოსტა ან პაროლი"
        )
    return {"id": user.id, "name": user.name, "email": user.email}