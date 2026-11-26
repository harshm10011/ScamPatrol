from datetime import datetime, timezone
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models import CategoryMastery, Scenario, ScenarioVariant, Badge, Participant

CATEGORIES = ["BANKING_KYC", "LOTTERY_PRIZE", "JOB_OFFER", "QR_PAYMENT"]

BADGE_DEFINITIONS = {
    "SCAM_SPOTTER": {
        "title": "Scam Spotter",
        "description": "Completed your first 3 cyber scam simulations successfully.",
        "icon": "ShieldCheck"
    },
    "OTP_PROTECTOR": {
        "title": "OTP Protector",
        "description": "Safely detected and neutralized high-pressure OTP theft attempts.",
        "icon": "KeyRound"
    },
    "SAFE_SHOPPER": {
        "title": "Safe Shopper",
        "description": "Mastered marketplace reverse QR-code fraud prevention.",
        "icon": "QrCode"
    },
    "FRAUD_DETECTIVE": {
        "title": "Fraud Detective",
        "description": "Achieved a 5-scenario correct decision streak without mistakes.",
        "icon": "Search"
    },
    "CYBER_GUARDIAN": {
        "title": "Cyber Guardian",
        "description": "Reached 80%+ mastery across all cyber fraud categories in the city.",
        "icon": "Award"
    }
}

class AdaptiveLearningEngine:
    @staticmethod
    async def get_or_create_mastery(db: AsyncSession, participant_id: str, category: str) -> CategoryMastery:
        stmt = select(CategoryMastery).where(
            CategoryMastery.participant_id == participant_id,
            CategoryMastery.category == category
        )
        result = await db.execute(stmt)
        record = result.scalars().first()
        if not record:
            record = CategoryMastery(
                participant_id=participant_id,
                category=category,
                total_attempts=0,
                correct_count=0,
                mastery_percentage=0.0,
                current_difficulty=1,
                consecutive_correct=0,
                consecutive_wrong=0,
                last_updated=datetime.now(timezone.utc)
            )
            db.add(record)
            await db.flush()
        return record

    @staticmethod
    async def update_after_response(
        db: AsyncSession,
        participant_id: str,
        category: str,
        is_correct: bool
    ) -> tuple[CategoryMastery, str | None]:
        mastery = await AdaptiveLearningEngine.get_or_create_mastery(db, participant_id, category)
        mastery.total_attempts += 1
        mastery.last_updated = datetime.now(timezone.utc)

        if is_correct:
            mastery.correct_count += 1
            mastery.consecutive_correct += 1
            mastery.consecutive_wrong = 0
            if mastery.consecutive_correct >= 3 and mastery.current_difficulty < 3:
                mastery.current_difficulty += 1
        else:
            mastery.consecutive_wrong += 1
            mastery.consecutive_correct = 0
            if mastery.consecutive_wrong >= 2 and mastery.current_difficulty > 1:
                mastery.current_difficulty -= 1

        mastery.mastery_percentage = round((mastery.correct_count / mastery.total_attempts) * 100.0, 1)
        await db.flush()

        new_badge_key = await AdaptiveLearningEngine.check_and_award_badges(db, participant_id, category, is_correct)
        return mastery, new_badge_key

    @staticmethod
    async def check_and_award_badges(
        db: AsyncSession,
        participant_id: str,
        category: str,
        is_correct: bool
    ) -> str | None:
        async def has_badge(key: str) -> bool:
            stmt = select(Badge).where(Badge.participant_id == participant_id, Badge.badge_key == key)
            res = await db.execute(stmt)
            return res.scalars().first() is not None

        async def award(key: str) -> str:
            defn = BADGE_DEFINITIONS[key]
            b = Badge(
                id=f"{participant_id}_{key}",
                participant_id=participant_id,
                badge_key=key,
                title=defn["title"],
                description=defn["description"],
                icon=defn["icon"],
                awarded_at=datetime.now(timezone.utc)
            )
            db.add(b)
            await db.flush()
            return key

        # 1. SCAM_SPOTTER: 3 total correct across any category
        if is_correct and not await has_badge("SCAM_SPOTTER"):
            stmt = select(CategoryMastery).where(CategoryMastery.participant_id == participant_id)
            records = (await db.execute(stmt)).scalars().all()
            total_correct = sum(r.correct_count for r in records)
            if total_correct >= 3:
                return await award("SCAM_SPOTTER")

        # 2. OTP_PROTECTOR
        if is_correct and category == "BANKING_KYC" and not await has_badge("OTP_PROTECTOR"):
            m = await AdaptiveLearningEngine.get_or_create_mastery(db, participant_id, "BANKING_KYC")
            if m.correct_count >= 2:
                return await award("OTP_PROTECTOR")

        # 3. SAFE_SHOPPER
        if is_correct and category == "QR_PAYMENT" and not await has_badge("SAFE_SHOPPER"):
            m = await AdaptiveLearningEngine.get_or_create_mastery(db, participant_id, "QR_PAYMENT")
            if m.correct_count >= 2:
                return await award("SAFE_SHOPPER")

        # 4. CYBER_GUARDIAN: 80%+ mastery across all categories with min 2 attempts each
        if not await has_badge("CYBER_GUARDIAN"):
            stmt = select(CategoryMastery).where(CategoryMastery.participant_id == participant_id)
            records = (await db.execute(stmt)).scalars().all()
            if len(records) >= len(CATEGORIES):
                all_high = all(r.total_attempts >= 2 and r.mastery_percentage >= 80.0 for r in records)
                if all_high:
                    return await award("CYBER_GUARDIAN")

        return None

    @staticmethod
    async def recommend_next_scenario(
        db: AsyncSession,
        participant_id: str
    ) -> dict:
        mastery_map = {}
        for cat in CATEGORIES:
            m = await AdaptiveLearningEngine.get_or_create_mastery(db, participant_id, cat)
            priority_score = (100.0 - m.mastery_percentage) + (m.consecutive_wrong * 30.0)
            if m.total_attempts == 0:
                priority_score += 50.0
            mastery_map[cat] = (priority_score, m)

        sorted_cats = sorted(mastery_map.items(), key=lambda item: item[1][0], reverse=True)
        target_category, (_, target_mastery) = sorted_cats[0]

        stmt = select(Scenario).where(Scenario.category == target_category)
        scenario = (await db.execute(stmt)).scalars().first()

        if not scenario:
            stmt = select(Scenario).limit(1)
            scenario = (await db.execute(stmt)).scalars().first()

        stmt_var = select(ScenarioVariant).where(
            ScenarioVariant.scenario_id == scenario.id,
            ScenarioVariant.difficulty_level <= target_mastery.current_difficulty
        ).order_by(ScenarioVariant.difficulty_level.desc())
        variant = (await db.execute(stmt_var)).scalars().first()

        if not variant:
            stmt_fallback = select(ScenarioVariant).where(ScenarioVariant.scenario_id == scenario.id)
            variant = (await db.execute(stmt_fallback)).scalars().first()

        reason = (
            f"Prioritizing {target_category.replace('_', ' ')}: "
            f"{'You recently missed a scenario in this category' if target_mastery.consecutive_wrong > 0 else 'Targeting your lowest mastery area to strengthen your defenses'}."
        )

        return {
            "scenario": scenario,
            "variant": variant,
            "category": target_category,
            "difficulty_level": target_mastery.current_difficulty,
            "reason": reason
        }
