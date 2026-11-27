import uuid
from datetime import datetime, timezone
from sqlalchemy import String, Integer, Float, Boolean, DateTime, ForeignKey, Text, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base

def utc_now():
    return datetime.now(timezone.utc)

class Participant(Base):
    __tablename__ = "participants"

    id: Mapped[str] = mapped_column(String(64), primary_key=True, default=lambda: f"AGENT-{uuid.uuid4().hex[:6].upper()}")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now)
    consent_given: Mapped[bool] = mapped_column(Boolean, default=False)
    consent_timestamp: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    name: Mapped[str | None] = mapped_column(String(128), nullable=True)
    email: Mapped[str | None] = mapped_column(String(128), nullable=True, unique=True)
    password_hash: Mapped[str | None] = mapped_column(String(256), nullable=True)
    avatar: Mapped[str | None] = mapped_column(String(64), nullable=True, default="DETECTIVE")

    sessions: Mapped[list["GameSession"]] = relationship("GameSession", back_populates="participant", cascade="all, delete-orphan")
    mastery_records: Mapped[list["CategoryMastery"]] = relationship("CategoryMastery", back_populates="participant", cascade="all, delete-orphan")
    assessments: Mapped[list["Assessment"]] = relationship("Assessment", back_populates="participant", cascade="all, delete-orphan")
    badges: Mapped[list["Badge"]] = relationship("Badge", back_populates="participant", cascade="all, delete-orphan")

class GameSession(Base):
    __tablename__ = "game_sessions"

    id: Mapped[str] = mapped_column(String(64), primary_key=True, default=lambda: f"SESS-{uuid.uuid4().hex[:8].upper()}")
    participant_id: Mapped[str] = mapped_column(String(64), ForeignKey("participants.id"))
    started_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now)
    ended_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    total_score: Mapped[int] = mapped_column(Integer, default=0)
    current_streak: Mapped[int] = mapped_column(Integer, default=0)
    best_streak: Mapped[int] = mapped_column(Integer, default=0)
    scenarios_completed: Mapped[int] = mapped_column(Integer, default=0)

    participant: Mapped["Participant"] = relationship("Participant", back_populates="sessions")
    responses: Mapped[list["PlayerResponse"]] = relationship("PlayerResponse", back_populates="session", cascade="all, delete-orphan")

class District(Base):
    __tablename__ = "districts"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    name: Mapped[str] = mapped_column(String(128))
    description: Mapped[str] = mapped_column(Text)
    threat_category: Mapped[str] = mapped_column(String(64))
    icon_name: Mapped[str] = mapped_column(String(64))
    primary_color: Mapped[str] = mapped_column(String(32))
    buildings: Mapped[dict] = mapped_column(JSON, default=list)

class Scenario(Base):
    __tablename__ = "scenarios"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    district_id: Mapped[str] = mapped_column(String(64), ForeignKey("districts.id"))
    category: Mapped[str] = mapped_column(String(64))
    title: Mapped[str] = mapped_column(String(256))
    description: Mapped[str] = mapped_column(Text)
    base_difficulty: Mapped[str] = mapped_column(String(32), default="ROOKIE")

    variants: Mapped[list["ScenarioVariant"]] = relationship("ScenarioVariant", back_populates="scenario", cascade="all, delete-orphan")

class ScenarioVariant(Base):
    __tablename__ = "scenario_variants"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    scenario_id: Mapped[str] = mapped_column(String(64), ForeignKey("scenarios.id"))
    difficulty_level: Mapped[int] = mapped_column(Integer, default=1)
    prompt_type: Mapped[str] = mapped_column(String(32))
    caller_or_sender: Mapped[str] = mapped_column(String(128))
    situation_text: Mapped[str] = mapped_column(Text)
    dialogue_transcript: Mapped[list] = mapped_column(JSON, default=list)
    red_flags: Mapped[list] = mapped_column(JSON, default=list)
    takeaway_tip: Mapped[str] = mapped_column(Text)

    scenario: Mapped["Scenario"] = relationship("Scenario", back_populates="variants")
    choices: Mapped[list["ScenarioChoice"]] = relationship("ScenarioChoice", back_populates="variant", cascade="all, delete-orphan")

class ScenarioChoice(Base):
    __tablename__ = "scenario_choices"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    variant_id: Mapped[str] = mapped_column(String(64), ForeignKey("scenario_variants.id"))
    choice_text: Mapped[str] = mapped_column(Text)
    is_correct: Mapped[bool] = mapped_column(Boolean, default=False)
    score_delta: Mapped[int] = mapped_column(Integer, default=0)
    feedback_explanation: Mapped[str] = mapped_column(Text)

    variant: Mapped["ScenarioVariant"] = relationship("ScenarioVariant", back_populates="choices")

class PlayerResponse(Base):
    __tablename__ = "player_responses"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    session_id: Mapped[str] = mapped_column(String(64), ForeignKey("game_sessions.id"))
    variant_id: Mapped[str] = mapped_column(String(64), ForeignKey("scenario_variants.id"))
    choice_id: Mapped[str] = mapped_column(String(64))
    is_correct: Mapped[bool] = mapped_column(Boolean)
    category: Mapped[str] = mapped_column(String(64))
    difficulty_level: Mapped[int] = mapped_column(Integer, default=1)
    score_delta: Mapped[int] = mapped_column(Integer, default=0)
    response_time_ms: Mapped[int] = mapped_column(Integer, default=0)
    timestamp: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now)

    session: Mapped["GameSession"] = relationship("GameSession", back_populates="responses")

class CategoryMastery(Base):
    __tablename__ = "category_mastery"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    participant_id: Mapped[str] = mapped_column(String(64), ForeignKey("participants.id"))
    category: Mapped[str] = mapped_column(String(64))
    total_attempts: Mapped[int] = mapped_column(Integer, default=0)
    correct_count: Mapped[int] = mapped_column(Integer, default=0)
    mastery_percentage: Mapped[float] = mapped_column(Float, default=0.0)
    current_difficulty: Mapped[int] = mapped_column(Integer, default=1)
    consecutive_correct: Mapped[int] = mapped_column(Integer, default=0)
    consecutive_wrong: Mapped[int] = mapped_column(Integer, default=0)
    last_updated: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now)

    participant: Mapped["Participant"] = relationship("Participant", back_populates="mastery_records")

class Assessment(Base):
    __tablename__ = "assessments"

    id: Mapped[str] = mapped_column(String(64), primary_key=True, default=lambda: f"ASSESS-{uuid.uuid4().hex[:8].upper()}")
    participant_id: Mapped[str] = mapped_column(String(64), ForeignKey("participants.id"))
    test_type: Mapped[str] = mapped_column(String(16))
    score: Mapped[int] = mapped_column(Integer, default=0)
    max_score: Mapped[int] = mapped_column(Integer, default=5)
    percentage: Mapped[float] = mapped_column(Float, default=0.0)
    completed_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now)
    breakdown: Mapped[dict] = mapped_column(JSON, default=dict)

    participant: Mapped["Participant"] = relationship("Participant", back_populates="assessments")

class Badge(Base):
    __tablename__ = "badges"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    participant_id: Mapped[str] = mapped_column(String(64), ForeignKey("participants.id"))
    badge_key: Mapped[str] = mapped_column(String(64))
    title: Mapped[str] = mapped_column(String(128))
    description: Mapped[str] = mapped_column(Text)
    icon: Mapped[str] = mapped_column(String(32))
    awarded_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now)

    participant: Mapped["Participant"] = relationship("Participant", back_populates="badges")
