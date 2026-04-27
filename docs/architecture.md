# Architecture Overview (MVP)

## High-level

- Frontend: Angular SPA on Vercel
- Backend: Spring Boot modular monolith on Render
- Database: PostgreSQL on Neon
- AI: OpenAI API (chatbot per lesson context)

## Runtime Flow

1. User logs in via email/password.
2. Backend authenticates and issues JWT.
3. Frontend calls protected endpoints with bearer token.
4. Lesson page loads text + embedded YouTube.
5. Student opens chatbot; backend injects lesson context into prompt and calls OpenAI.
6. Progress/XP updates are persisted on lesson/quiz events.

## MVP Data Model (initial)

- `users`
- `roles`
- `user_roles`
- `subjects`
- `topics`
- `modules`
- `lessons`
- `quizzes`
- `quiz_questions`
- `quiz_attempts`
- `quiz_attempt_answers`
- `progress_records`
- `xp_events`

## Security Controls

- Spring Security with stateless JWT auth
- Role-based access control at endpoint and service layer
- BCrypt password encoding
- CORS restricted to frontend domain(s)
- Secrets in environment variables only

## Migration Path to Microservices (post-MVP)

Split by module in this order when needed:
1. AI service
2. Quiz/Assessment service
3. Content service
4. Auth/User service
