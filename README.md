# Recipe Hub

A responsive personal cookbook built with React, TypeScript, and Vite. Create and select cookbooks, browse sample recipes, filter or search each collection, open a full recipe view, add recipes, and delete recipes or cookbooks with confirmation.

Global design tokens and shared form/button styles live in `src/style.css`; component styles are scoped with CSS Modules alongside their React components.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite in your browser. To create a production build, run `npm run build`; to preview that build locally, run `npm run preview`.

The starter cookbook and up to two additional cookbooks (three total) are saved in the current browser tab's session storage, including recipes you add. Session storage survives reloads in that tab and is cleared when its browsing session ends. This is a temporary client-side implementation; a data service will be needed for durable storage, accounts, or cross-device sync.
