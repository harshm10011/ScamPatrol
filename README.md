# ScamPatrol 🛡️
> **Spot Scams. Slay Scams.** — Citizen Cyber Defense Serious Game & Threat Intelligence Platform

ScamPatrol is an interactive gamified cybersecurity platform designed to train reflexes against modern social engineering threats, predatory financial scams, and digital extortion vectors.

---

## ⚡ Key Features

- **🎮 Interactive 5-District City World:** Explore Banking, Shopping, Employment, Residential, and Public Info districts with real-world scam simulations (SMS phishing, fake phone calls, QR code traps).
- **📚 Scam Intelligence Library:** 12 in-depth threat dossiers detailing attack anatomy, victim psychological triggers, red flags, and verified helpline protocols (1930 Golden Hour freeze).
- **🎯 3-Tier Diagnostic Quiz:** 15 multi-level questions spanning `ROOKIE (Level 1)`, `INTERMEDIATE (Level 2)`, and `DETECTIVE PRO (Level 3)` with real-time feedback and category breakdowns.
- **🏆 LIVE Global Leaderboard:** Real-time ranking podium showcasing top registered citizen defenders by XP score, streaks, and missions completed (strictly excludes guest accounts).
- **🔒 Secure Profile & Admin Portal:** User registration, avatars, session persistence across devices, and a protected research analytics dashboard with CSV data export.

---

## 🚀 Quick Start

### 1. Backend Setup
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Production Build
```bash
cd frontend
npm run build
npm run preview
```

---

## 🌐 Deployment (Vercel)
1. Push repository to GitHub.
2. Import project in Vercel.
3. Set root directory to `frontend`.
4. Build command: `npm run build`.
5. Output directory: `dist`.
