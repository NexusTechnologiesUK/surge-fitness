# ⚡ Surge Fitness

A homepage for a strength & conditioning gym, built around a working AI booking assistant instead of a static "book now" form.

**Live demo:** [add your Vercel URL here]

---

## Core functionality

- **Live weekly class schedule** — pulled from a backend API endpoint (`/api/classes`), filterable by training goal (Strength, Weight loss, Mobility).
- **Coach — an AI booking assistant** — walks a visitor through a short flow (goal → preferred time of day) and returns a matching class from the real schedule, with a working "Confirm booking" step.
- **Trainer profiles** and a **testimonials section** for social proof.
- **Working newsletter signup** with its own confirmation state.
- **Fully responsive**, with hover states and transitions throughout.

## Role of AI

Coach is built as a booking agent, not a Q&A chatbot: it takes a goal and a time preference, searches the live class data, and returns a specific, bookable result — the same shape of task a real scheduling assistant would need to do. It currently runs on simple rule-based matching so it works instantly with no API cost, and is structured so the matching logic can be swapped for a full LLM-backed agent later without changing the surrounding UI.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React + Vite |
| Backend | Node.js serverless functions (Vercel) |
| Hosting | Vercel |
| Styling | Hand-written CSS, custom properties, hover/transition states |

## Running locally

```bash
npm install
npm run dev
```
