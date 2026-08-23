#!/usr/bin/env sh
set -eu

kubectl delete -f infra/frontend/k8s --ignore-not-found
kubectl delete -f infra/backend/k8s/deployment.yaml --ignore-not-found
kubectl delete -f infra/backend/k8s/service.yaml --ignore-not-found
# Namespace last: a directory delete would remove it before service.yaml.
kubectl delete -f infra/backend/k8s/namespace.yaml --ignore-not-found
