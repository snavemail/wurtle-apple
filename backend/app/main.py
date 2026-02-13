from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import engine, SessionLocal, Base
from app.routers import auth_router, user_router, exercise_router, workout_router
from app.seed import seed_exercises

# Import all models so Base.metadata knows about them
from app.models import user, exercise, workout  # noqa: F401

app = FastAPI(
    title="Wurtle API",
    description="Workout tracking API for the Wurtle app",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router.router)
app.include_router(user_router.router)
app.include_router(exercise_router.router)
app.include_router(workout_router.router)


@app.on_event("startup")
def on_startup():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_exercises(db)
    finally:
        db.close()


@app.get("/")
def root():
    return {"status": "ok", "app": "wurtle"}
