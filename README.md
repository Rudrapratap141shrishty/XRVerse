# XRVerse — VR & AR Industry Starter Platform

XRVerse is an extensible starter project for browser-based immersive experiences, AI-assisted computer vision, and enterprise APIs.

## What is included
- **Web client:** React + TypeScript + Three.js scene with a basic 3D environment and WebXR entry points.
- **Python AI service:** FastAPI endpoints for health checks and image-analysis scaffolding using OpenCV (optional dependency).
- **Java enterprise service:** Spring Boot REST API with Maven.
- **Infrastructure:** PostgreSQL, Redis, Docker Compose, environment template.
- **Quality:** Python tests, Java test scaffold, GitHub Actions CI starter.

> This is a runnable foundation, not a finished headset-grade product. WebXR support depends on the browser, device, HTTPS/localhost, and compatible VR/AR hardware. Camera-based AR requires camera permission and device/browser support. Real object recognition, SLAM, persistent anchors, multi-user synchronization, authentication, and production security need implementation and testing for your target hardware and use case.

## Architecture

```text
                 ┌────────────────────────────┐
                 │ React + Three.js + WebXR   │
                 │ VR scene / AR entry point  │
                 └──────────────┬─────────────┘
                                │ REST / WebSocket (future)
                 ┌──────────────┴─────────────┐
                 │       API Gateway          │
                 └──────────┬─────────┬───────┘
                            │         │
                  ┌─────────▼───┐ ┌───▼────────────┐
                  │ Python      │ │ Java Spring   │
                  │ FastAPI + AI│ │ Boot service  │
                  └──────┬──────┘ └────┬───────────┘
                         │             │
                    ┌────▼─────────────▼───┐
                    │ PostgreSQL + Redis   │
                    └──────────────────────┘
```

## Prerequisites
- Git
- Node.js 20+ and npm
- Python 3.11+
- Java 21+
- Maven 3.9+
- Docker Desktop (recommended)

## 1. Configure environment
Copy `.env.example` to `.env`. Change passwords/secrets before exposing anything beyond localhost.

## 2. Start infrastructure
```bash
docker compose up -d postgres redis
```

## 3. Start Python AI service
Windows PowerShell:
```powershell
cd services/python-ai
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```
Open http://127.0.0.1:8000/docs

## 4. Start Java service
In another terminal:
```bash
cd services/java-api
mvn spring-boot:run
```
Open http://localhost:8081/api/health

## 5. Start web client
In another terminal:
```bash
cd apps/web
npm install
npm run dev
```
Open the localhost URL printed by Vite.

## 6. Run tests
Python:
```bash
cd services/python-ai
pytest
```
Java:
```bash
cd services/java-api
mvn test
```
Web:
```bash
cd apps/web
npm run build
```

## Project structure
```text
XRVerse/
├── apps/web/                 # React + Three.js + WebXR client
├── services/python-ai/       # FastAPI + computer-vision service
├── services/java-api/        # Spring Boot enterprise API
├── infra/                    # Docker and database initialization
├── docs/                     # Architecture and roadmap
├── .github/workflows/        # CI workflow
├── .env.example
└── docker-compose.yml
```

## Industry development roadmap
1. **MVP:** 3D scene, VR session entry, API health, project metadata.
2. **AR prototype:** Add a device-tested hit-test flow, surface placement, and camera permissions.
3. **Computer vision:** Implement object detection with a selected model and evaluate precision/latency on target devices.
4. **Enterprise:** Add OAuth2/OIDC, role-based access, audit logs, tenant isolation, API versioning, and rate limits.
5. **Collaboration:** Add WebSocket state sync, presence, shared sessions, and conflict handling.
6. **Production:** Add observability, backups, load tests, threat modelling, device compatibility tests, and deployment automation.

## Important security notes
- Never commit `.env`, credentials, tokens, or private model weights.
- Use HTTPS for deployed camera and immersive-device features.
- Validate and limit uploaded file size/type; scan uploads before processing.
- Configure CORS to exact trusted origins before production.
- Use managed secrets and least-privilege database accounts in deployment.
