import uuid
from sqlalchemy import Column, String

from app.database import Base


class Exercise(Base):
    __tablename__ = "exercises"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String, nullable=False, unique=True)
    muscle_group = Column(String, nullable=False)
