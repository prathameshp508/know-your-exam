# Know Your Exam

**AI Exam Intelligence Platform — CDS first**

Know Your Exam is a web platform designed to help students decide **what to study next** by combining exam-pattern intelligence with personal performance.

## Core experience

- Exam Intelligence
- CDS Previous Papers
- Adaptive Mock Tests
- Performance Analytics
- AI Tutor foundation
- Personalized Study Plan
- Question ingestion + validation
- Admin content operations
- Supabase-ready authentication and database layer
- Responsive premium UI
- Dark / Light mode

## Product idea

Instead of only showing a student their score, the platform connects:

**Historical exam signals + student performance → priority → next action**

The goal is to make preparation more focused and measurable.

## Tech stack

- Next.js 15
- React
- TypeScript
- Supabase / PostgreSQL
- CSS design system
- API routes

## Run locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Environment

Copy `.env.example` to `.env.local` and add your Supabase credentials when database/auth features are enabled.

## Important

The current repository contains prototype/demo data in several screens. Before production launch, replace demo content with validated exam data and connect the persistence layer.

## Content pipeline

```text
Paper PDF
   ↓
Page rendering
   ↓
Vision transcription
   ↓
Structured JSON
   ↓
Validation / QA
   ↓
PostgreSQL
   ↓
Exam Intelligence
   ↓
Personalized practice
```

## Project structure

```text
app/
  dashboard/
  intelligence/
  mock-tests/
  previous-papers/
  ai-tutor/
  study-plan/
  performance/
  admin/
  login/
  api/

components/
lib/
supabase/
```

## Subscription model

Subscription revenue can be reinvested into:

- AI and infrastructure
- Exam-data acquisition and validation
- Adaptive testing
- Intelligence algorithms
- Human content QA
- Security and reliability
- Expansion into additional competitive exams

## License

Add your preferred license before making the repository public.
