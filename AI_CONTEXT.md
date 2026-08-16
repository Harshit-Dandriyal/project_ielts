# AI Coding Context — IELTS Platform

You are working on a commercial IELTS preparation SaaS.

## Product Goal

Build a premium IELTS preparation platform with:
- realistic practice
- mock exams
- AI Writing feedback
- AI Speaking evaluation
- band estimates
- personalized learning
- courses
- subscriptions
- premium mentoring

## Current Stack

- Next.js
- TypeScript
- React
- Tailwind CSS
- Supabase
- PostgreSQL

Planned:
- OpenAI
- Cloudflare R2
- Trigger.dev
- Razorpay
- PostHog
- Sentry
- Vercel

## Current Project Structure

app/
components/
  landing/
  ui/
lib/

## Coding Rules

1. Use TypeScript.
2. Prefer clean, modular components.
3. Do not create unnecessarily large files.
4. Reuse components from components/ui.
5. Keep business logic separate from UI where practical.
6. Do not add dependencies unless there is a clear reason.
7. Do not introduce microservices.
8. Do not modify unrelated files.
9. Before major changes, explain the plan.
10. After implementation:
   - run lint
   - run TypeScript checks
   - test locally
11. Do not expose secrets.
12. Never commit .env.local.
13. Do not use service-role API keys in browser/client code.
14. Use server-side operations for sensitive operations.
15. Follow the project's ROADMAP.md and PROJECT_CONTEXT.md.

## Product Rules

- AI band results are estimates, not official IELTS scores.
- Commercial IELTS content must be original or properly licensed.
- Do not copy copyrighted Cambridge/IELTS test content into the database.
- Avoid implying affiliation with IELTS, Cambridge, British Council, or IDP.

## Architecture Rules

Build reusable systems.

For IELTS exams, create one reusable exam engine instead of separate duplicated implementations.

For future AI evaluation:
- use structured outputs
- validate AI responses
- save evaluation results
- make prompts versionable
- handle AI failures gracefully

## Development Method

Work one feature at a time.

Preferred flow:

PLAN
→ IMPLEMENT
→ TEST
→ LINT
→ TYPESCRIPT
→ LOCAL CHECK
→ GIT COMMIT
→ GIT PUSH

Never attempt to build the whole platform in one prompt.