# CI/CD and Deployment Plan (Free Tier)

## 1) Branching and Environments

- Branching: trunk-based
- Environments: `dev`, `prod`
- Merge to `main` => automatic production deployment

## 2) GitHub Actions Pipelines

### PR pipeline
Run on pull requests:
- Backend unit tests
- Backend integration tests
- Frontend lint + unit tests

### Main pipeline
Run on push to `main`:
- Re-run tests
- Build frontend
- Build backend artifact/container
- Trigger deploy hooks for Render and Vercel

## 3) Deployment Targets

- Frontend: Vercel project connected to GitHub
- Backend: Render web service (Docker or native Java build)
- Database: Neon PostgreSQL

## 4) Environment Variables

### Backend
- `SPRING_PROFILES_ACTIVE`
- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`
- `JWT_SECRET`
- `OPENAI_API_KEY`
- `FRONTEND_ORIGIN`

### Frontend
- `API_BASE_URL`

## 5) Quality Gates

Required before merge:
- Unit tests pass
- Integration tests pass
- No critical security warnings in dependency scan

## 6) Cost and Free-tier Notes

- Render free instances can sleep; cold starts are expected.
- Neon free tier has storage/compute limits.
- Vercel hobby tier is enough for MVP traffic.
