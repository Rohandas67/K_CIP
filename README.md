# K-CIP — Karmayogi Competency Intelligence Platform

An AI-powered competency intelligence platform built for India's Official Statistical System (SIH26101). K-CIP maps employee competencies, detects skill gaps and skill decay, generates source-grounded assessments from uploaded material, and verifies practical workplace tasks using the Gemini API.

## Features

- **Competency mapping & skill-gap analysis** — employee and admin dashboards with cadre heatmaps and gap reports
- **Source-grounded quiz generation (RAG)** — upload study material (PDF), and the platform generates quizzes grounded in that source
- **Practical task evaluation** — Gemini evaluates submitted workplace tasks against competency criteria
- **Skill-decay prediction** — tracks how skills degrade over time and flags refresher needs
- **Future-skills forecasting** — recommends emerging skills and personalised courses
- **Training needs analysis (TNA) reports** and training-effectiveness views for admins
- **Role-based access** — employee and admin experiences with Firebase Authentication and Firestore

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS, React Router, Recharts, Framer Motion |
| Backend | Node.js, Express (TypeScript) |
| AI | Google Gemini API (`@google/genai`), server-side only |
| Database / Auth | Firebase Authentication, Cloud Firestore |
| Documents | PDF.js for in-browser PDF text extraction |

## Architecture

```
React SPA (src/)  ──►  Express API (server.ts)  ──►  Gemini API
       │                        │
       └──── Firebase Auth + Firestore (user profiles, competencies, results)
```

The Gemini API key never reaches the browser: all AI calls go through Express endpoints
(`/api/gemini/quiz-generate`, `/api/rag/generate-quiz`, `/api/gemini/evaluate-task`,
`/api/gemini/gap-analysis`, `/api/gemini/decay-predict`, `/api/gemini/future-skills`).

## Getting Started

### Prerequisites
- Node.js 18+
- A Gemini API key ([Google AI Studio](https://aistudio.google.com/apikey))
- (Optional) A Firebase project for Auth + Firestore — the app includes an offline demo fallback

### Setup

```bash
git clone https://github.com/Rohandas67/K_CIP.git
cd K_CIP
npm install
cp .env.example .env   # then fill in GEMINI_API_KEY and Firebase values
npm run dev
```

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the Express + Vite dev server |
| `npm run build` | Production build (frontend + bundled server) |
| `npm start` | Run the production build |
| `npm run lint` | TypeScript type-check (`tsc --noEmit`) |

## Environment Variables

See `.env.example`. `GEMINI_API_KEY` is required for AI features; the `VITE_FIREBASE_*`
values are optional and enable real authentication and persistence.

## Project Structure

```
src/
  pages/        Employee and admin screens (dashboard, assessments, skill gaps, …)
  components/   Reusable UI, charts, layout, auth guards
  services/     API client, Firebase setup, data service
  contexts/     Auth context
  data/         Seed/demo datasets
server.ts       Express API + Gemini integration
firestore.rules Firestore security rules
```

## Author

**Rohan Das** — B.Tech CSE, Dream Institute of Technology (MAKAUT), graduating 2027.
GitHub: [@Rohandas67](https://github.com/Rohandas67)
