# Local Microservices Network (React + Java 21 + Kafka KRaft + Postgres)

Dev / Prod ready Docker Compose setup.

| Service     | Technology                    | Dev Port | Role                                      |
|-------------|-------------------------------|----------|-------------------------------------------|
| **frontend**| React (Vite) + Nginx          | 3000     | Service A – UI                            |
| **backend** | Java 21 + Spring Boot + Maven | 8080     | Service B – main API + DB + Kafka producer|
| **metrics** | Java 21 + Spring Boot + Maven | 8081     | Service C – tooling & metrics             |
| **postgres**| PostgreSQL 16                 | 5433     | Service D – database                      |
| **kafka**   | Confluent Kafka (KRaft)       | 9092     | Message broker (no ZooKeeper)             |

## Architecture

```
Browser
   │
   ▼
Frontend (:3000)
   │
   ▼
Backend (:8080) ──► PostgreSQL
   │
   └── produces ──► Kafka ──► Metrics (:8081)
```

## Project layout

```
├── docker-compose.yml          # base (common)
├── docker-compose.dev.yml      # development overrides
├── docker-compose.prod.yml     # production-like overrides
├── .env.dev
├── .env.prod
├── backend/
│   └── src/main/resources/
│       ├── application.yml
│       ├── application-dev.yml
│       ├── application-prod.yml
│       └── application-docker.yml
├── metrics/   (same pattern)
└── frontend/
```

## How to run

### Development (recommended for daily work)

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml --env-file .env.dev up --build
```

- Frontend → http://localhost:3000
- Backend  → http://localhost:8080
- Metrics  → http://localhost:8081
- Postgres → localhost:5433
- Kafka    → localhost:9092

### Production-like

```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml --env-file .env.prod up --build -d
```

### Stop

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml down
# or
docker compose -f docker-compose.yml -f docker-compose.prod.yml down
```

Clean everything (including DB volume):

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml down -v
```

## Spring profiles

| Profile combination     | When used                          |
|-------------------------|------------------------------------|
| `dev,docker`            | Running inside Docker in Dev       |
| `prod,docker`           | Running inside Docker in Prod      |
| `dev` only              | Running Java locally (no Docker)   |

## Useful commands

```bash
# Shell into backend
docker compose exec backend sh

# Logs
docker compose -f docker-compose.yml -f docker-compose.dev.yml logs -f backend

# Rebuild only one service
docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build backend
```

## Next steps you might want

- Add an API Gateway
- Add Prometheus + Grafana
- Turn the Java projects into a multi-module Maven parent
- Add authentication (Keycloak / Spring Security)
- CI pipeline that builds images and pushes to a registry
