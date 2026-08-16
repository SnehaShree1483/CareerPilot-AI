from fastapi import APIRouter
from sqlalchemy.orm import Session
from sqlalchemy import desc

from database import SessionLocal
from models import Resume
from services.pdf_service import extract_text_from_pdf
from services.gemini_service import analyze_resume

router = APIRouter()


@router.get("/analyze-resume/{user_id}")
def analyze(user_id: int):

    db: Session = SessionLocal()

    resume = (
        db.query(Resume)
        .filter(Resume.user_id == user_id)
        .order_by(desc(Resume.uploaded_at))
        .first()
    )

    if not resume:
        return {
            "success": False,
            "error": "No resume found for this user."
        }

    pdf_path = resume.file_path

    try:
        resume_text = extract_text_from_pdf(pdf_path)

        analysis = analyze_resume(resume_text)

        return {
            "success": True,
            "analysis": analysis
        }

    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }