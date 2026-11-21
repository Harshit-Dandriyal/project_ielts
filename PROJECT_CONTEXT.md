# IELTS Platform — Project Context

## Product

We are building a commercial IELTS preparation SaaS platform.

The goal is to provide a realistic IELTS practice environment combined with AI feedback, band estimates, progress tracking, personalized practice, and paid IELTS courses.

The product should feel like a premium modern EdTech/SaaS platform, not a traditional coaching website.

## Target Users

Primarily IELTS students, initially focused on the Indian market.

## Business Model

Free:
- Diagnostic test
- Limited practice/features

₹500/month:
- IELTS practice platform
- Reading
- Listening
- Writing
- Speaking
- Mock tests
- AI feedback
- Band estimates
- Progress tracking
- Personalized recommendations

₹5,000:
- Complete IELTS course
- Platform access
- Structured lessons
- Mock tests
- AI feedback
- Study plan

₹10,000:
- Premium handholding
- Course
- Platform
- Human mentoring
- Speaking/writing support
- Personalized guidance

## Core Product Loop

Landing page
→ Sign up
→ Diagnostic
→ Student dashboard
→ Practice
→ AI feedback
→ Band estimate
→ Weakness detection
→ Recommended practice
→ Course/subscription

## Core IELTS Modules

1. Reading
2. Listening
3. Writing
4. Speaking

## AI Features

- Writing evaluation
- Speaking evaluation
- AI speaking examiner
- Personalized feedback
- Weakness detection
- Study recommendations
- Band estimation

Important:
AI results must be described as estimates/practice scores, not official IELTS scores.

## Content Strategy

We will create original IELTS-style practice material.

Do NOT build the commercial question bank by copying copyrighted IELTS/Cambridge preparation-book passages, questions, recordings, transcripts, or answer keys.

Authentic IELTS materials can be studied for format/reference, but our commercial content should be original or appropriately licensed.

## Initial Brand

Temporary name:
IELTS Master

This can be changed later.

## Current Pricing

₹500/month
₹5,000 course
₹10,000 premium handholding

## Current Status

Completed:
- Development environment
- Cursor
- Node.js
- npm
- Git
- Next.js application
- GitHub repository
- Initial landing page
- Component architecture
- Design system foundation
- ESLint check
- TypeScript check
- GitHub backup
- Supabase project created

Current stage:
- Supabase integration
- Authentication

## Current Next.js Project

Project path:
C:\project_ielts

Architecture currently uses:
- Next.js
- TypeScript
- Tailwind CSS
- React
- App Router

Landing components:
components/landing/

Reusable UI:
components/ui/

Shared utilities/tokens:
lib/

## Planned Technology Stack

Frontend:
Next.js + TypeScript

Styling:
Tailwind CSS

UI:
Reusable custom components / shadcn-style architecture

Backend/database:
Supabase + PostgreSQL

Authentication:
Supabase Auth

AI:
OpenAI API

File/audio storage:
Cloudflare R2

Background jobs:
Trigger.dev

Payments:
Razorpay initially
Stripe later if international payments are needed

Hosting:
Vercel

Analytics:
PostHog

Error monitoring:
Sentry

TTS:
Evaluate ElevenLabs / OpenAI TTS / Google / Azure based on quality, cost and commercial licensing

## Development Philosophy

Build incrementally.

Do not build the entire application at once.

For every major feature:
1. Plan
2. Implement
3. Test
4. Run lint
5. Run TypeScript checks
6. Test locally
7. Commit to GitHub

Do not add unnecessary dependencies.

Prefer a simple modular architecture over premature microservices.

## Important Product Architecture

Build one reusable IELTS test/exam engine instead of separate duplicated engines for every module.

Eventually support:
- question types
- sections
- timers
- answer persistence
- navigation
- submissions
- scoring
- review
- results

## Future Major Stages

1. Supabase integration
2. Authentication
3. Student dashboard
4. Reusable exam engine
5. Reading
6. Listening
7. Writing + AI
8. Speaking
9. Band/progress system
10. Adaptive/personalized practice
11. Courses
12. Subscriptions/payments
13. Admin/content management
14. Analytics
15. Security
16. Beta launch
17. Public launch