# Phishguard Multi-Service App

This repository contains a minimal three-service setup:

- `services/detector` (Python FastAPI)
- `services/ingestor` (Node.js)
- `services/ui` (Python Flask)

## Quick start

1. Create a local env file:

   ```bash
   cp .env.example .env
   ```

2. Build and run everything with Docker Compose:

   ```bash
   docker compose up --build
   ```

## Service endpoints

- Detector: http://localhost:8000/
- Ingestor: http://localhost:3000/
- UI: http://localhost:5000/

Each service responds with a small JSON payload to confirm it is running.
