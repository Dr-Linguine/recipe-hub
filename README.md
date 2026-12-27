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

The UI reads and writes cookbook data through the Express API. The API currently keeps data in memory, so changes reset when it restarts. A local MariaDB container configuration is available under `DB/`, but the API has not been connected to it yet.

## Repository layout

- `apps/web/` — React + Vite UI
- `apps/api/` — Node.js + TypeScript + Express API
- `DB/` — local MariaDB Docker Compose and server configuration
- `packages/shared/` — reserved for shared API contracts once endpoint shapes settle

The repository root is an npm workspace runner. Each app has its own dependencies, configuration, and build scripts.

## Run the API

Run the API on its own with `npm run api:dev`, or run the UI and API together with `npm run dev:all`. Vite proxies `/api/*` to the API at `localhost:3001`, so the UI can call same-origin paths such as `/api/health` during development. Verify the API with `GET /api/health`.

Build the API with `npm run api:build`; its production entry point is `apps/api/dist/index.js` and can be launched with `npm --workspace @recipe-hub/api start`.

## MariaDB (local development)

The database container and initial tables are configured under `DB/`. Follow [DB/README.md](DB/README.md) to create a local `DB/.env` and start it. The Express API still uses in-memory data until database connectivity and migrations are implemented.

## API endpoints (in-memory starter)

- `GET /api/cookbooks` — returns all cookbook metadata; pass `?id=my-kitchen` to return one cookbook by ID.
- `GET /api/recipes?cookbookId=my-kitchen` — requires a cookbook ID and returns that cookbook's recipes.
- `POST /api/createRecipe` — accepts `cookbookId` plus recipe fields; returns the created recipe with a generated ID.
- `POST /api/editRecipe` — accepts a recipe `id`, all recipe fields, and optionally `cookbookId` to select the cookbook when IDs could overlap.
- `GET /api/recipe-store/recipes` — returns the static community recipe list, including creator names.

Create/edit recipe fields are `title`, `category`, `minutes`, `description`, `ingredients`, `method`, `art`, and `symbol`; `creatorName` is optional. Recipe changes are held in memory and reset when the API restarts. Add persistent storage before relying on these endpoints for user data.
