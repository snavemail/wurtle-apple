from sqlalchemy.orm import Session
from app.models.exercise import Exercise

SEED_EXERCISES = [
    ("Bench Press", "Chest"),
    ("Incline Dumbbell Press", "Chest"),
    ("Cable Fly", "Chest"),
    ("Dumbbell Fly", "Chest"),
    ("Overhead Press", "Shoulders"),
    ("Lateral Raise", "Shoulders"),
    ("Front Raise", "Shoulders"),
    ("Face Pull", "Shoulders"),
    ("Barbell Row", "Back"),
    ("Pull Up", "Back"),
    ("Lat Pulldown", "Back"),
    ("Deadlift", "Back"),
    ("Cable Row", "Back"),
    ("T-Bar Row", "Back"),
    ("Squat", "Legs"),
    ("Romanian Deadlift", "Legs"),
    ("Leg Press", "Legs"),
    ("Leg Curl", "Legs"),
    ("Leg Extension", "Legs"),
    ("Bulgarian Split Squat", "Legs"),
    ("Calf Raise", "Legs"),
    ("Hip Thrust", "Legs"),
    ("Barbell Curl", "Arms"),
    ("Tricep Pushdown", "Arms"),
    ("Hammer Curl", "Arms"),
    ("Skull Crushers", "Arms"),
    ("Preacher Curl", "Arms"),
    ("Overhead Tricep Extension", "Arms"),
    ("Plank", "Core"),
    ("Cable Crunch", "Core"),
    ("Hanging Leg Raise", "Core"),
    ("Ab Wheel Rollout", "Core"),
]


def seed_exercises(db: Session):
    existing = db.query(Exercise).count()
    if existing > 0:
        return

    for name, muscle_group in SEED_EXERCISES:
        db.add(Exercise(name=name, muscle_group=muscle_group))
    db.commit()
