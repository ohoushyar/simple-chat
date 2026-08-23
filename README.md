# simple-chat

A React UI that sends a name over WebSocket to a FastAPI backend, which streams back a personalized hello and a random quote.

## Prerequisites

- Node.js
- Python 3.10+

## Run the backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

The API listens at `http://localhost:8000` (`GET /health`, WebSocket `/ws/greet`). In development, Vite proxies `/ws` so the UI uses a same-origin socket.

## Run the frontend

In a second terminal, from the project root:

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173), enter a name, and click **Greet me**.
