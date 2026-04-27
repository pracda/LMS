# LMS MVP (Angular + Spring Boot + PostgreSQL)

This repository contains the production-like MVP foundation for a subscription-based AI-assisted learning platform.

## Locked MVP Scope

- Roles: Student, Trainer, Admin
- Content: Text lessons + YouTube embeds
- Assessment: Quizzes only (auto-graded)
- AI: Lesson chatbot only
- Payments: Phase 2
- Architecture: Modular monolith first, microservices later
- DB: PostgreSQL only
- Environments: `dev` and `prod`
- CI/CD: GitHub Actions + auto-deploy on merge to `main`

See details in:

- `docs/mvp-blueprint.md`
- `docs/architecture.md`
- `docs/cicd-and-deploy.md`

## Repo Strategy (start day 1)

- Trunk-based development
- Short-lived feature branches
- Required checks: unit + integration tests

## Initial Delivery Plan (1-2 months)

1. Foundation (auth, users, course content, quiz baseline)
2. AI lesson chatbot
3. XP progression
4. Hardening, observability, rollout checks
