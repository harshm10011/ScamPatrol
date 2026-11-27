import pytest
import pytest_asyncio
from httpx import AsyncClient, ASGITransport
from app.main import app
from app.database import init_db, AsyncSessionLocal
from app.services.seed_data import seed_database

@pytest_asyncio.fixture(autouse=True)
async def setup_db():
    await init_db()
    async with AsyncSessionLocal() as session:
        await seed_database(session)

@pytest.mark.asyncio
async def test_health_check():
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        res = await ac.get("/api/v1/health")
        assert res.status_code == 200
        data = res.json()
        assert data["status"] == "healthy"

@pytest.mark.asyncio
async def test_full_game_loop():
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        # 1. Create Participant
        p_res = await ac.post("/api/v1/auth/participant", json={"consent_given": True})
        assert p_res.status_code == 200
        participant_id = p_res.json()["id"]
        assert participant_id.startswith("AGENT-")

        # 2. Start Session
        s_res = await ac.post("/api/v1/game/session", json={"participant_id": participant_id})
        assert s_res.status_code == 200
        session_id = s_res.json()["id"]

        # 3. Check Districts
        d_res = await ac.get("/api/v1/districts")
        assert d_res.status_code == 200
        districts = d_res.json()
        assert len(districts) == 5

        # 4. Check Scenarios
        scen_res = await ac.get("/api/v1/scenarios")
        assert scen_res.status_code == 200
        scenarios = scen_res.json()
        assert len(scenarios) >= 4

        # Pick first scenario and choice
        first_variant = scenarios[0]["variants"][0]
        correct_choice = next(c for c in first_variant["choices"] if c["is_correct"])

        # 5. Submit Decision
        dec_res = await ac.post("/api/v1/game/decision", json={
            "session_id": session_id,
            "variant_id": first_variant["id"],
            "choice_id": correct_choice["id"],
            "response_time_ms": 3500
        })
        assert dec_res.status_code == 200
        dec_data = dec_res.json()
        assert dec_data["is_correct"] is True
        assert dec_data["new_total_score"] > 0
        assert dec_data["current_streak"] == 1

        # 6. Adaptive Recommendation
        adapt_res = await ac.post("/api/v1/adaptive/next", json={"participant_id": participant_id})
        assert adapt_res.status_code == 200
        adapt_data = adapt_res.json()
        assert "recommended_scenario_id" in adapt_data
        assert "variant" in adapt_data

        # 7. Assessments
        q_res = await ac.get("/api/v1/assessments/questions")
        assert q_res.status_code == 200
        questions = q_res.json()
        assert len(questions) == 5

        assess_res = await ac.post("/api/v1/assessments/submit", json={
            "participant_id": participant_id,
            "test_type": "PRE",
            "answers": [
                {"question_id": q["id"], "selected_index": q["correct_index"]} for q in questions
            ]
        })
        assert assess_res.status_code == 200
        assess_data = assess_res.json()
        assert assess_data["percentage"] == 100.0

        # 8. Admin Analytics
        admin_res = await ac.get("/api/v1/admin/analytics")
        assert admin_res.status_code == 200
        admin_data = admin_res.json()
        assert admin_data["kpis"]["total_participants"] >= 1
