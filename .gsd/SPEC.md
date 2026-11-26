# SPEC.md — Project Specification

> **Status**: `FINALIZED`
>
> ⚠️ **Planning Lock**: SPEC is finalized. Implementation and detailed phase planning may proceed.

## Vision
**Cyber Scam City** is an AI-adaptive serious game web application designed for academic context DSN3099 (Engineering Projects in Community Service). It teaches vulnerable groups (students, elderly citizens, small shopkeepers, and semi-urban communities) to identify, avoid, and report real-world cyber fraud through interactive, simulated scenarios in a responsive 2D isometric virtual city. An adaptive learning engine tracks mistakes and dynamically re-presents tailored scenario variants until mastery is achieved.

## Goals
1. **Interactive Serious Game**: Build a browser-based isometric 2D virtual city with 5 core districts (Banking, Shopping Marketplace, Employment Centre, Residential Area, Public Information Centre) where users explore and interact with simulated fraud situations.
2. **Realistic MVP Scam Simulations**: Implement 4 fully playable, ethical scam simulations (Fake Bank/KYC Call, Lottery SMS, Fake Job Offer, QR-Code Payment Scam) with realistic choices, dialogues, red-flag analysis, and actionable feedback.
3. **Transparent Rule-Based Adaptive Learning Engine**: Track user performance, error patterns, and category mastery; dynamically adapt subsequent scenario priorities and difficulty levels based on real-time learner weaknesses.
4. **Empirical Learning Assessment & Admin Analytics**: Provide baseline pre-tests and post-tests to empirically measure scam-recognition improvement, accompanied by a learner progress dashboard and an anonymized admin analytics dashboard for academic evaluation.
5. **Robust Full-Stack MVP Architecture**: Deploy a production-grade stack using React + TypeScript + Phaser.js on the frontend, FastAPI + Pydantic on the backend, and PostgreSQL + SQLAlchemy + Alembic for persistence.

## Non-Goals (Out of Scope for MVP)
- Native mobile applications (iOS/Android) — Responsive browser support only.
- Complex machine learning / black-box deep learning models (rule-based adaptive engine is used for the MVP).
- Real financial or banking transaction integrations.
- Real victim data, phone numbers, or live malicious links/APIs.
- Multiplayer environments, MMORPG elements, or complex 3D graphic engines.
- Audio speech-synthesis / deepfake generation in initial release.

## Users
1. **School & College Students**: Frequent digital users susceptible to fake job offers, recruitment scams, and gaming/lottery phishing.
2. **Elderly Citizens**: High risk for high-pressure bank impersonation, KYC deactivation threats, and pension scams.
3. **Small Shopkeepers & Merchants**: Vulnerable to QR-code payment manipulation, fake payment confirmations, and merchant impersonation.
4. **Semi-Urban & General Internet Users**: Needing practical, experiential digital safety training over dense textual guides.
5. **Academic Evaluators & Instructors**: Reviewing student pilot data, pre/post evaluation metrics, and anonymized cohort outcomes.

## Constraints
- **Platform**: Responsive web application running in modern evergreen browsers (Chrome, Firefox, Safari, Edge).
- **Frontend Stack**: React 18+, TypeScript, Phaser 3 for isometric canvas, TailwindCSS/CSS modules, Zustand, TanStack Query.
- **Backend Stack**: Python 3.10+, FastAPI, Pydantic v2, SQLAlchemy 2.0, Alembic.
- **Database**: PostgreSQL 15+ (local development via Docker Compose or native instance).
- **Ethics & Privacy**: Zero storage of PII. Informed participant consent, anonymous participant IDs, and safe simulation boundaries (no real OTPs or payment networks).
- **Schedule**: Accelerated development velocity for academic project submission.

## Success Criteria
- [ ] Responsive web application runs end-to-end in browser without console errors.
- [ ] Playable 2D isometric city with navigation and district interaction.
- [ ] 4 complete scam scenarios playable with realistic branch decisions, red-flag feedback, and scoring.
- [ ] Backend REST API saves and persists all game sessions, decisions, and scores to PostgreSQL.
- [ ] Adaptive learning engine automatically adjusts difficulty and scenario re-presentation based on mistakes.
- [ ] Pre-test and post-test assessments record baseline vs. final scores with statistical comparison.
- [ ] Learner dashboard and Admin analytics dashboard display real-time metrics and export anonymized data.
- [ ] Unit tests pass for core adaptive algorithms, scoring engine, and API routes.

---

*Last updated: 2026-11-26*
