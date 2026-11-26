# Cyber Scam City (Serious Game MVP)

> **Course**: DSN3099 — Engineering Projects in Community Service  
> **Theme**: Digital Safety & Cyber Awareness Serious Game  
> **Platform**: Responsive Web Application (React 18 + TypeScript + Canvas Isometric Engine + FastAPI + SQLite/PostgreSQL)  
> **Design Language**: Cyber Navy & Emerald/Sky Neon (`#101A2B`, `#172A3A`, `#20C997`, `#38BDF8`, `#F5B942`, `#F06464`)  

---

## 1. Project Overview

**Cyber Scam City** is an AI-adaptive seriouse game that teaches vulnerable populations (students, elderly citizens, small shopkeepers, and semi-urban communities) to identify, evade, and report high-risk cyber scams through realistic simulated scenarios in an interactive 2D isometric virtual city.

Instead of passively reading warning checklists, players actively explore city districts, receive simulated high-pressure phone calls, SMS lures, and QR-code payment traps, make consequential decisions, and learn from mistakes.

An integrated **Rule-Based Adaptive Learning Engine** tracks error velocity and category weaknesses in real time, dynamically re-serving tailored scenario variants with adjusted difficulty until genuine mastery is achieved.

---

## 2. System Architecture

```
┌────────────────────────────────────────────────────────────────────────┐
│                        CLIENT VIEW (Browser)                           │
│                                                                        │
│   ┌────────────────────────────────┐  ┌─────────────────────────────┐  │
│   │   2D Isometric City Engine     │  │     React 18 Component HUD  │  │
│   │ • 5 Districts & Roads          │  │ • Pre/Post Baseline Tests   │  │
│   │ • 3D Buildings & Hit Testing   │  │ • Phone/SMS/QR Simulations  │  │
│   │ • Animated Shuttles & Beacons  │  │ • Red Flag Feedback Cards   │  │
│   │ • Pan, Zoom & Camera Reset     │  │ • Mastery Radar & Badges    │  │
│   └───────────────┬────────────────┘  └──────────────┬──────────────┘  │
└───────────────────┼──────────────────────────────────┼─────────────────┘
                    │                                  │
                    └─────────────────┬────────────────┘
                                      │ REST API (JSON / HTTP)
                                      ▼
┌────────────────────────────────────────────────────────────────────────┐
│                      BACKEND (Python FastAPI)                          │
│                                                                        │
│   ┌───────────────────┐  ┌───────────────────┐  ┌───────────────────┐  │
│   │   Auth & Session  │  │  Scenario Runner  │  │  Adaptive Engine  │  │
│   │ • Anonymous UUIDs │  │ • Dialogue State  │  │ • Mistake Queue   │  │
│   │ • Zero PII Ethic  │  │ • Score Deltas    │  │ • Difficulty Scal │  │
│   └─────────┬─────────┘  └─────────┬─────────┘  └─────────┬─────────┘  │
│             │                      │                      │            │
│             └──────────────────────┼──────────────────────┘            │
│                                    ▼                                   │
│                        SQLAlchemy 2.0 Async ORM                        │
└────────────────────────────────────┬───────────────────────────────────┘
                                     │ SQL
                                     ▼
┌────────────────────────────────────────────────────────────────────────┐
│                     DATABASE (SQLite / PostgreSQL)                     │
│  participants, sessions, districts, scenarios, responses, mastery, test│
└────────────────────────────────────────────────────────────────────────┘
```

---

## 3. The 5 City Districts

1. **Banking & Financial District** (`#38BDF8`): High-rise banking towers and ATM hubs. Simulates urgent account block threats, fake bank manager calls, and OTP interception attacks.
2. **Marketplace & Commerce Strip** (`#20C997`): Retail shopping streets and dynamic UPI checkout stands. Simulates fraudulent reverse-QR code payment requests and fake payment confirmation screenshots.
3. **Corporate Career Hub** (`#F5B942`): Modern tech offices and placement agencies. Simulates work-from-home YouTube/Telegram rating scams demanding upfront registration deposits.
4. **Residential Palms** (`#F06464`): Neighborhood apartments and student hostels. Simulates fake KBC lucky draw prize lures, electricity disconnection threats, and impersonation messages.
5. **Public Cyber Safety Centre** (`#A78BFA`): Civic dome housing the National Cyber Crime Reporting Portal (1930 / cybercrime.gov.in), awareness archives, and badge showcase.

---

## 4. The 4 Simulated Scam Scenarios

| Scenario | Category | Threat Pattern | Educational Red Flag | Real-Life Defense |
|---|---|---|---|---|
| **Urgent Bank Deactivation** | `BANKING_KYC` | Caller claims account will be frozen in 15 mins, demands SMS OTP | Artificial panic, normal mobile number used, bank staff never ask for OTPs | Hang up immediately. Verify via official number printed on back of debit card |
| **Marketplace Reverse QR Trap** | `QR_PAYMENT` | Buyer sends QR code claiming: "Scan & enter UPI PIN to receive money" | Scanning QR or entering PIN *always* debits money, never credits money | Receiving money only requires sharing UPI ID or number. Never enter a PIN to receive |
| **Fake Job Registration Fee** | `JOB_OFFER` | Recruiter offers ₹5,000/day for liking videos, asks for ₹1,200 deposit | Legitimate jobs pay you; they never demand upfront registration or task deposits | Reject and report fraud. Avoid upfront fee traps |
| **KBC Lucky Draw Lottery SMS** | `LOTTERY_PRIZE` | Unsolicited SMS claiming ₹25,00,000 prize won, requires ₹3,500 tax deposit | Cannot win a lottery never entered; genuine taxes are deducted at source | Block sender and report on 1930 National Cyber Crime Portal |

---

## 5. Transparent Rule-Based Adaptive Engine

The engine monitors user error patterns and calculates real-time Category Mastery:

$$\text{Category Mastery (\%)} = \left(\frac{\text{Correct Responses}}{\text{Total Attempts}}\right) \times 100$$

### Priority Weighting & Practice Queue:
$$\text{Priority Score} = (100.0 - \text{Mastery}) + (\text{Consecutive Misses} \times 30.0)$$

- **Difficulty Scaling**:
  - `Level 1 (Rookie)`: Obvious typographical errors, unmasked spam numbers.
  - `Level 2 (Detective)`: Realistic caller IDs, convincing pretext urgency.
  - `Level 3 (Cyber Agent)`: Subtle psychological manipulation and masked phishing links.
  - **Dynamic Fallback**: 2 consecutive errors drop difficulty by 1 tier and serve remedial explanations.
- **Badge Automation**: Automatically awards achievement credentials (`Scam Spotter`, `OTP Protector`, `Safe Shopper`, `Fraud Detective`, `Cyber Guardian`).

---

## 6. Pre-Test vs. Post-Test Empirical Evaluation ($\Delta$)

To fulfill academic EPICS serious game criteria:
1. **Pre-Test**: 5 standardized questions measure baseline scam vulnerability before entering the city.
2. **City Exploration & Adaptive Practice**: Players solve scenarios with real-time feedback.
3. **Post-Test**: Identical comparative assessment evaluates retention and decision improvement:

$$\Delta = \text{Post-Test Score (\%)} - \text{Pre-Test Score (\%俱)}$$

Results are visible to both the student on the completion screen and the academic instructor in the **Admin Analytics Dashboard**.

---

## 7. Quickstart Guide

### Option A: Local Development Server

```bash
# 1. Run the all-in-one startup script
./start.sh
```

- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Backend API Docs (Swagger)**: [http://localhost:8000/docs](http://localhost:8000/docs)

### Option B: Docker Compose

```bash
docker compose up --build
```

### Option C: Run Backend & Frontend Separately

```bash
# Backend
cd backend
source venv/bin/activate
uvicorn app.main:app --reload --port 8000

# Frontend (in another terminal)
cd frontend
npm run dev
```

---

## 8. Verification & Test Suite

Run the backend verification suite:
```bash
cd backend
PYTHONPATH=. venv/bin/python tests/run_verification.py
```

*Output:*
```
✓ Health Check Passed: {'status': 'healthy', 'service': 'Cyber Scam City API', 'version': '1.0.0'}
✓ Participant Created: AGENT-XXXXXX
✓ Session Started: SESS-XXXXXXXX
✓ Districts Verified (5 districts)
✓ Scenarios Verified (4 scenarios)
✓ Decision Evaluated: +100 pts, Streak: 1
✓ Adaptive Engine Recommendation: Prioritizing lowest mastery area
✓ Pre-Test Assessment Passed: 100.0%
✓ Admin Analytics KPIs Verified
✓ Admin CSV Export Verified
================ ALL 10 BACKEND VERIFICATION CHECKS PASSED ================
```

Run frontend build verification:
```bash
cd frontend
npm run build
```
*Output: `✓ built in 3.32s` with 0 TypeScript or packaging errors.*

---

## 9. Ethics & Compliance

- **Zero PII**: No names, emails, or phone numbers are requested or stored.
- **Informed Consent**: Explicit participant opt-in before data logging.
- **Safe Sandbox**: No live links, no external API calls to phishing domains, and zero real payment processing.
- **Academic Export**: Anonymized CSV export is provided for DSN3099 project report compilation.
