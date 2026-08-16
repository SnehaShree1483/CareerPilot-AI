from fastapi import APIRouter
from sqlalchemy.orm import Session
from database import SessionLocal
from models import User
from auth import hash_password, verify_password
from passlib.context import CryptContext
from schemas import UserCreate, UserLogin, UserProfile

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)

def hash_password(password: str):
    return pwd_context.hash(password)

def verify_password(
    plain_password: str,
    hashed_password: str
):
    return pwd_context.verify(
        plain_password,
        hashed_password
    )

router = APIRouter()


@router.post("/register")
def register(user: UserCreate):
    db: Session = SessionLocal()

    existing_user = (
        db.query(User)
        .filter(User.email == user.email)
        .first()
    )

    if existing_user:
        return {
            "message": "Email already registered"
        }

    new_user = User(
    full_name=user.full_name,
    email=user.email,
    password=hash_password(user.password)
)

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "User registered successfully"
    }
@router.post("/login")
def login(user: UserLogin):
    db: Session = SessionLocal()

    existing_user = (
        db.query(User)
        .filter(User.email == user.email)
        .first()
    )

    if not existing_user:
        return {
            "message": "User not found"
        }

    if not verify_password(
        user.password,
        existing_user.password
    ):
        return {
            "message": "Invalid password"
        }

    return {
        "message": "Login successful",
        "user_id": existing_user.id
    }

@router.get("/profile/{user_id}", response_model=UserProfile)
def get_profile(user_id: int):
    db: Session = SessionLocal()

    user = (
        db.query(User)
        .filter(User.id == user_id)
        .first()
    )

    if not user:
        return {
            "message": "User not found"
        }

    return user