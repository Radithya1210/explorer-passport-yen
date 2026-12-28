# Young Explorers Network (YEN)

YEN is a student exploration platform with missions, a digital explorer passport, teams, and a mentor area.

## Stack
- React 19 + TypeScript
- Vite
- React Router
- Tailwind CSS
- Lucide icons

## Local development
```bash
npm install
npm run dev
```

## Quality checks
```bash
npm run build
npm run lint
```

## Project structure
- `src/components/` — reusable interface components
- `src/context/` — shared explorer state and persistence
- `src/data/` — translations and demo content
- `src/pages/` — route-level screens
- `src/types/` — shared TypeScript types

## Design system
The interface follows the visual language of the supplied Radithya personal website reference: cosmic dark canvas, restrained glass surfaces, blue-to-cyan accents, compact floating navigation, and clear typography. YEN's own content and product identity remain unchanged.

## Data note
The current explorer state uses the existing local persistence/demo data layer. A real multi-user backend and authentication flow require a separately configured backend.
