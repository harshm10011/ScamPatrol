# Cyber Scam City — UI/UX Design System & Specification

> **Approved Visual Direction**: Premium 2D Isometric Serious Game  
> **Aesthetic Inspirations**: Pokémon GO (Map exploration & interactive locations) + Duolingo (Progress & mastery tracks) + Habitica (Missions, quests & badges) + Enterprise Cyber Defense Dashboards.

---

## 1. Design Tokens

### Color Palette

| Token Name | Hex Code | Role & Semantics |
|------------|----------|-------------------|
| `bg-midnight` | `#101A2B` | Core application and canvas background |
| `surface-slate` | `#172A3A` | Surface card background, HUD panels, modal dialog containers |
| `surface-slate-light` | `#223B52` | Card hover state, input backgrounds, table borders |
| `accent-teal` | `#20C997` | Primary action button, success states, safe choices, mastery fill |
| `accent-blue` | `#38BDF8` | Interactive accents, hyperlinks, district pulse, current mission marker |
| `warning-amber` | `#F5B942` | Warning states, suspicious elements, streak indicators, attention hints |
| `danger-coral` | `#F06464` | Scam alerts, compromised status, missed red flags, critical warnings |
| `text-cloud` | `#F4F7FA` | Primary high-contrast text and headings |
| `text-muted` | `#94A3B8` | Subheadings, timestamps, secondary labels |

### Typography

- **Font Family**: `'Inter', system-ui, -apple-system, sans-serif`
- **Headings**:
  - `Display 1`: 32px / 2rem, Font Weight 800 (Bold / Extra Bold), tracking-tight
  - `Display 2`: 24px / 1.5rem, Font Weight 700 (Bold)
  - `Title`: 18px / 1.125rem, Font Weight 600 (Semi-bold)
  - `Body`: 15px / 0.9375rem, Font Weight 400 (Regular), line-height 1.6
  - `Caption / Monospace`: 12px / 0.75rem, Font Weight 500 (Medium)

### Elevation & Borders

- **Border Radius**:
  - `radius-sm`: 6px (Badges, tags)
  - `radius-md`: 12px (Buttons, cards, inputs)
  - `radius-lg`: 20px (Modal dialogs, HUD floating containers)
- **Borders**: `1px solid rgba(56, 189, 248, 0.2)` (Subtle electric glow on deep slate)
- **Shadows**:
  - `hud-shadow`: `0 10px 25px -5px rgba(0, 0, 0, 0.5), 0 0 15px 0 rgba(32, 201, 151, 0.1)`
  - `modal-glow`: `0 20px 40px -10px rgba(0, 0, 0, 0.7), 0 0 20px 2px rgba(56, 189, 248, 0.15)`

---

## 2. Complete Screen Inventory (13 Screens)

```
┌────────────────────────────────────────────────────────────────────────┐
│                        MAIN USER NAVIGATION FLOW                       │
│                                                                        │
│   [1. Landing Page]                                                    │
│           │                                                            │
│           ▼                                                            │
│   [2. Onboarding & Consent]                                            │
│           │                                                            │
│           ▼                                                            │
│   [3. Pre-Test Assessment] ◄──────────────────┐                        │
│           │                                   │                        │
│           ▼                                   │                        │
│   [4. Isometric City Map] ◄───────────────┐   │                        │
│      ├── [5. District Exploration]        │   │                        │
│      └── [6. Mission Selection]           │   │                        │
│              │                            │   │                        │
│              ▼                            │   │                        │
│      [7. Simulated Interactions]          │   │                        │
│         (Phone Call / SMS / QR)           │   │                        │
│              │                            │   │                        │
│              ▼                            │   │                        │
│      [8. Decision-Making Screen]          │   │                        │
│              │                            │   │                        │
│              ▼                            │   │                        │
│      [9. Learning Feedback & Red Flags] ──┘   │                        │
│              │                                │                        │
│              ▼                                │                        │
│   [10. Player Progress Dashboard]             │                        │
│   [11. Achievement & Badge Showcase]          │                        │
│           │                                   │                        │
│           ▼                                   │                        │
│   [12. Post-Test Results & Delta] ────────────┘                        │
│                                                                        │
│   [13. Admin Analytics Dashboard] (Secured Academic Pilot Portal)      │
└────────────────────────────────────────────────────────────────────────┘
```

### Screen 1: Landing Page
- **Purpose**: Introduce Cyber Scam City, academic mission (DSN3099), and learning methodology.
- **Components**:
  - Hero banner with animated isometric preview.
  - Value propositions (Learn by doing, adaptive scenarios, community safety).
  - Primary CTA button: `Enter the City` (`accent-teal`).
  - Secondary CTA: `Admin Portal` link.

### Screen 2: Onboarding & Consent
- **Purpose**: Academic ethics compliance, anonymous ID generation, privacy statement.
- **Components**:
  - Participant info summary (zero PII collected: no name, phone, or email).
  - Explicit consent toggle checkboxes:
    - [x] I agree to participate in this educational cyber safety simulation.
    - [x] I understand my answers are anonymized for academic evaluation.
  - Anonymous Participant ID generator display (e.g. `AGENT-8492`).
  - Action button: `Proceed to Baseline Assessment`.

### Screen 3: Pre-Test Assessment
- **Purpose**: Establish initial scam-spotting competence baseline before training.
- **Components**:
  - Progress tracker (e.g., Question 1 of 5).
  - Realistic multi-category scam scenario prompts.
  - Multi-choice identification: "Is this message safe, suspicious, or dangerous?".
  - Confidence rating slider (1-5).
  - Action button: `Submit Baseline & Enter City`.

### Screen 4: Isometric City Map
- **Purpose**: Core interactive world exploration.
- **Engine**: Phaser 3 isometric tile canvas embedded in React view.
- **Components**:
  - 5 interactive districts rendered with roads, distinct architecture, and animated markers.
  - Top Floating HUD:
    - Player Anonymous Badge (`AGENT-8492`).
    - Cyber Shield Score (XP / Points).
    - Current Learning Streak (Flame icon in `warning-amber`).
    - Navigation Pills: `City Map`, `My Dashboard`, `Badges`, `Post-Test`.
  - District Hover Tooltips: District name, scam threat level, available scenarios.

### Screen 5: District Exploration
- **Purpose**: Focused view of a specific district when clicked from the city map.
- **5 Districts**:
  1. **Banking District**: Bank HQ, ATM Kiosk, KYC Desk.
  2. **Shopping Marketplace**: Storefronts, POS checkout, UPI/QR counter.
  3. **Employment Centre**: Placement agency, interview room, freelance board.
  4. **Residential Area**: Smart apartment, home router, personal mobile.
  5. **Public Information Centre**: Cyber safety hub, resource library, badge hall.
- **Components**:
  - District overview card in deep slate (`#172A3A`).
  - List of district active buildings and hazard indicators.

### Screen 6: Mission Selection
- **Purpose**: Select active simulation mission or accept adaptive recommendation.
- **Components**:
  - Recommended Next Scenario card (highlighted with `accent-blue` pulse):
    - Example: *"High Priority: You struggled with Bank Impersonation in previous attempt."*
  - Difficulty badge: `Rookie` (Green), `Detective` (Amber), `Cyber Agent` (Coral).
  - Action button: `Start Simulation`.

### Screen 7: Simulated Phone & SMS Interactions
- **Purpose**: Immersive simulation of fraudulent contact without exposing user to real risk.
- **Variants**:
  - **Incoming Phone Call UI**: Full-screen simulated caller ID (e.g. *"SBI Card Fraud Verification Unit - Urgent"*), ring animation, decline/accept action, dynamic speech transcription transcript.
  - **SMS/WhatsApp Chat UI**: Realistic messaging bubble layout, sender header (`VD-HDFCBK`), suspicious link styling, fake urgency text.
  - **QR Code Scanner UI**: Simulated camera viewfinder scanning a merchant QR with hidden payment redirection prompt.

### Screen 8: Decision-Making Screen
- **Purpose**: High-pressure critical decision point.
- **Components**:
  - The immediate simulated dilemma (e.g., caller asking: *"Share the 6-digit OTP to unblock your account within 10 minutes"*).
  - Decision Choice Cards:
    - Choice A: Trust and provide requested detail.
    - Choice B: Refuse and immediately hang up / block.
    - Choice C: Verify through official customer care number in the bank app.
    - Choice D: Ask for caller ID credentials.
  - Action button: `Confirm Action`.

### Screen 9: Learning Feedback & Red Flags
- **Purpose**: Immediate cognitive reinforcement and educational remediation.
- **Components**:
  - Result Banner: `SAFE DECISION! +100 PTS` or `COMPROMISED! -50 PTS`.
  - Red Flag Analysis Breakdown (interactive badges):
    - 🚩 Urgency pressure tactic detected.
    - 🚩 Bank will NEVER ask for full OTP or MPIN.
    - 🚩 Spoofed sender ID (`+91 9...` vs official banking shortcode).
  - "What You Should Do In Real Life" actionable takeaway guide.
  - Adaptive feedback notification: *"The adaptive engine noted this mistake. Similar scenarios will appear to help you master this pattern."*
  - Action button: `Continue Training` or `Return to City`.

### Screen 10: Player Progress Dashboard
- **Purpose**: Gamified learning overview, performance history, and mastery breakdown.
- **Components**:
  - Total Score & Cyber Guardian Rank (Rookie → Scout → Sentinel → Guardian).
  - Category Mastery Bars / Radar:
    - Banking & KYC Security: `65%`
    - Lottery & Prize Phishing: `90%`
    - Recruitment & Job Scams: `40% (Needs Practice)`
    - QR Code & UPI Payments: `85%`
  - Learning Streak Tracker (Consecutive correct answers).
  - Recent activity timeline.

### Screen 11: Achievement & Badge Showcase
- **Purpose**: Motivation and Habitica/Duolingo-inspired accomplishment recognition.
- **Badges**:
  - 🛡️ **Scam Spotter**: Complete your first 3 simulations.
  - 🔐 **OTP Protector**: Successfully reject 5 OTP theft attempts.
  - 🛒 **Safe Shopper**: Detect QR code tampering in Marketplace.
  - 🕵️ **Fraud Detective**: Identify subtle spoofed SMS links.
  - 👑 **Cyber Guardian**: Achieve 85%+ mastery in all 4 categories.

### Screen 12: Post-Test Results & Comparative Delta
- **Purpose**: Academic evaluation measurement (DSN3099 project proof).
- **Components**:
  - Side-by-side assessment comparison:
    - Pre-Test Baseline: `40%`
    - Post-Test Final: `90%`
    - Net Scam Recognition Improvement: `+50%`
  - Category-by-category improvement bars.
  - Downloadable Certificate of Completion / PDF Summary card.

### Screen 13: Admin Analytics Dashboard
- **Purpose**: Academic instructor and research pilot evaluation portal.
- **Components**:
  - Cohort Overview KPI Cards:
    - Total Anonymous Participants.
    - Total Simulated Decisions Made.
    - Average Score Improvement ($\Delta$).
    - Most Frequently Missed Scam Category (e.g. Job Offer Scams: 42% error rate).
  - Aggregated Mastery Distribution Chart.
  - Anonymized Participant Data Table with search/filter.
  - Action button: `Export Anonymized CSV Dataset` (for DSN3099 project report submission).

---

## 3. Reusable Component Library Architecture

```
frontend/src/
├── components/
│   ├── ui/                    # Base Atoms
│   │   ├── Button.tsx         # Primary, secondary, outline, danger
│   │   ├── Card.tsx           # Deep slate elevation container
│   │   ├── Badge.tsx          # Threat level, category, status tags
│   │   ├── ProgressBar.tsx    # Mastery and assessment progress bar
│   │   └── Modal.tsx          # Accessible modal dialog with backdrop
│   ├── game/                  # Phaser & Canvas Bridge
│   │   ├── IsometricCanvas.tsx# Phaser 3 host container & lifecycle
│   │   ├── CityHUD.tsx        # Top floating stats and quick nav
│   │   └── DistrictTooltip.tsx# Canvas hover overlay
│   ├── simulation/            # Scenario Interaction Molecules
│   │   ├── PhoneCallSim.tsx   # Realistic incoming call interface
│   │   ├── SMSChatSim.tsx     # Realistic message thread interface
│   │   ├── QRScannerSim.tsx   # Simulated payment QR scanner
│   │   ├── DecisionCards.tsx  # Interactive multiple-choice grid
│   │   └── RedFlagsList.tsx   # Highlighted red-flag pills with explanations
│   ├── assessment/            # Testing Modules
│   │   ├── QuizQuestion.tsx   # Assessment question with confidence scale
│   │   └── DeltaReport.tsx    # Pre vs. Post delta comparison visualizer
│   └── dashboard/             # Analytics & Gamification
│       ├── MasteryRadar.tsx   # Visual category mastery representation
│       ├── BadgeGrid.tsx      # Earned and locked badges showcase
│       └── AdminCohortStats.tsx# Academic pilot stats and CSV exporter
```

---

*Approved for Implementation — Cyber Scam City*
