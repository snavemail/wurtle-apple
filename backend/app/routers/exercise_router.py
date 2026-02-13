from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.exercise import Exercise
from app.schemas.workout import ExerciseResponse

router = APIRouter(prefix="/exercises", tags=["exercises"])


@router.get("/", response_model=list[ExerciseResponse])
def list_exercises(db: Session = Depends(get_db)):
    exercises = db.query(Exercise).order_by(Exercise.muscle_group, Exercise.name).all()
    return exercises
