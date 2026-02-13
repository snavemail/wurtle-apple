from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.auth import get_current_user
from app.models.user import User
from app.models.workout import Workout, WorkoutExercise, WorkoutSet
from app.schemas.workout import (
    WorkoutCreateRequest,
    WorkoutResponse,
    WorkoutExerciseSchema,
    SetSchema,
)

router = APIRouter(prefix="/workouts", tags=["workouts"])


def workout_to_response(workout: Workout) -> WorkoutResponse:
    exercises = []
    for we in sorted(workout.exercises, key=lambda e: e.order):
        sets = [
            SetSchema(weight=s.weight, reps=s.reps)
            for s in sorted(we.sets, key=lambda s: s.set_number)
        ]
        exercises.append(
            WorkoutExerciseSchema(
                exercise_id=we.exercise_id,
                exercise_name=we.exercise_name,
                sets=sets,
            )
        )
    return WorkoutResponse(
        id=workout.id,
        user_id=workout.user_id,
        name=workout.name,
        exercises=exercises,
        created_at=str(workout.created_at),
    )


@router.post("/", response_model=WorkoutResponse)
def create_workout(
    body: WorkoutCreateRequest,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    workout = Workout(user_id=user.id, name=body.name)
    db.add(workout)
    db.flush()

    for i, ex in enumerate(body.exercises):
        we = WorkoutExercise(
            workout_id=workout.id,
            exercise_id=ex.exercise_id,
            exercise_name=ex.exercise_name,
            order=i,
        )
        db.add(we)
        db.flush()

        for j, s in enumerate(ex.sets):
            ws = WorkoutSet(
                workout_exercise_id=we.id,
                set_number=j + 1,
                weight=s.weight,
                reps=s.reps,
            )
            db.add(ws)

    db.commit()
    db.refresh(workout)
    return workout_to_response(workout)


@router.get("/", response_model=list[WorkoutResponse])
def list_workouts(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    workouts = (
        db.query(Workout)
        .filter(Workout.user_id == user.id)
        .order_by(Workout.created_at.desc())
        .all()
    )
    return [workout_to_response(w) for w in workouts]


@router.get("/{workout_id}", response_model=WorkoutResponse)
def get_workout(
    workout_id: str,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    workout = db.query(Workout).filter(
        Workout.id == workout_id, Workout.user_id == user.id
    ).first()
    if not workout:
        raise HTTPException(status_code=404, detail="Workout not found")
    return workout_to_response(workout)
