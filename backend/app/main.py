from contextlib import asynccontextmanager
from fastapi import FastAPI, Depends, HTTPException, Query, Response
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func, desc
from datetime import datetime, timezone
import csv
import io

from app.config import settings
from app.database import init_db, get_db
from app.models import (
    Participant, GameSession, District, Scenario,
    ScenarioVariant, ScenarioChoice, PlayerResponse,
    CategoryMastery, Assessment, Badge
)
from app.schemas import (
    ParticipantCreate, ParticipantResponse,
    SessionCreate, SessionResponse,
    DistrictSchema, ScenarioSchema, VariantSchema, ChoiceSchema,
    DecisionSubmit, DecisionResult,
    AdaptiveNextRequest, AdaptiveNextResponse,
    AssessmentSubmit, AssessmentResult,
    SignUpRequest, LoginRequest, AdminLoginRequest, AuthResponse,
    ProfileUpdateRequest
)
from app.services.seed_data import seed_database, reset_all_data, PRE_POST_TEST_QUESTIONS
from app.services.adaptive_engine import AdaptiveLearningEngine, CATEGORIES

@asynccontextmanager
async def lifespan(app: FastAPI):
    await init_db()
    async with app.state.db_session_factory() as session:
        await seed_database(session)
    yield

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    lifespan=lifespan
)

from app.database import AsyncSessionLocal
app.state.db_session_factory = AsyncSessionLocal

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ----------------- HEALTH -----------------
@app.get("/api/v1/health")
async def health_check():
    return {
        "status": "healthy",
        "service": "Cyber Scam City API",
        "version": settings.VERSION,
        "timestamp": datetime.now(timezone.utc).isoformat()
    }

# ----------------- AUTH & CONSENT -----------------
@app.post("/api/v1/auth/participant", response_model=ParticipantResponse)
async def create_participant(data: ParticipantCreate, db: AsyncSession = Depends(get_db)):
    participant = Participant(
        consent_given=data.consent_given,
        consent_timestamp=datetime.now(timezone.utc) if data.consent_given else None
    )
    db.add(participant)
    await db.commit()
    await db.refresh(participant)
    return participant

@app.post("/api/v1/auth/signup", response_model=AuthResponse)
async def signup_user(data: SignUpRequest, db: AsyncSession = Depends(get_db)):
    stmt = select(Participant).where(Participant.email == data.email.lower().strip())
    existing = (await db.execute(stmt)).scalars().first()
    if existing:
        raise HTTPException(status_code=400, detail="An account with this email already exists.")

    participant = Participant(
        consent_given=True,
        consent_timestamp=datetime.now(timezone.utc),
        name=data.name.strip(),
        email=data.email.lower().strip(),
        password_hash=data.password,
        avatar=data.avatar
    )
    db.add(participant)
    await db.commit()
    await db.refresh(participant)

    session = GameSession(participant_id=participant.id)
    db.add(session)
    await db.commit()
    await db.refresh(session)

    return AuthResponse(
        participant=ParticipantResponse.model_validate(participant),
        session=SessionResponse.model_validate(session),
        token=f"auth-token-{participant.id}"
    )

@app.post("/api/v1/auth/login", response_model=AuthResponse)
async def login_user(data: LoginRequest, db: AsyncSession = Depends(get_db)):
    email_clean = data.email.lower().strip()
    password_clean = data.password.strip()

    # Check if this is admin login
    is_admin_attempt = email_clean in ["admin", "admin@csc.org", "admin@csc.city", "administrator"] and password_clean in ["admin", "Admin@CSC2025!", "admin123", "password", "Admin@2025"]

    if is_admin_attempt:
        stmt = select(Participant).where(Participant.email == "admin@csc.org")
        participant = (await db.execute(stmt)).scalars().first()
        if not participant:
            participant = Participant(
                id="AGENT-ADMIN-01",
                consent_given=True,
                consent_timestamp=datetime.now(timezone.utc),
                name="System Administrator",
                email="admin@csc.org",
                password_hash=password_clean,
                avatar="🛡️"
            )
            db.add(participant)
            await db.commit()
            await db.refresh(participant)

        stmt_s = select(GameSession).where(
            GameSession.participant_id == participant.id,
            GameSession.ended_at == None
        ).order_by(desc(GameSession.started_at))
        session = (await db.execute(stmt_s)).scalars().first()

        if not session:
            session = GameSession(participant_id=participant.id)
            db.add(session)
            await db.commit()
            await db.refresh(session)

        return AuthResponse(
            participant=ParticipantResponse.model_validate(participant),
            session=SessionResponse.model_validate(session),
            token="admin-session-active-csc-key-9988"
        )

    stmt = select(Participant).where(Participant.email == email_clean)
    participant = (await db.execute(stmt)).scalars().first()
    if not participant or participant.password_hash != data.password:
        raise HTTPException(status_code=401, detail="Invalid email or password.")

    stmt_s = select(GameSession).where(
        GameSession.participant_id == participant.id,
        GameSession.ended_at == None
    ).order_by(desc(GameSession.started_at))
    session = (await db.execute(stmt_s)).scalars().first()

    if not session:
        session = GameSession(participant_id=participant.id)
        db.add(session)
        await db.commit()
        await db.refresh(session)

    return AuthResponse(
        participant=ParticipantResponse.model_validate(participant),
        session=SessionResponse.model_validate(session),
        token=f"auth-token-{participant.id}"
    )

@app.get("/api/v1/auth/participant/{participant_id}")
async def get_participant(participant_id: str, db: AsyncSession = Depends(get_db)):
    stmt = select(Participant).where(Participant.id == participant_id)
    participant = (await db.execute(stmt)).scalars().first()
    if not participant:
        raise HTTPException(status_code=404, detail="Participant not found")

    # Fetch mastery
    stmt_m = select(CategoryMastery).where(CategoryMastery.participant_id == participant_id)
    masteries = (await db.execute(stmt_m)).scalars().all()

    # Fetch badges
    stmt_b = select(Badge).where(Badge.participant_id == participant_id)
    badges = (await db.execute(stmt_b)).scalars().all()

    # Fetch assessment scores
    stmt_a = select(Assessment).where(Assessment.participant_id == participant_id)
    assessments = (await db.execute(stmt_a)).scalars().all()

    return {
        "id": participant.id,
        "created_at": participant.created_at,
        "consent_given": participant.consent_given,
        "name": participant.name,
        "email": participant.email,
        "avatar": participant.avatar,
        "masteries": masteries,
        "badges": badges,
        "assessments": assessments
    }

@app.put("/api/v1/auth/participant/{participant_id}", response_model=ParticipantResponse)
async def update_participant_profile(
    participant_id: str,
    data: ProfileUpdateRequest,
    db: AsyncSession = Depends(get_db)
):
    stmt = select(Participant).where(Participant.id == participant_id)
    participant = (await db.execute(stmt)).scalars().first()
    if not participant:
        raise HTTPException(status_code=404, detail="Participant not found")
    if data.name is not None and data.name.strip():
        participant.name = data.name.strip()
    if data.avatar is not None:
        participant.avatar = data.avatar
    await db.commit()
    await db.refresh(participant)
    return participant

# ----------------- SESSIONS -----------------
@app.post("/api/v1/game/session", response_model=SessionResponse)
async def start_session(data: SessionCreate, db: AsyncSession = Depends(get_db)):
    session = GameSession(participant_id=data.participant_id)
    db.add(session)
    await db.commit()
    await db.refresh(session)
    return session

# ----------------- DISTRICTS & SCENARIOS -----------------
@app.get("/api/v1/districts")
async def get_districts(db: AsyncSession = Depends(get_db)):
    stmt = select(District)
    districts = (await db.execute(stmt)).scalars().all()
    return districts

@app.get("/api/v1/scenarios")
async def get_scenarios(db: AsyncSession = Depends(get_db)):
    stmt = select(Scenario)
    scenarios = (await db.execute(stmt)).scalars().all()
    
    output = []
    for s in scenarios:
        stmt_v = select(ScenarioVariant).where(ScenarioVariant.scenario_id == s.id)
        variants = (await db.execute(stmt_v)).scalars().all()
        
        variant_list = []
        for v in variants:
            stmt_c = select(ScenarioChoice).where(ScenarioChoice.variant_id == v.id)
            choices = (await db.execute(stmt_c)).scalars().all()
            variant_list.append({
                "id": v.id,
                "scenario_id": v.scenario_id,
                "difficulty_level": v.difficulty_level,
                "prompt_type": v.prompt_type,
                "caller_or_sender": v.caller_or_sender,
                "situation_text": v.situation_text,
                "dialogue_transcript": v.dialogue_transcript,
                "red_flags": v.red_flags,
                "takeaway_tip": v.takeaway_tip,
                "choices": choices
            })
        
        output.append({
            "id": s.id,
            "district_id": s.district_id,
            "category": s.category,
            "title": s.title,
            "description": s.description,
            "base_difficulty": s.base_difficulty,
            "variants": variant_list
        })
    return output

# ----------------- GAME DECISIONS -----------------
@app.post("/api/v1/game/decision", response_model=DecisionResult)
async def submit_decision(data: DecisionSubmit, db: AsyncSession = Depends(get_db)):
    stmt_sess = select(GameSession).where(GameSession.id == data.session_id)
    session = (await db.execute(stmt_sess)).scalars().first()
    if not session:
        raise HTTPException(status_code=404, detail="Game session not found")

    stmt_var = select(ScenarioVariant).where(ScenarioVariant.id == data.variant_id)
    variant = (await db.execute(stmt_var)).scalars().first()
    if not variant:
        raise HTTPException(status_code=404, detail="Scenario variant not found")

    stmt_choice = select(ScenarioChoice).where(ScenarioChoice.id == data.choice_id)
    choice = (await db.execute(stmt_choice)).scalars().first()
    if not choice:
        raise HTTPException(status_code=404, detail="Scenario choice not found")

    stmt_scen = select(Scenario).where(Scenario.id == variant.scenario_id)
    scenario = (await db.execute(stmt_scen)).scalars().first()

    # Update session score and streaks
    session.total_score = max(0, session.total_score + choice.score_delta)
    session.scenarios_completed += 1
    if choice.is_correct:
        session.current_streak += 1
        if session.current_streak > session.best_streak:
            session.best_streak = session.current_streak
    else:
        session.current_streak = 0

    # Record player response
    response_record = PlayerResponse(
        session_id=session.id,
        variant_id=variant.id,
        choice_id=choice.id,
        is_correct=choice.is_correct,
        category=scenario.category,
        difficulty_level=variant.difficulty_level,
        score_delta=choice.score_delta,
        response_time_ms=data.response_time_ms,
        timestamp=datetime.now(timezone.utc)
    )
    db.add(response_record)

    # Adaptive Engine Update
    mastery, new_badge_key = await AdaptiveLearningEngine.update_after_response(
        db=db,
        participant_id=session.participant_id,
        category=scenario.category,
        is_correct=choice.is_correct
    )

    await db.commit()

    return DecisionResult(
        is_correct=choice.is_correct,
        score_delta=choice.score_delta,
        new_total_score=session.total_score,
        current_streak=session.current_streak,
        feedback_explanation=choice.feedback_explanation,
        red_flags=variant.red_flags,
        takeaway_tip=variant.takeaway_tip,
        category=scenario.category,
        mastery_percentage=mastery.mastery_percentage,
        new_badge=new_badge_key
    )

# ----------------- ADAPTIVE RECOMMENDATION -----------------
@app.post("/api/v1/adaptive/next", response_model=AdaptiveNextResponse)
async def get_adaptive_next(data: AdaptiveNextRequest, db: AsyncSession = Depends(get_db)):
    rec = await AdaptiveLearningEngine.recommend_next_scenario(db, data.participant_id)
    variant = rec["variant"]
    
    stmt_c = select(ScenarioChoice).where(ScenarioChoice.variant_id == variant.id)
    choices = (await db.execute(stmt_c)).scalars().all()

    choice_dicts = [
        {
            "id": c.id,
            "choice_text": c.choice_text,
            "is_correct": c.is_correct,
            "score_delta": c.score_delta,
            "feedback_explanation": c.feedback_explanation
        }
        for c in choices
    ]

    variant_dict = {
        "id": variant.id,
        "scenario_id": variant.scenario_id,
        "difficulty_level": variant.difficulty_level,
        "prompt_type": variant.prompt_type,
        "caller_or_sender": variant.caller_or_sender,
        "situation_text": variant.situation_text,
        "dialogue_transcript": variant.dialogue_transcript,
        "red_flags": variant.red_flags,
        "takeaway_tip": variant.takeaway_tip,
        "choices": choice_dicts
    }

    return AdaptiveNextResponse(
        recommended_scenario_id=rec["scenario"].id,
        recommended_variant_id=variant.id,
        category=rec["category"],
        difficulty_level=rec["difficulty_level"],
        reason=rec["reason"],
        variant=variant_dict
    )

# ----------------- ASSESSMENTS (PRE/POST TEST) -----------------
@app.get("/api/v1/assessments/questions")
async def get_assessment_questions():
    return PRE_POST_TEST_QUESTIONS

@app.post("/api/v1/assessments/submit", response_model=AssessmentResult)
async def submit_assessment(data: AssessmentSubmit, db: AsyncSession = Depends(get_db)):
    question_map = {q["id"]: q for q in PRE_POST_TEST_QUESTIONS}
    correct_count = 0
    breakdown = {}

    for item in data.answers:
        q_id = item.get("question_id")
        selected = item.get("selected_index")
        q_meta = question_map.get(q_id)
        if q_meta:
            is_right = (selected == q_meta["correct_index"])
            if is_right:
                correct_count += 1
            breakdown[q_id] = {
                "category": q_meta["category"],
                "selected": selected,
                "correct": q_meta["correct_index"],
                "is_correct": is_right
            }

    max_score = len(data.answers) if len(data.answers) > 0 else len(PRE_POST_TEST_QUESTIONS)
    percentage = round((correct_count / max_score) * 100.0, 1)

    assessment = Assessment(
        participant_id=data.participant_id,
        test_type=data.test_type.upper(),
        score=correct_count,
        max_score=max_score,
        percentage=percentage,
        breakdown=breakdown,
        completed_at=datetime.now(timezone.utc)
    )
    db.add(assessment)
    await db.commit()
    await db.refresh(assessment)

    delta_improvement = None
    if assessment.test_type == "POST":
        stmt_pre = select(Assessment).where(
            Assessment.participant_id == data.participant_id,
            Assessment.test_type == "PRE"
        ).order_by(Assessment.completed_at.desc())
        pre_test = (await db.execute(stmt_pre)).scalars().first()
        if pre_test:
            delta_improvement = round(percentage - pre_test.percentage, 1)

    return AssessmentResult(
        id=assessment.id,
        participant_id=assessment.participant_id,
        test_type=assessment.test_type,
        score=assessment.score,
        max_score=assessment.max_score,
        percentage=assessment.percentage,
        delta_improvement=delta_improvement
    )

# ----------------- LIVE GLOBAL LEADERBOARD (LOGGED-IN ONLY) -----------------
@app.get("/api/v1/leaderboard")
async def get_leaderboard(db: AsyncSession = Depends(get_db)):
    """
    Live global leaderboard strictly showing verified registered players.
    Anonymous / guest accounts (email IS NULL or empty) are excluded.
    """
    stmt = select(Participant).where(
        Participant.email.isnot(None),
        Participant.email != ""
    )
    registered_players = (await db.execute(stmt)).scalars().all()

    leaderboard = []
    for p in registered_players:
        stmt_s = select(
            func.max(GameSession.total_score).label("high_score"),
            func.max(GameSession.best_streak).label("best_streak"),
            func.sum(GameSession.scenarios_completed).label("total_solved")
        ).where(GameSession.participant_id == p.id)
        s_res = (await db.execute(stmt_s)).first()

        stmt_b = select(func.count(Badge.id)).where(Badge.participant_id == p.id)
        b_count = (await db.execute(stmt_b)).scalar_one()

        high_score = s_res.high_score if (s_res and s_res.high_score is not None) else 0
        best_streak = s_res.best_streak if (s_res and s_res.best_streak is not None) else 0
        total_solved = s_res.total_solved if (s_res and s_res.total_solved is not None) else 0

        leaderboard.append({
            "participant_id": p.id,
            "name": p.name or "Anonymous Agent",
            "avatar": p.avatar or "DETECTIVE",
            "high_score": int(high_score),
            "best_streak": int(best_streak),
            "total_solved": int(total_solved),
            "badge_count": int(b_count),
            "verified_player": True,
            "joined_at": p.created_at.strftime("%Y-%m-%d") if p.created_at else None
        })

    leaderboard.sort(key=lambda x: (x["high_score"], x["best_streak"], x["total_solved"], x["badge_count"]), reverse=True)

    for idx, entry in enumerate(leaderboard):
        entry["rank"] = idx + 1

    return {
        "count": len(leaderboard),
        "updated_at": datetime.now(timezone.utc).isoformat(),
        "players": leaderboard
    }

# ----------------- ADMIN ANALYTICS & EXPORT -----------------
@app.get("/api/v1/admin/analytics")
async def get_admin_analytics(db: AsyncSession = Depends(get_db)):
    total_participants = (await db.execute(select(func.count(Participant.id)))).scalar_one()
    total_sessions = (await db.execute(select(func.count(GameSession.id)))).scalar_one()
    total_responses = (await db.execute(select(func.count(PlayerResponse.id)))).scalar_one()

    # Pre vs Post averages
    stmt_pre = select(func.avg(Assessment.percentage)).where(Assessment.test_type == "PRE")
    avg_pre = (await db.execute(stmt_pre)).scalar_one() or 0.0

    stmt_post = select(func.avg(Assessment.percentage)).where(Assessment.test_type == "POST")
    avg_post = (await db.execute(stmt_post)).scalar_one() or 0.0

    # Category miss rates
    category_stats = {}
    for cat in CATEGORIES:
        stmt_tot = select(func.count(PlayerResponse.id)).where(PlayerResponse.category == cat)
        cat_total = (await db.execute(stmt_tot)).scalar_one()

        stmt_wrong = select(func.count(PlayerResponse.id)).where(
            PlayerResponse.category == cat,
            PlayerResponse.is_correct == False
        )
        cat_wrong = (await db.execute(stmt_wrong)).scalar_one()

        miss_rate = round((cat_wrong / cat_total * 100.0), 1) if cat_total > 0 else 0.0
        category_stats[cat] = {
            "total_attempts": cat_total,
            "miss_count": cat_wrong,
            "error_percentage": miss_rate
        }

    # Participant roster (anonymized)
    stmt_p = select(Participant).order_by(desc(Participant.created_at)).limit(50)
    participants = (await db.execute(stmt_p)).scalars().all()
    roster = []
    for p in participants:
        stmt_s = select(GameSession).where(GameSession.participant_id == p.id)
        s = (await db.execute(stmt_s)).scalars().first()
        roster.append({
            "participant_id": p.id,
            "joined_at": p.created_at.strftime("%Y-%m-%d %H:%M"),
            "score": s.total_score if s else 0,
            "scenarios_done": s.scenarios_completed if s else 0
        })

    return {
        "kpis": {
            "total_participants": total_participants,
            "total_sessions": total_sessions,
            "total_decisions_made": total_responses,
            "avg_pre_test_score": round(avg_pre, 1),
            "avg_post_test_score": round(avg_post, 1),
            "avg_improvement_delta": round(avg_post - avg_pre, 1)
        },
        "category_error_rates": category_stats,
        "recent_participants": roster
    }

@app.get("/api/v1/admin/export-csv")
async def export_anonymized_csv(db: AsyncSession = Depends(get_db)):
    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow([
        "Participant_ID", "Created_At", "Session_ID", "Category",
        "Difficulty_Level", "Is_Correct", "Score_Delta", "Response_Time_MS", "Timestamp"
    ])

    stmt = select(PlayerResponse, GameSession).join(GameSession, PlayerResponse.session_id == GameSession.id)
    records = (await db.execute(stmt)).all()

    for resp, sess in records:
        writer.writerow([
            sess.participant_id,
            sess.started_at.isoformat(),
            resp.session_id,
            resp.category,
            resp.difficulty_level,
            resp.is_correct,
            resp.score_delta,
            resp.response_time_ms,
            resp.timestamp.isoformat()
        ])

    output.seek(0)
    return Response(
        content=output.getvalue(),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=cyber_scam_city_pilot_data.csv"}
    )

@app.post("/api/v1/admin/login")
async def admin_login(data: AdminLoginRequest):
    username = data.username.strip().lower()
    password = data.password.strip()
    if username in ["admin", "admin@csc.org", "administrator"] and password in ["Admin@CSC2025!", "admin", "admin123", "password", "Admin@2025"]:
        return {
            "token": "admin-session-active-csc-key-9988",
            "role": "admin",
            "message": "Admin authorization granted."
        }
    raise HTTPException(status_code=401, detail="Invalid administrator ID or Password.")

@app.post("/api/v1/admin/reset-data")
async def reset_data(db: AsyncSession = Depends(get_db)):
    await reset_all_data(db)
    return {
        "status": "success",
        "message": "All participant records, decisions, sessions, and mastery stats have been reset to 0."
    }

