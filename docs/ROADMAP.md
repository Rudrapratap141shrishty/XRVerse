# Product roadmap

## Phase 1 — Foundation
- [x] React + Three.js 3D scene
- [x] FastAPI service and health endpoint
- [x] Spring Boot service and health endpoint
- [x] PostgreSQL/Redis local infrastructure
- [x] Starter CI

## Phase 2 — Device-tested XR
- [ ] Bind WebXR sessions to the Three.js renderer
- [ ] VR locomotion, controller input, comfort settings
- [ ] AR hit-test and object placement on supported devices
- [ ] Device/browser compatibility matrix

## Phase 3 — AI
- [ ] Choose a bounded use case (e.g. equipment identification)
- [ ] Select and evaluate a model; document dataset provenance
- [ ] Add inference endpoint, confidence thresholds, and human review
- [ ] Benchmark latency, accuracy, and device constraints

## Phase 4 — Industry productization
- [ ] OAuth2/OIDC and RBAC
- [ ] Multi-tenant data model and audit trail
- [ ] WebSocket multi-user collaboration
- [ ] Observability, security testing, backups, load testing
- [ ] Deploy to a managed cloud environment
