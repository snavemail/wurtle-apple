from pydantic import BaseModel


class SetSchema(BaseModel):
    weight: float
    reps: int


class WorkoutExerciseSchema(BaseModel):
    exercise_id: str
    exercise_name: str
    sets: list[SetSchema]


class WorkoutCreateRequest(BaseModel):
    name: str = "Workout"
    exercises: list[WorkoutExerciseSchema]


class WorkoutResponse(BaseModel):
    id: str
    user_id: str
    name: str
    exercises: list[WorkoutExerciseSchema]
    created_at: str

    class Config:
        from_attributes = True


class ExerciseResponse(BaseModel):
    id: str
    name: str
    muscle_group: str

    class Config:
        from_attributes = True
