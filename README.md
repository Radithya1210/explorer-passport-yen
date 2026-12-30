# Young Explorers Network (YEN)

Young Explorers Network is a student community platform for discovering and completing missions, earning points and digital stamps, and connecting with teams across schools.

## Live demo

[youngexplorersnetwork.raddyypp.my.id](https://youngexplorersnetwork.raddyypp.my.id/)

## Features

- A home page with the hero, **Learning beyond boundaries** cards, missions, team rankings, information about YEN, and daily phrase cards.
- Mission cards with a category, difficulty, points, estimated time, location, and completion status. The home page initially shows three missions and can expand to show the full list.
- Mission detail pages with objectives, cultural context, interactive work steps, an optional reflection, and mission completion.
- A digital passport with explorer profile information, points, category progress, and an earned stamp collection.
- Team rankings and a join flow. Visitors without a profile can create one through the profile setup form.
- Daily phrase cards with previous and next controls, swipe navigation, text-to-speech, and a learned status.
- English (US) by default, with Indonesian available from the language control.
- Responsive layouts, a floating navigation bar, smooth scrolling, and an offline status notice.

## Routes

| Path | Page or section |
| --- | --- |
| `/` or `/home` | Home page and hero section |
| `/missions` | Home page, scrolled to the mission section |
| `/missions/:id` | Mission details |
| `/passport` | Explorer passport and stamp collection |
| `/teams` | Home page, scrolled to the team section |
| `/about` | Home page, scrolled to the about section |
| `/mentor` | Mentor dashboard and mission creation form |

The navbar uses these clean paths; it does not add section hashes to the URL.

## Technology

- React 19 and TypeScript
- Vite
- React Router
- Tailwind CSS
- GSAP ScrollSmoother for smooth page scrolling (GSAP modules are stored in `src/vendor/gsap`)
- `react-scroll` for smooth section navigation
- Framer Motion for interface animations
- Lucide React for icons

## Run locally

Install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal.

## Project commands

```bash
npm run dev      # Start the development server
npm run build    # Check TypeScript and create a production build
npm run preview  # Preview the production build locally
npm run lint     # Run Oxlint
```

## Project structure

- `src/components/` — reusable interface components, grouped by feature
- `src/context/` — shared application state and browser storage
- `src/data/` — sample missions, teams, daily phrases, and translations
- `src/pages/` — home, passport, mentor, and mission detail pages
- `src/types/` — TypeScript data types
- `src/vendor/gsap/` — local GSAP modules used by smooth scrolling

## Data and browser storage

Profile information, mission progress, team membership, and language preference are stored in the current browser with `localStorage`. This project does not use a shared backend or multi-user authentication, so saved data is specific to that browser and device.

Daily phrase audio uses the browser's Web Speech API. The spoken language is selected for each phrase, and the available voice depends on the browser and the voices installed on the device.
