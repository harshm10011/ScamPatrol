#!/usr/bin/env bash
set -e

echo "=========================================================="
echo "          STARTING CYBER SCAM CITY FULL STACK            "
echo "=========================================================="

export PATH="/usr/local/bin:/opt/homebrew/bin:$PATH"

# 1. Start FastAPI Backend
echo "[1/2] Starting FastAPI Backend on http://localhost:8000..."
cd backend
PYTHONPATH=. venv/bin/uvicorn app.main:app --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!
cd ..

# 2. Start Vite Frontend
echo "[2/2] Starting React Frontend on http://localhost:5173..."
cd frontend
npm run dev -- --host 0.0.0.0 --port 5173 &
FRONTEND_PID=$!
cd ..

echo ""
echo "=========================================================="
echo "Cyber Scam City is LIVE:"
echo "• Game Interface:      http://localhost:5173"
echo "• Backend Swagger API: http://localhost:8000/docs"
echo "=========================================================="

trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null" EXIT
wait
