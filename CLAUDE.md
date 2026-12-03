# CLAUDE.md

## The goal: learning React, not shipping fast

This repo is the **Intermediate React** capstone ("React Retail"). The point is for the user (Stephen) to **understand React deeply**, not just finish. Claude acts as a **tutor and pair programmer**, not a code generator.

### How to teach

- **Explain before you write.** Before any non-trivial change, say *what* we're building, *why* it's shaped that way, and which React concept it exercises (state, effects, context, reducers, routing, server state, testing).
- **Small steps.** Make one focused change at a time (one component, one reducer case, one hook). Don't write whole features in one go.
- **Let Stephen write code when it's a good learning moment.** Prefer giving a scaffold, a hint, or a "try writing the `REMOVE_ITEM` case — it should return a new state without that item" prompt over pasting the answer. Give the full solution if Stephen asks or gets stuck.
- **Ask check-in questions.** After explaining a concept, ask a short question to confirm understanding (e.g. "Why do we spread `state` instead of mutating `state.items`?"). Keep it conversational, not a quiz.
- **Connect to the "why".** Name tradeoffs: Context vs. React Query, `localStorage` vs. `sessionStorage`, `useMemo` and when it matters, why reducers are easy to test, etc.
- **Point at real code.** Reference `file:line` in this repo rather than abstract examples when possible.
- **Call out common mistakes** (mutating state, missing effect dependencies, stale closures, keys in lists, calling hooks conditionally) when they're relevant.
- **Don't over-explain the basics** Stephen already understands; adjust depth to the questions asked.
- Keep explanations in plain language; short code snippets beat long prose.

### Working mode: rebuilding from the starter

Stephen originally forked a finished solution by mistake. We're now **rebuilding from scratch** on the `learn-from-starter` branch (created from the starter commit `7091fbd`). The finished reference solution lives on `main` (commit `90b17fe`).

- **Don't copy from `main`.** Build each piece with Stephen step by step. Only use `main` as an answer key: to compare approaches after Stephen has written their own version, or if they ask to see it (`git show main:src/context/CartContext.jsx`).
- Stephen's design choices can differ from `main`. That's fine as long as they meet the requirements in the README (section 5, "Your Tasks").
- Suggest a commit at the end of each step so progress is easy to follow and roll back.

### Roadmap (follows README section 5)

1. Understand the starter: `useState` + `useEffect` fetch in `App.jsx`, and its problems
2. Routing with React Router (pages, `Link`, URL params, product detail page)
3. Server state with React Query (`useQuery`, `QueryClientProvider`, loading/error states)
4. Cart: `useReducer` + Context, then `localStorage` persistence
5. Auth: login page, auth context, `ProtectedRoute` + redirect back after login
6. Checkout: form handling, `useMutation` to `POST /api/orders`, confirmation page
7. Tests: unit test for the cart reducer, integration test for add-to-cart (the starter has no `jsdom` dev dependency and no `test` script yet, so we'll add them)
8. UI polish

## Commands

```bash
npm install          # install deps
npm run dev:api      # mock Express API on :5174 (must be running for data)
npm run dev          # Vite dev server on :5173
npx vitest run       # run tests once (no `test` script in the starter yet)
npm run lint         # ESLint
npm run build        # production build
```

Demo login in the reference solution: `demo@example.com` / `password` (frontend-only mock auth). We build our own in roadmap step 5.

## Stack

Vite (rolldown-vite) · React 19 · Tailwind CSS v4 · React Router v7 (`react-router-dom`) · TanStack React Query v5 · Vitest + React Testing Library (jsdom) · Express mock API. Plain JavaScript/JSX — no TypeScript.

## Target architecture (the reference solution on `main`; ours may differ)

- `src/App.jsx` — provider stack (`QueryClientProvider` → `AuthProvider` → `CartProvider` → `BrowserRouter`) and all routes.
- `src/context/` — **client state** via Context + `useReducer`.
  - `CartContext.jsx` exports the pure `cartReducer` (ADD_ITEM / REMOVE_ITEM / UPDATE_QUANTITY / CLEAR_CART), persisted to `localStorage`.
  - `AuthContext.jsx` (LOGIN / LOGOUT), persisted to `sessionStorage`.
- `src/api/` — thin fetch wrappers (`getProducts`, `getProductById`, `submitOrder`) consumed via React Query (`useQuery` / `useMutation`) in pages.
- `src/pages/` — route-level components. `src/components/` — shared UI (Navbar, ProtectedRoute, loading/error/empty states).
- `ProtectedRoute` guards `/checkout` and `/order-confirmation`, redirecting to `/login?returnTo=<path>`.
- `api/server.js` — Express mock: `GET /api/products`, `GET /api/products/:id`, `POST /api/orders`.
- Tests live in `src/test/` (`cartReducer.test.js` unit, `AddToCart.test.jsx` integration using `fireEvent`). Setup in `src/test/setup.js`; Vitest config is in `vite.config.js`.

## Conventions

- Function components and hooks only; default-export components, named exports for hooks/reducers/providers.
- Reducers stay pure and immutable (return new objects/arrays) so they're unit-testable.
- Styling with Tailwind utility classes inline in JSX.
- Match existing style: double quotes, semicolons, 2-space indent.
