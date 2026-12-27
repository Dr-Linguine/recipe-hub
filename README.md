# Recipe Hub

A responsive personal cookbook built with React, TypeScript, and Vite. Create and select cookbooks, browse sample recipes, filter or search each collection, open a full recipe view, add recipes, and delete recipes or cookbooks with confirmation.

Global design tokens and shared form/button styles live in `src/style.css`; component styles are scoped with CSS Modules alongside their React components.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```sh
npm install
npm run dev:all
```

Open the local URL printed by Vite in your browser. `npm run dev` starts only the UI; `npm run api:dev` starts only the API. To create production builds for both workspaces, run `npm run build`; use `npm run preview` to preview the UI build.

The starter cookbook and up to two additional cookbooks (three total) are saved in the current browser tab's session storage, including recipes you add. Session storage survives reloads in that tab and is cleared when its browsing session ends. This remains a temporary client-side implementation; the API uses in-memory starter data.

## Repository layout

- `apps/web/` — React + Vite UI
- `apps/api/` — Node.js + TypeScript + Express API
- `packages/shared/` — reserved for shared API contracts once endpoint shapes settle

The repository root is an npm workspace runner. Each app has its own dependencies, configuration, and build scripts.

## Run the API

Run the API on its own with `npm run api:dev`, or run the UI and API together with `npm run dev:all`. Vite proxies `/api/*` to the API at `localhost:3001`, so the UI can call same-origin paths such as `/api/health` during development. Verify the API with `GET /api/health`.

Build the API with `npm run api:build`; its production entry point is `apps/api/dist/index.js` and can be launched with `npm --workspace @recipe-hub/api start`.

## API endpoints (in-memory starter)

- `GET /api/cookbooks` — returns all cookbook metadata; pass `?id=my-kitchen` to return one cookbook by ID.
- `GET /api/recipes?cookbookId=my-kitchen` — requires a cookbook ID and returns that cookbook's recipes.
- `POST /api/createRecipe` — accepts `cookbookId` plus recipe fields; returns the created recipe with a generated ID.
- `POST /api/editRecipe` — accepts a recipe `id`, all recipe fields, and optionally `cookbookId` to select the cookbook when IDs could overlap.
- `GET /api/recipe-store/recipes` — returns the static community recipe list, including creator names.

Create/edit recipe fields are `title`, `category`, `minutes`, `description`, `ingredients`, `method`, `art`, and `symbol`; `creatorName` is optional. Recipe changes are held in memory and reset when the API restarts. Add persistent storage before relying on these endpoints for user data.
