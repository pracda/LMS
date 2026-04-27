# MVP Blueprint

## 1) Product Scope (Locked)

### Roles
- Student
- Trainer
- Admin

### In scope
- Email/password authentication with JWT
- Course hierarchy: Subject -> Topic -> Module -> Lesson
- Lesson types: rich text + YouTube URL embed
- Quiz engine: MCQ, true/false, short answer (auto-graded where deterministic)
- Student progress tracking
- XP points for engagement
- Context-aware lesson chatbot (OpenAI API)

### Out of scope (Phase 2+)
- Master Admin
- Payments/subscriptions
- File upload/storage (PDF/video)
- Timed quizzes/randomization
- Assignments/manual grading
- Social login
- Multi-tenant architecture
- Multilingual content UI

## 2) Suggested Monorepo Layout

```text
/
  frontend/               # Angular app (mobile-first)
  backend/                # Spring Boot modular monolith
  infra/
    docker/
      docker-compose.dev.yml
  docs/
  .github/workflows/
```

## 3) Backend Module Boundaries (single deployable)

- `auth` - registration/login, JWT issuance/validation
- `users` - profile, role mapping, admin user management
- `content` - subjects/topics/modules/lessons + publish workflow
- `quiz` - questions, attempts, scoring
- `progress` - completion, xp, mastery summary
- `ai` - lesson-context chat orchestration + prompt templates

All modules share one PostgreSQL database in MVP with schema-per-domain naming conventions.

## 4) Delivery Milestones

### Milestone 1 (Week 1-2)
- Project scaffolding (Angular + Spring Boot)
- Auth + role guard skeleton
- PostgreSQL integration + migrations
- CI checks running on every PR

### Milestone 2 (Week 3-4)
- Content authoring (trainer)
- Course navigation (student)
- Quiz authoring + attempts + scoring
- Unit + integration coverage for core flows

### Milestone 3 (Week 5-6)
- AI lesson chatbot
- XP points and student dashboard summary
- Dev/prod deploy stabilization

### Milestone 4 (Week 7-8)
- Security hardening
- Monitoring/logging baseline
- UAT + MVP release checklist

## 5) Non-functional Baseline

- HTTPS-only environments
- BCrypt password hashing
- JWT expiry + refresh strategy
- Input validation + centralized exception handling
- Structured logs + request tracing ID
- Backups enabled on managed PostgreSQL service
