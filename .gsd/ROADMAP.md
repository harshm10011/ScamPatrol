---
milestone: v1.0-mvp
version: 1.0.0
updated: 2026-11-26
---

# ROADMAP.md — Cyber Scam City Implementation

> **Current Phase:** 1 - Foundation & Architecture
> **Status:** ⬜ Not Started

## Must-Haves (from SPEC)
- [ ] Responsive browser-based 2D isometric serious game application
- [ ] 5 city districts with interactive buildings
- [ ] 4 realistic simulated scam scenarios (Fake Bank/KYC, Lottery SMS, Fake Job Offer, QR Scam)
- [ ] Rule-based adaptive learning engine adjusting practice by user weakness
- [ ] PostgreSQL persistent storage for sessions, choices, and performance
- [ ] Pre-test and post-test scam recognition assessment with comparative delta
- [ ] Learner progress dashboard (badges, streaks, category mastery)
- [ ] Admin analytics dashboard with anonymized data export

---

## Phases (Fast-Tracked MVP)

### Phase 1: Foundation & Core Stack Setup
**Status:** ⬜ Not Started  
**Objective:** Scaffold full-stack monorepo (React+TypeScript+Vite frontend, FastAPI backend, PostgreSQL Docker config) with validated database connection and health check.  
**Requirements:** REQ-01, NFR-03  
**Plans:**
- [ ] Plan 1.1: Project scaffolding, backend FastAPI setup with CORS, Pydantic, and health check.
- [ ] Plan 1.2: Frontend React + TypeScript + Vite + Tailwind setup, TanStack Query, and API client.
- [ ] Plan 1.3: PostgreSQL database setup with SQLAlchemy 2.0, Alembic, and Docker Compose.

---

### Phase 2: Isometric City & District Navigation
**Status:** ⬜ Not Started  
**Objective:** Build the interactive 2D isometric city canvas in Phaser 3 / HTML5 with 5 functional districts, HUD, and building interaction callbacks.  
**Requirements:** REQ-02, NFR-01  
**Depends on:** Phase 1  
**Plans:**
- [ ] Plan 2.1: Phaser 3 isometric scene setup, tilemap rendering, and camera controls.
- [ ] Plan 2.2: 5 districts layout (Banking, Shopping, Employment, Residential, Info Centre) with building click detection and React HUD integration.

---

### Phase 3: Game Interaction & Scenario Dialogue Engine
**Status:** ⬜ Not Started  
**Objective:** Implement the scenario dialogue state machine, decision cards, phone/chat simulation interface, and event bridge between Phaser and React.  
**Requirements:** REQ-03  
**Depends on:** Phase 2  
**Plans:**
- [ ] Plan 3.1: Scenario runner state machine and dialogue card components (SMS, Phone Call, QR popup).
- [ ] Plan 3.2: Decision submission, immediate red-flag highlight, score calculation, and feedback screens.

---

### Phase 4: Scam Content Implementation (4 Core Scenarios & Variants)
**Status:** ⬜ Not Started  
**Objective:** Author and seed the 4 core cyber scam scenarios with tiered difficulty variants, realistic dialogues, decision trees, and educational red flags.  
**Requirements:** REQ-04, REQ-05, NFR-04  
**Depends on:** Phase 3  
**Plans:**
- [ ] Plan 4.1: Seed content for Scenario 1 (Fake Bank/KYC Call) & Scenario 2 (Lottery SMS).
- [ ] Plan 4.2: Seed content for Scenario 3 (Fake Job Offer) & Scenario 4 (QR-Code Payment Scam).

---

### Phase 5: Backend Persistence & REST APIs
**Status:** ⬜ Not Started  
**Objective:** Implement complete database schema in PostgreSQL via SQLAlchemy/Alembic and build REST endpoints for session logging, player choices, and scores.  
**Requirements:** REQ-06, NFR-02  
**Depends on:** Phase 4  
**Plans:**
- [ ] Plan 5.1: Database models for participants, sessions, responses, category_mastery, and assessments.
- [ ] Plan 5.2: REST API endpoints for session start, decision submit, and performance history.

---

### Phase 6: Rule-Based Adaptive Learning Engine
**Status:** ⬜ Not Started  
**Objective:** Build and unit test the transparent adaptive algorithm that tracks mistake patterns, computes category mastery, and serves personalized training queues.  
**Requirements:** REQ-07, NFR-05  
**Depends on:** Phase 5  
**Plans:**
- [ ] Plan 6.1: Adaptive engine core service (mastery scoring, mistake prioritization, difficulty adjustment).
- [ ] Plan 6.2: Adaptive API endpoint (`/api/v1/adaptive/next`) and comprehensive unit test suite.

---

### Phase 7: Assessments & Dashboards
**Status:** ⬜ Not Started  
**Objective:** Deliver pre-test and post-test evaluation modules, learner progress dashboard (badges, streaks, radar chart), and admin analytics with CSV export.  
**Requirements:** REQ-08, REQ-09, REQ-10  
**Depends on:** Phase 6  
**Plans:**
- [ ] Plan 7.1: Pre-test and post-test assessment workflow with score delta comparison.
- [ ] Plan 7.2: Learner progress dashboard with achievements and category breakdown.
- [ ] Plan 7.3: Admin analytics dashboard with aggregated metrics and anonymized CSV export.

---

### Phase 8: System Integration, Responsive QA & Testing
**Status:** ⬜ Not Started  
**Objective:** End-to-end integration test of the full user journey (Consent → Pre-test → City → Scenarios → Adaptive Repetition → Post-test → Dashboard), responsive polish, and automated test execution.  
**Requirements:** REQ-11, NFR-01  
**Depends on:** Phase 7  
**Plans:**
- [ ] Plan 8.1: Full workflow automated tests (backend pytest + frontend integration checks).
- [ ] Plan 8.2: Mobile responsiveness verification, UI polish, and cross-browser bug fixes.

---

### Phase 9: Deployment Readiness & Pilot Documentation
**Status:** ⬜ Not Started  
**Objective:** Complete Docker Compose deployment setup, generate comprehensive user and admin manuals, API docs, and community pilot study protocols.  
**Requirements:** REQ-12  
**Depends on:** Phase 8  
**Plans:**
- [ ] Plan 9.1: Docker Compose multi-container setup (frontend, backend, postgres) and production build.
- [ ] Plan 9.2: Complete documentation: README, API documentation, and DSN3099 community pilot report template.

---

## Progress Summary

| Phase | Description | Status | Plans | Complete |
|-------|-------------|--------|-------|----------|
| 1 | Foundation & Core Stack Setup | ✅ | 3/3 | 100% |
| 2 | Isometric City & District Navigation | ✅ | 2/2 | 100% |
| 3 | Game Interaction & Scenario Dialogue Engine | ✅ | 2/2 | 100% |
| 4 | Scam Content Implementation | ✅ | 2/2 | 100% |
| 5 | Backend Persistence & REST APIs | ✅ | 2/2 | 100% |
| 6 | Rule-Based Adaptive Learning Engine | ✅ | 2/2 | 100% |
| 7 | Assessments & Dashboards | ✅ | 3/3 | 100% |
| 8 | System Integration & QA | ✅ | 2/2 | 100% |
| 9 | Deployment Readiness & Pilot Documentation | ✅ | 2/2 | 100% |
