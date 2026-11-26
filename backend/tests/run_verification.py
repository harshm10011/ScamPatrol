import asyncio
from httpx import AsyncClient, ASGITransport
from app.main import app
from app.database import init_db, AsyncSessionLocal
from app.services.seed_data import seed_database

async def run_tests():
    print("Initializing database...")
    await init_db()
    async with AsyncSessionLocal() as session:
        await seed_database(session)
    print("Database initialized and seeded.")

    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as client:
        # 1. Health
        res = await client.get("/api/v1/health")
        assert res.status_code == 200, f"Health check failed: {res.text}"
        print("✓ Health Check Passed:", res.json())

        # 2. Participant Create
        p_res = await client.post("/api/v1/auth/participant", json={"consent_given": True})
        assert p_res.status_code == 200
        participant_id = p_res.json()["id"]
        print("✓ Participant Created:", participant_id)

        # 3. Game Session
        s_res = await client.post("/api/v1/game/session", json={"participant_id": participant_id})
        assert s_res.status_code == 200
        session_id = s_res.json()["id"]
        print("✓ Session Started:", session_id)

        # 4. Districts
        d_res = await client.get("/api/v1/districts")
        assert d_res.status_code == 200
        districts = d_res.json()
        assert len(districts) == 5
        print(f"✓ Districts Verified ({len(districts)} districts):", [d["name"] for d in districts])

        # 5. Scenarios
        scen_res = await client.get("/api/v1/scenarios")
        assert scen_res.status_code == 200
        scenarios = scen_res.json()
        assert len(scenarios) == 4
        print(f"✓ Scenarios Verified ({len(scenarios)} scenarios):", [s["title"] for s in scenarios])

        # 6. Decision Submit
        var = scenarios[0]["variants"][0]
        correct_choice = next(c for c in var["choices"] if c["is_correct"])
        dec_res = await client.post("/api/v1/game/decision", json={
            "session_id": session_id,
            "variant_id": var["id"],
            "choice_id": correct_choice["id"],
            "response_time_ms": 2400
        })
        assert dec_res.status_code == 200
        dec_data = dec_res.json()
        assert dec_data["is_correct"] is True
        print("✓ Decision Evaluated: +", dec_data["score_delta"], "pts, Streak:", dec_data["current_streak"])

        # 7. Adaptive Recommendation
        adapt_res = await client.post("/api/v1/adaptive/next", json={"participant_id": participant_id})
        assert adapt_res.status_code == 200
        adapt_data = adapt_res.json()
        print("✓ Adaptive Engine Recommendation:", adapt_data["category"], "| Reason:", adapt_data["reason"])

        # 8. Pre-test Assessment
        q_res = await client.get("/api/v1/assessments/questions")
        questions = q_res.json()
        assert len(questions) == 5

        assess_res = await client.post("/api/v1/assessments/submit", json={
            "participant_id": participant_id,
            "test_type": "PRE",
            "answers": [
                {"question_id": q["id"], "selected_index": q["correct_index"]} for q in questions
            ]
        })
        assert assess_res.status_code == 200
        print("✓ Pre-Test Assessment Passed:", assess_res.json()["percentage"], "%")

        # 9. Admin Analytics
        admin_res = await client.get("/api/v1/admin/analytics")
        assert admin_res.status_code == 200
        admin_data = admin_res.json()
        print("✓ Admin Analytics KPIs:", admin_data["kpis"])

        # 10. CSV Export
        csv_res = await client.get("/api/v1/admin/export-csv")
        assert csv_res.status_code == 200
        assert "Participant_ID" in csv_res.text
        print("✓ Admin CSV Export Verified:", len(csv_res.text), "bytes")

    print("\n================ ALL 10 BACKEND VERIFICATION CHECKS PASSED ================\n")

if __name__ == "__main__":
    asyncio.run(run_tests())
