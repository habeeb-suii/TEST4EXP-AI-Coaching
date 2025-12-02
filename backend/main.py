from fastapi import FastAPI, UploadFile, File, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import random
import datetime

# --- DATABASE SETUP (SQLAlchemy) ---
from sqlalchemy import create_engine, Column, Integer, String, DateTime, JSON
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session

# 1. Create the Database File (datanyx.db)
SQLALCHEMY_DATABASE_URL = "sqlite:///./datanyx.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# 2. Define the Table Structure
class AnalysisRecord(Base):
    __tablename__ = "analysis_history"
    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    role = Column(String) # Student, Pro, etc.
    overall_score = Column(Integer)
    # We will store the detailed feedback as a JSON string
    details = Column(JSON) 

# 3. Create the Tables
Base.metadata.create_all(bind=engine)

# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# --- FASTAPI APP ---
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- MODELS ---
class TimelinePoint(BaseModel):
    time: str
    emotion_score: int
    confidence: int

class AnalysisResponse(BaseModel):
    id: int # Added ID so frontend knows it was saved
    overall_confidence_score: int
    speaking_speed_wpm: int
    eye_contact_percentage: int
    emotion_stability_score: int
    tone_energy_score: int
    speech_fluency_score: int
    expression_label: str
    gesture_label: str
    speech_sentiment: str
    resonance_skill: str
    feedback_points: List[str]
    timeline_data: List[TimelinePoint]

# --- ENDPOINTS ---

@app.post("/analyze", response_model=AnalysisResponse)
async def analyze_video(file: UploadFile = File(...), db: Session = Depends(get_db)):
    
    # 1. GENERATE AI DATA (Simulation)
    confidence = random.randint(65, 95)
    eye_contact = random.randint(40, 90)
    wpm = random.randint(110, 170)
    energy = random.randint(60, 95)
    stability = random.randint(50, 90)
    
    feedback = []
    if eye_contact < 50: feedback.append("⚠️ Eye contact is low. Look at the camera.")
    else: feedback.append("✅ Excellent eye contact!")
    
    if wpm > 160: feedback.append("⚠️ You are speaking too fast.")
    else: feedback.append("✅ Pacing is composed and clear.")

    timeline = []
    for i in range(0, 10):
        timeline.append({
            "time": f"{i}m", 
            "emotion_score": min(100, max(0, stability + random.randint(-15, 15))), 
            "confidence": min(100, max(0, confidence + random.randint(-10, 10)))
        })

    response_data = {
        "overall_confidence_score": confidence,
        "speaking_speed_wpm": wpm,
        "eye_contact_percentage": eye_contact,
        "emotion_stability_score": stability,
        "tone_energy_score": energy,
        "speech_fluency_score": random.randint(70, 95),
        "expression_label": "Focused",
        "gesture_label": "Open Palms",
        "speech_sentiment": "Positive",
        "resonance_skill": "Vocal Variety",
        "feedback_points": feedback,
        "timeline_data": timeline
    }

    # 2. SAVE TO DATABASE (The "Backend" part!)
    db_record = AnalysisRecord(
        filename=file.filename,
        role="Student", # Default for now
        overall_score=confidence,
        details=response_data
    )
    db.add(db_record)
    db.commit()
    db.refresh(db_record)

    # Return data with the new DB ID
    return {**response_data, "id": db_record.id}

# --- NEW ENDPOINT: SHOW HISTORY ---
@app.get("/history")
def read_history(db: Session = Depends(get_db)):
    # This fetches the last 10 records
    return db.query(AnalysisRecord).order_by(AnalysisRecord.id.desc()).limit(10).all()

# Run with: uvicorn main:app --reload --port 8000