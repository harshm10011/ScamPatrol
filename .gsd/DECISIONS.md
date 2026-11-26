# DECISIONS.md — Architecture Decision Records

> **Purpose**: Log significant technical decisions and their rationale for Cyber Scam City.

## [DECISION-001] Hybrid React + Phaser 3 Architecture

**Date**: 2026-11-26  
**Status**: Accepted  

### Context
The serious game requires an interactive 2D isometric city exploration experience, but also complex UI components such as scenario dialog modals, pre/post-test questionnaires, learner analytics, and admin tables.

### Decision
Use Phaser 3 strictly for the isometric city canvas (rendering tiles, buildings, player avatar/cursor, and district interaction hitboxes), while using standard React 18 + Tailwind CSS for all UI overlays, HUD, scenario dialogues, assessments, and dashboards.

### Rationale
Building rich forms, data tables, and modal dialogues in Phaser canvas is slow, brittle, and difficult to make accessible/responsive. React handles stateful DOM UI exceptionally well, while Phaser excels at 2D canvas rendering. A lightweight event bridge connects the two.

### Consequences
Requires maintaining clean synchronization between Phaser events and React state (via Zustand/event callbacks).

---

## [DECISION-002] FastAPI + PostgreSQL with SQLAlchemy 2.0

**Date**: 2026-11-26  
**Status**: Accepted  

### Context
Need high-performance, asynchronous REST APIs for game session persistence, decision logging, and adaptive learning computation.

### Decision
Adopt Python FastAPI with Pydantic v2 and SQLAlchemy 2.0 (Asyncpg / psycopg) backed by PostgreSQL.

### Rationale
FastAPI offers automatic OpenAPI documentation, strict request/response data validation via Pydantic, high throughput, and seamless integration with Python data science/analytics libraries should ML be integrated in future phases.

---

## [DECISION-003] Transparent Rule-Based Adaptive Engine

**Date**: 2026-11-26  
**Status**: Accepted  

### Context
The project requires an adaptive learning engine that tailors training to individual learner weaknesses. The user requested rapid execution and transparent academic evaluation without unneeded black-box ML complexity for the MVP.

### Decision
Implement a deterministic, rule-based adaptive engine tracking per-category accuracy, error velocity, and streak-based difficulty adjustments.

### Rationale
100% testable, explainable for academic review, zero training data latency, easily configurable thresholds, and fully extensible to lightweight ML when pilot data is gathered.

---

*Last updated: 2026-11-26*
