# Architecture notes

## Service responsibilities
- `apps/web`: rendering, interaction, WebXR session UI. Do not put secrets in browser code.
- `services/python-ai`: image ingestion and future model inference. Add authentication, quotas, malware scanning, and storage policy before accepting public uploads.
- `services/java-api`: enterprise domain APIs, users/roles, projects, audit records, and integration orchestration.
- PostgreSQL: durable relational data.
- Redis: caching, rate-limit counters, and ephemeral collaboration state (when implemented).

## XR implementation notes
- WebXR immersive sessions require a compatible browser/device and secure context.
- The demo scene currently previews 3D content. The session-start controls are a scaffold; complete renderer session binding and AR hit-test placement before treating it as a functional headset experience.
- For advanced AR tracking and world understanding, evaluate native ARCore/ARKit or a dedicated engine such as Unity/Unreal. Browser AR feature availability varies substantially by platform.
