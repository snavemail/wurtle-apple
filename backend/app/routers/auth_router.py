from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from google.oauth2 import id_token
from google.auth.transport import requests as google_requests

from app.database import get_db
from app.config import settings
from app.models.user import User
from app.schemas.auth import (
    GoogleLoginRequest,
    AppleLoginRequest,
    AuthResponse,
    UserResponse,
    TokenResponse,
)
from app.auth import create_access_token, create_refresh_token

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/google", response_model=AuthResponse)
def google_login(body: GoogleLoginRequest, db: Session = Depends(get_db)):
    try:
        idinfo = id_token.verify_oauth2_token(
            body.id_token,
            google_requests.Request(),
            settings.google_client_id,
        )
    except ValueError:
        raise HTTPException(status_code=401, detail="Invalid Google ID token")

    provider_id = idinfo["sub"]
    email = idinfo.get("email", "")
    name = idinfo.get("name", "")
    picture = idinfo.get("picture", None)

    user = db.query(User).filter(User.provider_id == provider_id).first()
    if not user:
        user = User(
            email=email,
            name=name,
            avatar_url=picture,
            provider="google",
            provider_id=provider_id,
        )
        db.add(user)
        db.commit()
        db.refresh(user)
    else:
        user.name = name
        user.avatar_url = picture
        db.commit()
        db.refresh(user)

    access_token = create_access_token(user.id)
    refresh_token = create_refresh_token(user.id)

    return AuthResponse(
        user=UserResponse(
            id=user.id,
            email=user.email,
            name=user.name,
            avatar_url=user.avatar_url,
            provider=user.provider,
            created_at=str(user.created_at),
        ),
        tokens=TokenResponse(
            access_token=access_token,
            refresh_token=refresh_token,
        ),
    )


@router.post("/apple", response_model=AuthResponse)
def apple_login(body: AppleLoginRequest, db: Session = Depends(get_db)):
    # Apple Sign In verification will be implemented later
    # For now, return a placeholder error
    raise HTTPException(status_code=501, detail="Apple Sign In not yet implemented")
