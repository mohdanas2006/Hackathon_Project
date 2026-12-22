# ABTalks Redesign

A polished, mobile-first redesign of **ABTalks** — a 60-day coding challenge platform for students. Built for the ABTalks Hackathon (Problem Statement 1).

## Routes

| Route | Description |
|-------|-------------|
| `/` | Landing page with tracks, how-it-works, benefits, proof-of-work preview |
| `/dashboard` | Student dashboard with streak, progress, activity, and state previews |
| `/day/12` | Day 12 challenge with checklist, tips, proof submission |

## Tech Stack

- React 19 + Vite 6
- React Router 7
- Tailwind CSS 4
- Mock data (no backend/auth)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) and test at 390px mobile viewport.

## Mock Student

- **Name:** Anas
- **Day:** 12 of 60
- **Streak:** 11 days
- **Achievement:** Consistency Starter
- **Today's task:** Build a responsive portfolio section

## Dashboard States

Use the state tabs on `/dashboard` to preview:
- Active streak
- First day (0 streak)
- Missed day
- Empty profile

## Build

```bash
npm run build
npm run preview
```
https://hackathon-project-two-iota.vercel.app/

## Additional Project Documentation

- [Product flow and route overview](docs/product-flow.md)
- [Responsive, route, and accessibility QA checklist](docs/quality-checklist.md)
- [Local development guide](docs/development.md)

GitHub Actions runs the Vite production build on pushes and pull requests to `main`.
