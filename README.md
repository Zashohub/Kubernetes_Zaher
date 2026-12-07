# Kubernetes Local Cluster Deployment (`Kubernetes_Zaher`)

- **Student Name:** Zaher Khan
- **GitHub Repository:** https://github.com
- **Orchestration Platform:** Local Kubernetes Cluster via Minikube (`--driver=docker`)

## Architecture & Implementation Summary
1. **Minikube Cluster Setup:** Provisioned single-node Kubernetes cluster (`minikube`) and built local Docker images (`zaherkhan/k8s-backend:v1` & `zaherkhan/k8s-frontend:v1`) inside Minikube's Docker daemon.
2. **Backend Tier (`k8s/backend.yaml`):** Deployed 2 replicas of the Flask REST API (`backend-deployment`) exposed internally via a `ClusterIP` Service (`backend-service` on port `5000`).
3. **Frontend Tier (`k8s/frontend.yaml`):** Deployed 2 replicas of the Express web interface (`frontend-deployment`) routed via Kubernetes internal DNS (`http://backend-service:5000/submit`) and exposed externally via `NodePort` (`frontend-service` on port `30080`).
