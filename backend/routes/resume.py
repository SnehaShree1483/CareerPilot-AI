from fastapi import APIRouter, UploadFile, File
from sqlalchemy.orm import Session
from database import SessionLocal
from models import Resume
import shutil
import os
from sqlalchemy import desc

router = APIRouter()

UPLOAD_FOLDER = "uploads"

@router.post("/upload-resume")
def upload_resume(
    user_id: int,
    file: UploadFile = File(...)
):
    db: Session = SessionLocal()

    os.makedirs(UPLOAD_FOLDER, exist_ok=True)

    file_location = os.path.join(
        UPLOAD_FOLDER,
        file.filename
    )

    with open(file_location, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    resume = Resume(
        user_id=user_id,
        file_name=file.filename,
        file_path=file_location
    )

    db.add(resume)
    db.commit()
    db.refresh(resume)

    return {
        "message": "Resume uploaded successfully",
        "file_name": file.filename
    }

@router.get("/resume/{user_id}")
def get_resume(user_id: int):

    db: Session = SessionLocal()

    resume = (
        db.query(Resume)
        .filter(Resume.user_id == user_id)
        .order_by(desc(Resume.uploaded_at))
        .first()
    )

    if not resume:
        return {
            "message": "No resume uploaded"
        }

    return {
        "file_name": resume.file_name,
        "uploaded_at": resume.uploaded_at,
         "file_url": f"/uploads/{resume.file_name}"
    }