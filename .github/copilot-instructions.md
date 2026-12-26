# Recipe Hub workspace instructions

## Project

- Name: `recipe-hub`
- Stack: React, TypeScript, and Vite.
- Entry point: `src/main.tsx`; app shell: `src/app/App.tsx`; global styles: `src/styles/style.css`.
- The UI is responsive and uses colocated CSS Modules (`src/app/App.module.css`, `src/features/recipes/components/RecipeBook.module.css`, `src/features/cookbooks/components/CookbookSelector.module.css`, and `src/features/cookbooks/components/CreateCookbook.module.css`).
- Reusable dialogs and menus live in `src/components/ui/`.
- Cookbook and recipe feature components live under `src/features/cookbooks/` and `src/features/recipes/`.
- Shared types live in `src/types/`, browser-backed cookbook seed/storage data in `src/data/`, and global styles in `src/styles/`.

## Development

- Install dependencies with `npm install`.
- Start the development server with `npm run dev`.
- Type-check and build with `npm run build`.
- Preview the production build with `npm run preview`.
- Keep components accessible and responsive.

## Setup status

- Project requirements clarified: Vite + React + TypeScript, package name `recipe-hub`.
- Application scaffolded and customized as a responsive Recipe Hub cookbook.
- Source code organized by app entry, reusable UI, feature folders, data, types, and styles.
- No additional VS Code extensions or workspace task are required.
- Production build verified successfully; launch instructions are documented in README.md.
