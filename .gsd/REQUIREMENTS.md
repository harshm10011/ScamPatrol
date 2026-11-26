---
milestone: v1.0-mvp
updated: 2026-11-26
---

# REQUIREMENTS.md

## Overview
Requirements derived from Cyber Scam City SPEC.md and Academic Serious Game criteria (DSN3099).

---

## Functional Requirements

| ID | Requirement | Source | Phase | Status |
|----|-------------|--------|-------|--------|
| REQ-01 | Full-stack project setup (React+TypeScript, FastAPI, PostgreSQL, Docker) with health check | SPEC Goal 5 | 1 | Pending |
| REQ-02 | Isometric 2D interactive city canvas with 5 districts and clickable buildings | SPEC Goal 1 | 2 | Pending |
| REQ-03 | Interactive scenario dialog engine with dialogue branches and decision inputs | SPEC Goal 1 | 3 | Pending |
| REQ-04 | 4 complete scam scenarios implemented (Bank/KYC, Lottery SMS, Job Offer, QR Payment) | SPEC Goal 2 | 4 | Pending |
| REQ-05 | Red flag identification, educational explanations, and scoring mechanism | SPEC Goal 2 | 4 | Pending |
| REQ-06 | PostgreSQL persistence for participant sessions, decisions, and scores via REST API | SPEC Goal 5 | 5 | Pending |
| REQ-07 | Rule-based adaptive learning engine tracking category mastery and adjusting difficulty | SPEC Goal 3 | 6 | Pending |
| REQ-08 | Pre-test and post-test scam recognition assessments with delta comparison | SPEC Goal 4 | 7 | Pending |
| REQ-09 | Learner progress dashboard (streaks, badges, score, category breakdown) | SPEC Goal 4 | 7 | Pending |
| REQ-10 | Admin analytics dashboard with cohort performance and anonymized CSV data export | SPEC Goal 4 | 7 | Pending |
| REQ-11 | End-to-end integration, automated testing suite, and mobile responsive validation | SPEC Goal 5 | 8 | Pending |
| REQ-12 | Deployment readiness, Docker Compose setup, and pilot testing execution documentation | SPEC Goal 4 | 9 | Pending |

---

## Non-Functional Requirements

| ID | Requirement | Category | Phase | Status |
|----|-------------|----------|-------|--------|
| NFR-01 | Responsive layout operational on desktop and mobile browsers | UX / Usability | All | Pending |
| NFR-02 | API response times under 200ms for decision logging and adaptive lookup | Performance | 5, 6 | Pending |
| NFR-03 | Zero collection or retention of Personally Identifiable Information (PII) | Privacy | All | Pending |
| NFR-04 | Purely simulated fraud environments; no live links or real payment integration | Safety & Ethics | 4 | Pending |
| NFR-05 | Test coverage for adaptive calculation and decision evaluation endpoints | Reliability | 6, 8 | Pending |

---

## Traceability Matrix

| Requirement | Target Phase | Implementation Scope | Verification |
|-------------|--------------|----------------------|--------------|
| REQ-01 | Phase 1 | `backend/app/main.py`, `frontend/src/App.tsx`, `docker-compose.yml` | Health check returns 200 OK |
| REQ-02 | Phase 2 | `frontend/src/game/IsometricScene.ts`, `Districts.tsx` | Canvas loads 5 districts, click detects building |
| REQ-03 | Phase 3 | `frontend/src/components/ScenarioModal.tsx`, Game engine event bridge | Choice selection triggers score update |
| REQ-04 | Phase 4 | Scenario data definitions (`backend/app/fixtures/scenarios.json`) | 4 scenarios playable with multiple variants |
| REQ-05 | Phase 4 | Feedback modal & red-flag badges | Feedback explains exact red flags missed |
| REQ-06 | Phase 5 | SQLAlchemy models, Alembic migrations, `/api/v1/game/*` | DB inserts verified via API and queries |
| REQ-07 | Phase 6 | `backend/app/services/adaptive_engine.py`, `/api/v1/adaptive/*` | Mistake increases priority of that category |
| REQ-08 | Phase 7 | Pre/Post assessment components & backend scoring | Pre vs. Post score differential computed |
| REQ-09 | Phase 7 | `frontend/src/components/Dashboard.tsx` | Badges and category mastery displayed |
| REQ-10 | Phase 7 | `frontend/src/components/AdminAnalytics.tsx` | Admin metrics visible, CSV export downloads |
| REQ-11 | Phase 8 | Pytest suite, Vitest / integration tests, responsive check | All tests pass, no console errors |
| REQ-12 | Phase 9 | Docker containerization, README, Pilot documentation | `docker compose up` brings up complete stack |
