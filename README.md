# Product Roadmap Planner V2 — Experience Lab

Four independent, early product-planning experiments using Studio North, a fictional software portfolio. They are prototypes for learning, not production planning tools.

## Start

Requires Node.js 20 or newer.

```sh
npm install
npm run dev
```

Open the address printed by Vite. Run `npm test` for focused checks and `npm run build` for TypeScript and the production build.

## Experiments

- **The Living Plan** — move intentions between Now, Next and Exploring using drag and drop or the move menu.
- **The Compass** — inspect product commitments, uncertainties and decisions, and mark items reviewed.
- **The Playground** — adjust a hypothetical eight-point capacity allocation to see trade-offs. It does not change an actual plan.
- **Product World** — explore product stories in a shared landscape.

Each experiment has a direct hash URL and an independent reset. Changes are saved in the current browser where local storage is available; clearing browser data removes them. Reset restores the fictional starting state. The Studio North seed can be replaced independently by future experiments.

## Structure

- `src/App.tsx`, `src/style.css` — landing page and experimental experiences
- `src/portfolio.ts` — fictional starting information
- `src/App.test.tsx` — focused navigation and interaction checks
- `docs/evaluation.md` — evaluation questions
- `AGENTS.md` — principles and provisional targets
