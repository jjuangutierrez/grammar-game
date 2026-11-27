# grammar-game

Early prototype of a 3D web game for learning English grammar.

## Stack
- Vite + TypeScript (strict) + Three.js
- Entry point: `index.html` → `src/main.ts`
- Current game: a cube "grammar pet" shows a Spanish sentence; the player types the English translation (5 sentences in `src/game/sentences.ts`)

## Commands
- `npm run dev` – start the dev server
- `npm run build` – type-check and build to `dist/`
- `npm run check` – type-check (`tsc`) + lint (`eslint .`); run this after every change

## Folder boundaries
- `src/main.ts`: wiring only. Creates game, scene and UI and connects them.
- `src/game/`: pure grammar logic. No `three`, no DOM, no imports from `scene/` or `ui/`.
- `src/scene/`: Three.js rendering. May use `import type` from `game/`. No imports from `ui/`.
- `src/ui/`: HTML/CSS overlays. May use `import type` from `game/`. No `three`, no imports from `scene/`.
- `scene/` and `ui/` never call `game/` functions directly. `main.ts` passes them callbacks (e.g. `onAnswer`) for user input and events.
- Keep files under ~250 lines (ESLint warns). `npm run check` enforces these rules.

## Notes
- `tsc` is TypeScript 7 (installed as `@typescript/native`). The `typescript` package is the TypeScript 6 API, only so typescript-eslint works. Don't "fix" this.
- Keep changes small. Don't add libraries or folder structure without asking.
