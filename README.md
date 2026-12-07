# Decoupled Full-Stack Microservices Orchestration on Local Kubernetes (Minikube)

- **Author:** Zaher Khan
- **Repository:** `https://github.com`
- **Container Orchestrator:** Kubernetes (Minikube via Docker Driver)
- **Application Stack:** Python Flask REST API (`port 5000`) & Node.js Express Frontend (`port 3000`)

---

## 1. Architectural Overview & System Design

This repository contains the complete source code, Dockerfiles, declarative Kubernetes YAML manifests, and technical documentation for deploying a containerized two-tier web application onto a local single-node Kubernetes cluster provisioned via **Minikube**.

* **Backend Tier (`k8s/backend.yaml`):** Orchestrates two replicated pods of the Python Flask REST API (`backend-deployment`) built from `zaherkhan/k8s-backend:v1`. Traffic is routed internally via a `ClusterIP` Service (`backend-service` on port `5000`), isolating the API tier from direct external exposure while providing stable Kubernetes internal DNS resolution.
* **Frontend Tier (`k8s/frontend.yaml`):** Orchestrates two replicated pods of the Node.js Express web interface (`frontend-deployment`) built from `zaherkhan/k8s-frontend:v1`. The deployment injects `BACKEND_URL=http://backend-service:5000/submit` as an environment variable, decoupling service discovery from ephemeral pod IP addresses. External browser ingress is exposed through a `NodePort` Service (`frontend-service` mapping port `3000` to external `nodePort: 30080`).

---

## 2. Repository Structure

```text
Kubernetes_Zaher/
├── backend/                  # Python Flask REST API source code & Dockerfile
├── frontend/                 # Node.js Express web interface source code & Dockerfile
├── k8s/
│   ├── backend.yaml          # Flask Backend Deployment (2 replicas) & ClusterIP Service
│   └── frontend.yaml         # Express Frontend Deployment (2 replicas) & NodePort Service
├── Kubernetes_Zaher.docx     # Complete C1-level technical report with verification screenshots
└── README.md                 # Project architecture and deployment documentation
```

---

## 3. Quick-Start Deployment Commands

```bash
# 1. Start Minikube cluster & configure local Docker daemon
minikube start --driver=docker
eval \$(minikube docker-env)

# 2. Build container images directly inside Minikube
docker build -t zaherkhan/k8s-backend:v1 ./backend
docker build -t zaherkhan/k8s-frontend:v1 ./frontend

# 3. Apply declarative Kubernetes manifests
kubectl apply -f k8s/backend.yaml
kubectl apply -f k8s/frontend.yaml

# 4. Verify Pods, Deployments & Services, then expose Frontend URL
kubectl get deployments,pods,services -o wide
minikube service frontend-service --url
```
