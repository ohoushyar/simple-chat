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

## Deploy local

Requires Docker, `kubectl`, and a running Kubernetes cluster (Docker Desktop, kind, minikube, or k3d).

```bash
npm run deploy:local
```

That builds the images, applies the manifests, and port-forwards the frontend. Leave it running; Ctrl+C stops the forward (the cluster resources stay up). On kind, minikube, or k3d, load the images into the cluster before deploy.

## Access local

Both Services are ClusterIP on port 80, so they are only reachable inside the cluster. `deploy:local` forwards the **frontend** Service to your machine:

Open [http://localhost:8080](http://localhost:8080), enter a name, and click **Greet me**.

```
localhost:8080  →  frontend Service :80  →  frontend nginx
                     /         → SPA
                     /ws/greet → backend Service :80 → nginx sidecar → uvicorn :8000
```

The UI uses a same-origin WebSocket (`ws://localhost:8080/ws/greet`). You do not port-forward or open the backend; frontend nginx proxies `/ws/` to it inside the cluster.

If you stopped the forward but the cluster is still up:

```bash
kubectl port-forward -n simple-chat svc/frontend 8080:80
```

## Tear-down local

```bash
npm run teardown:local
```

This deletes the frontend, then the backend (including the `simple-chat` namespace).
