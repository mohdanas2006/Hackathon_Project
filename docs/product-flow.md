# ABTalks Product Flow

ABTalks is a mobile-first redesign prototype for a 60-day student coding challenge. The current implementation is a React 19 application built with Vite and React Router. Its student examples use mock data; the repository README explicitly notes that the prototype has no backend or authentication.

## Main routes

| Route | Purpose | What to review |
| --- | --- | --- |
| `/` | Landing page | Challenge proposition, tracks, how-it-works, benefits, and proof-of-work preview |
| `/dashboard` | Student dashboard | Streak, progress, activity, and dashboard state previews |
| `/day/12` | Daily challenge detail | Day task, checklist, tips, and proof submission experience |

## Typical student journey

1. A student visits the landing page and reviews the 60-day challenge.
2. The dashboard presents a sample progress overview, including streak and completion context.
3. The student opens a daily challenge such as Day 12.
4. The daily challenge page presents the task, checklist, tips, and proof-submission UI.
5. The prototype demonstrates how a student's work could be presented as proof of work.

## Dashboard preview states

The dashboard includes state previews for:

- Active streak
- First day / zero streak
- Missed day
- Empty profile

These are demonstration states, not server-persisted student records.

## Current prototype boundaries

- Student content is mock data.
- Authentication and a production backend are not included.
- Challenge completion and proof submission should be treated as prototype interactions unless a connected service is added.
- The README and AI usage log describe the currently verified routes; update these docs when route behaviour changes.
