# ARCHITECTURE.md — Cyber Scam City System Architecture

## Overview

Cyber Scam City is structured as a decoupled client-server architecture consisting of a responsive React + Phaser 3 frontend and an asynchronous Python FastAPI backend backed by PostgreSQL.

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           CLIENT (Browser)                              │
│                                                                         │
│  ┌──────────────────────┐               ┌────────────────────────────┐  │
│  │   Phaser 3 Canvas    │               │     React 18 + Zustand     │  │
│  │   Isometric Engine   │ ◄───────────► │  HUD, Scenarios, Dialogs,  │  │
│  │  Districts, Buildings│  Bridge Event │  Dashboards, Pre/Post-Test │  │
│  └──────────────────────┘               └─────────────┬──────────────┘  │
└───────────────────────────────────────────────────────┼─────────────────┘
                                                        │ HTTPS / REST API
                                                        │ (JSON, TanStack Query)
┌───────────────────────────────────────────────────────▼─────────────────┐
│                      BACKEND (FastAPI - Python)                         │
│                                                                         │
│  ┌────────────────────┐  ┌──────────────────┐  ┌─────────────────────┐  │
│  │   Auth / Consent   │  │ Scenario Engine  │  │   Adaptive Engine   │  │
│  │     & Session      │  │ Validation & Run │  │  Mastery & Queue    │  │
│  └─────────┬──────────┘  └────────┬─────────┘  └──────────┬──────────┘  │
│            │                      │                       │             │
│            └──────────────────────┼───────────────────────┘             │
│                                   ▼                                     │
│                     SQLAlchemy 2.0 (Async ORM)                          │
│                         Alembic Migrations                              │
└───────────────────────────────────┬─────────────────────────────────────┘
                                    │ SQL
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                       DATABASE (PostgreSQL)                             │
│  participants, sessions, scenarios, variants, responses, mastery, tests │
└─────────────────────────────────────────────────────────────────────────┘
```

## System Components

### 1. Frontend (`frontend/`)
- **Technology**: React 18, TypeScript, Vite, Tailwind CSS, Zustand, TanStack Query.
- **Game Engine**: Phaser 3 integrated into React canvas. Manages isometric grid tiles, building interactive hitboxes, player pathfinding, and district visuals.
- **Event Bridge**: Custom event emitter / Zustand store synchronizing Phaser game events (e.g., player clicks Bank) with React UI dialogs (e.g., launch Scenario modal).
- **Educational UI Modules**:
  - `Landing & Consent`: Anonymous participant onboarding.
  - `Pre/Post Test Assessment`: Standardized scam-spotting questionnaires.
  - `Scenario Dialog Modal`: Interactive phone call / SMS / chat simulation with branch choices.
  - `Feedback & Red Flags`: Explanation screen detailing why a choice was safe/compromised.
  - `Learner Dashboard`: Category mastery radar, streak, badges, score history.
  - `Admin Analytics`: Aggregated metrics, miss rates by category, export CSV.

### 2. Backend API (`backend/`)
- **Technology**: Python 3.11, FastAPI, Pydantic v2, SQLAlchemy 2.0, Alembic, Uvicorn.
- **API Structure**:
  - `/api/v1/health`: Health status.
  - `/api/v1/auth/session`: Anonymous participant token/session generation.
  - `/api/v1/districts`: District metadata and available buildings.
  - `/api/v1/scenarios`: Scenario definitions, dialogues, choices, variants.
  - `/api/v1/game/decision`: Record player choices, calculate score, evaluate red flags.
  - `/api/v1/adaptive/next`: Fetch the next tailored scenario based on category weakness.
  - `/api/v1/assessments`: Pre-test and post-test submission and delta evaluation.
  - `/api/v1/admin/analytics`: Aggregated cohort performance metrics and anonymized export.

### 3. Adaptive Learning Engine (`backend/app/services/adaptive_engine.py`)
- **Evaluation Loop**:
  1. Inspect participant's historical accuracy across 4 scam categories:
     - `BANKING_KYC` (Fake Bank / KYC)
     - `LOTTERY_PRIZE` (Prize / Lottery SMS)
     - `JOB_OFFER` (Recruitment / Registration Fee)
     - `QR_PAYMENT` (QR Code / Payment Fraud)
  2. Compute Category Mastery:
     $$\text{Mastery Score} = \frac{\text{Correct Responses}}{\text{Total Attempts}} \times \text{Difficulty Weight}$$
  3. Priority Weighting: Categories with lowest mastery and highest recent failure rates are prioritized in the practice queue.
  4. Variant Difficulty Scaling:
     - 0-1 consecutive correct: Low difficulty (glaring red flags, obvious typos, generic domains).
     - 2-3 consecutive correct: Medium difficulty (masked links, plausible phone numbers).
     - 4+ consecutive correct: High difficulty (subtle psychological urgency, spoofed headers).
     - Consecutive failure fallback: Reverts to simpler variant with targeted remediation hints.

### 4. Database Schema (`backend/app/models/`)
- `participants`: Anonymous UUID, created_at, consent_given.
- `game_sessions`: Session token, participant_id, start_time, end_time, total_score.
- `scenarios`: Category, title, description, base_difficulty.
- `scenario_variants`: Scenario_id, variant_code, difficulty_level, narrative_text, prompt_type.
- `scenario_choices`: Variant_id, text, is_correct, explanation, red_flags.
- `player_responses`: Session_id, variant_id, choice_id, is_correct, response_time_ms, timestamp.
- `category_mastery`: Participant_id, category, mastery_score, streak, attempts_count.
- `assessments`: Participant_id, test_type (`PRE` | `POST`), score, max_score, completed_at.
- `badges`: Participant_id, badge_name, awarded_at.

## Security & Ethics Architecture
- **No PII**: No emails, passwords, names, or phone numbers collected.
- **Simulation Sandbox**: Mock phone numbers (e.g., `+91 90000 00000`), simulated banking interfaces, no external network requests to untrusted targets.
- **Admin Access**: Protected via API secret key / Bearer token authentication.
- **Data Protection**: Prepared statements via SQLAlchemy ORM; automated input sanitization via Pydantic schemas.
