# Testing React Apps

A hands-on practice project for learning how to effectively test React applications using **React Testing Library** and **Vitest**. Built as part of the *Testing React Apps* course by [Code With Mosh](https://codewithmosh.com).

## What This Project Covers

- Unit testing React components
- Integration testing with async data fetching
- Testing routing (protected routes, dynamic routes, invalid routes)
- Testing forms with validation (React Hook Form + Zod)
- Testing authentication states (Auth0)
- Mocking HTTP requests with MSW (Mock Service Worker)
- Generating mock data with `@mswjs/data` and Faker.js
- Code coverage with Vitest

## Tech Stack

### Application
- **React 18** + **TypeScript**
- **Vite** — build tool and dev server
- **React Router v6** — client-side routing
- **React Query** — server state and data fetching
- **Redux Toolkit** — client-side state management
- **Auth0** — authentication
- **React Hook Form** + **Zod** — form handling and validation
- **Tailwind CSS** + **Radix UI** — styling and UI components
- **JSON Server** — mock REST API backend

### Testing
- **Vitest** — test runner
- **React Testing Library** — component and integration testing
- **MSW (Mock Service Worker)** — API mocking
- **@mswjs/data** — in-memory mock database
- **Faker.js** — test data generation
- **@testing-library/user-event** — simulating user interactions

## Getting Started

### 1. Set up Auth0

1. Sign up at [https://auth0.com](https://auth0.com) and create a **Single Page Application**.
2. In your app settings, configure:
   - **Allowed Callback URLs:** `http://localhost:5173`
   - **Allowed Logout URLs:** `http://localhost:5173`
   - **Allowed Web Origins:** `http://localhost:5173`
3. Copy your **Domain** and **Client ID**.

### 2. Configure environment variables

Copy `.env` to `.env.local` and fill in your Auth0 credentials:

```env
VITE_AUTH0_DOMAIN=your-auth0-domain.auth0.com
VITE_AUTH0_CLIENT_ID=your-client-id
```

### 3. Install and run

```bash
# Install dependencies
npm install

# Start the app (API server + dev server)
npm start
```

The app runs at `http://localhost:5173` and the JSON Server API at `http://localhost:3000`.

> If port 3000 is in use, update the port in `json-server.json` and `src/main.tsx`.

## Running Tests

```bash
# Run tests in watch mode
npm test

# Run tests with UI
npm run test:ui

# Generate coverage report
npm run coverage
```
