# LMS MVP (Angular + Spring Boot + PostgreSQL)

Production-like starter for the locked MVP:

- Roles: Student, Trainer, Admin
- Content: text + YouTube embeds
- Assessment: quizzes only
- AI: lesson chatbot only
- Payments/uploads: phase 2

## Repository Layout

```text
backend/                  # Spring Boot modular monolith
frontend/                 # Angular web app
infra/docker/             # local docker-compose stack
docs/                     # product and architecture docs
.github/workflows/        # CI pipelines
```

## Quick Start (local)

### 1) Run with Docker

```bash
docker compose -f infra/docker/docker-compose.dev.yml up --build
```

Services:
- Frontend: http://localhost:4200
- Backend: http://localhost:8080/api/v1/health
- PostgreSQL: localhost:5432

### 2) Run backend directly

```bash
cd backend
mvn spring-boot:run
```

### 3) Run frontend directly

```bash
cd frontend
npm install
npm run start
```

## CI/CD

GitHub Actions runs on pull requests and on pushes to `main`:

- Backend tests (`mvn test`)
- Frontend install + build (`npm install`, `npm run build`)

## Architecture & Plan Docs

- `docs/mvp-blueprint.md`
- `docs/architecture.md`
- `docs/cicd-and-deploy.md`
