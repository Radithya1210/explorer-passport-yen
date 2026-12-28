# YEN Explorer Passport - Improvement Notes

## What changed
- Reworked the global visual foundation with a calmer slate-and-amber palette, cleaner typography, consistent borders, subtle elevation, and reduced-motion support.
- Refined the YEN navigation identity, active-route styling, mobile language toggle, and accessible menu state.
- Removed the duplicate global navigation/offline banner that caused the header to render twice on pages.
- Added a clear 404 page for unknown routes.
- Fixed a local-storage hydration race that could overwrite saved profile, mission, team, and language data with initial defaults during startup.
- Removed a non-functional team CTA. Team joining remains available through each team's actual Join button.
- Removed a placeholder email link from the footer so the interface no longer advertises a fake contact address.

## Run locally
1. Install Node.js (use a current LTS release).
2. Run `npm install` in this folder.
3. Run `npm run dev` to preview the app.
4. Run `npm run build` before deployment.

## Important system limitation
The current app still uses browser `localStorage` and mock team/member data. Profiles and progress are local to the current browser and are not shared across devices or users. A real community leaderboard, mentor authentication, shared profiles, and secure mission management require a backend and access-control rules (for example Supabase with Row Level Security).
