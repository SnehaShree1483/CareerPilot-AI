from fastapi import FastAPI
from database import engine
from models import Base
from routes.users import router
from fastapi.middleware.cors import CORSMiddleware
from routes.resume import router as resume_router
from fastapi.staticfiles import StaticFiles
from routes.ai import router as ai_router

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

app.include_router(router)
app.include_router(resume_router)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")
app.include_router(ai_router)

@app.get("/")
def home():
    return {
        "message": "CareerPilot AI Backend Running"
    }