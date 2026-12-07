# Decoupled Full-Stack Microservices Orchestration on Local Kubernetes (Minikube)

- **Student Name:** Zaher Khan
- **GitHub Repository:** https://github.com
- **Orchestration Platform:** Local Kubernetes Cluster via Minikube (`--driver=docker`)
- **Application Stack:** Python Flask REST API (`port 5000`) & Node.js Express Frontend (`port 3000`)

---

## 1. Architectural Overview & C1-Level Technical Explanation

In this DevOps assessment, a containerized two-tier full-stack application—comprising an **Express/Node.js frontend** and a **Flask/Python REST API backend**—was architected, deployed, and validated on a local single-node Kubernetes cluster provisioned via **Minikube**. Rather than relying on imperative container execution, the architecture leverages declarative Kubernetes `Deployment` and `Service` YAML manifests to enforce desired-state reconciliation, horizontal pod replication, internal DNS service discovery, and controlled external browser ingress.

* **Cluster Initialization & Local Image Daemon Integration:** A local Kubernetes control plane was initialized using Minikube with the Docker driver (`minikube start --driver=docker`). By binding the shell's Docker CLI context directly to Minikube's internal container runtime (`eval $(minikube docker-env)`), custom container images (`zaherkhan/k8s-backend:v1` and `zaherkhan/k8s-frontend:v1`) were built locally inside the cluster node, eliminating external registry latency and preventing `ImagePullBackOff` errors via `imagePullPolicy: Never`.
* **Backend Microservice Tier (`k8s/backend.yaml`):** The Flask API tier was orchestrated via a Kubernetes `Deployment` (`backend-deployment`) maintaining two replicated pods on container port `5000`. Network isolation was enforced by exposing these pods exclusively through an internal `ClusterIP` Service (`backend-service`), establishing a stable internal DNS endpoint (`http://backend-service:5000`) shielded from direct external traffic.
* **Frontend Presentation Tier (`k8s/frontend.yaml`):** The Express frontend was deployed via a separate `Deployment` (`frontend-deployment`) running two replicated pods on port `3000`. Service discovery was cleanly decoupled from ephemeral pod IP addresses by injecting `BACKEND_URL=http://backend-service:5000/submit` as an environment variable. External user access was provisioned through a `NodePort` Service (`frontend-service`) mapping port `3000` to external `nodePort: 30080`.
* **End-to-End Validation:** Applying all manifests declaratively (`kubectl apply -f k8s/`) scheduled four healthy pods (`2/2` backend and `2/2` frontend replicas). Exposing the frontend via `minikube service frontend-service --url` confirmed seamless browser access and verified that form submissions routed accurately across Kubernetes internal DNS to the Flask backend pods.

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
└── README.md                 # C1-level architectural overview & deployment documentation
```
