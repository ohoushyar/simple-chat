#!/usr/bin/env sh
set -eu

docker build -t simple-chat-backend:local ./backend
docker build -t simple-chat-backend-nginx:local ./backend/nginx
docker build -t simple-chat-frontend:local .

# Apply namespace first; a directory apply is alphabetical and would
# send deployment.yaml before namespace.yaml.
kubectl apply -f infra/backend/k8s/namespace.yaml
kubectl apply -f infra/backend/k8s/deployment.yaml
kubectl apply -f infra/backend/k8s/service.yaml
kubectl apply -f infra/frontend/k8s

kubectl wait --for=condition=available --timeout=180s deployment/backend -n simple-chat
kubectl wait --for=condition=available --timeout=180s deployment/frontend -n simple-chat

kubectl port-forward -n simple-chat svc/frontend 8080:80
