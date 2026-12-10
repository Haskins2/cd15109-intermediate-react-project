# React Retail

A small e-commerce storefront built for the Udacity **Intermediate React** capstone. Browse products, view details, manage a cart, log in, check out and get an order confirmation. Products and orders come from a mock Express API.

## Features

- **Product catalog** (`/`) and **product detail** (`/products/:id`), loaded with React Query through `useProducts` / `useProduct` hooks. Each page shows a spinner while loading, a clear error with a **Try again** button (refetch) if the request fails, and an empty state when there are no products. Unknown product IDs show a "Product not found" message.
- **Cart** (`/cart`): add items, change quantities with + / −, remove items, clear the cart, and see a running total. A badge in the navbar shows the item count. The cart is saved to `localStorage`, so it survives a page refresh.
- **Login** (`/login`): mock authentication with a demo account. The login is kept in `sessionStorage` (it lasts until the tab is closed).
- **Protected routes**: `/checkout` and `/order-confirmation` require login. Logged-out users are sent to `/login?returnTo=...` and brought back afterwards.
- **Checkout** (`/checkout`): order summary plus a validated customer form (name, email, address). Submits to `POST /api/orders` with a React Query mutation, disables the button while sending, and shows API errors.
- **Order confirmation** (`/order-confirmation`): order number, items, total and shipping details. The cart is cleared after a successful order.
- **404 page** for unknown URLs.

## Demo login

| Email              | Password   |
| ------------------ | ---------- |
| `demo@example.com` | `password` |

## Getting started

Requires **Node.js 18+** and npm.

```bash
npm install
```

Run the mock API and the React app in two terminals:

```bash
npm run dev:api   # mock API on http://localhost:5174
npm run dev       # React app on http://localhost:5173
```

Open http://localhost:5173.

## Scripts

| Command           | What it does                        |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Start the Vite dev server           |
| `npm run dev:api` | Start the mock Express API          |
| `npm test`        | Run all tests once (Vitest)         |
| `npm run lint`    | Run ESLint                          |
| `npm run build`   | Production build into `dist/`       |
| `npm run preview` | Serve the production build locally  |

## Tests

Tests use **Vitest**, **React Testing Library**, **user-event** and **jsdom**. They live in `src/test/`:

- **Unit tests**
  - `cartReducer.test.js`: every cart action (add, increment, remove, update quantity, update to 0, clear, unknown action) and a check that state is never mutated.
  - `helpers.test.js`: auth reducer, cart total helpers and checkout form validation.
- **Integration tests** (render the real routes and providers, with `fetch` mocked)
  - `AddToCart.test.jsx`: products load on the home page; adding a product from its detail page updates the navbar badge and the cart page; changing quantity and removing items.
  - `AsyncStates.test.jsx`: a failed product request shows an error and **Try again** refetches; an empty product list shows the empty state; an unknown product shows "Product not found".
  - `Checkout.test.jsx`: checkout redirects to login; a wrong password shows an error; logging in returns to checkout; empty-form validation; placing an order sends the right request body, shows the confirmation and clears the cart; `/order-confirmation` is protected.

## Project structure

```text
api/                      Mock Express API (products + orders, in memory)
src/
  App.jsx                 Providers: QueryClient → Auth → Cart → BrowserRouter
  AppRoutes.jsx           Navbar + route table (shared by the app and the tests)
  api/
    products.js           getProducts, getProductById
    orders.js             submitOrder
  context/
    cartReducer.js        Pure cart reducer
    CartContext.jsx       CartProvider (useReducer + localStorage)
    useCart.js            CartContext + useCart hook
    authReducer.js        Pure auth reducer
    AuthContext.jsx       AuthProvider (mock login, sessionStorage)
    useAuth.js            AuthContext + useAuth hook
  hooks/
    useProducts.js        useProducts, useProduct (React Query)
  components/
    Navbar.jsx            Links, cart badge, login/logout
    LoadingState.jsx      Spinner + message
    ErrorState.jsx        Error message + optional Try again button
    ProductCard.jsx       Product tile on the catalog
    ProtectedRoute.jsx    Redirects to /login?returnTo=... when logged out
  pages/                  ProductsPage, ProductDetailPage, CartPage, LoginPage,
                          CheckoutPage, OrderConfirmationPage, NotFoundPage
  utils/
    cartTotals.js         getCartTotal, getItemCount, formatPrice
    validateCheckout.js   Checkout form validation
  test/                   Test setup, helpers and test files
```

## Design decisions

- **Server state vs client state.** Products and orders are *server state*, so they are handled by React Query (`useQuery` for reading, `useMutation` for placing an order), which takes care of caching and loading/error states. The cart and login are *client state*: they only exist in the browser, so they live in React Context with `useReducer`.
- **Reducers in their own files.** `cartReducer` and `authReducer` are pure functions with no React code, which makes them easy to unit test and keeps the update logic in one place. The reducers always return new arrays/objects instead of mutating state.
- **`localStorage` for the cart, `sessionStorage` for login.** A shopper expects their cart to still be there tomorrow, but a login should not outlive the browser tab.
- **Derived values aren't stored.** The cart total and item count are calculated from the cart on each render, so they can never get out of sync with it.
- **Safe redirects.** The login page only follows `returnTo` values that are paths inside this app, to avoid an open redirect.

## Mock API

| Method | Endpoint            | Description                                  |
| ------ | ------------------- | -------------------------------------------- |
| GET    | `/api/products`     | All products                                 |
| GET    | `/api/products/:id` | One product (`404` if not found)             |
| POST   | `/api/orders`       | Create an order (`400` if `items` is empty)  |

Orders are kept in memory and are lost when the API server restarts.
