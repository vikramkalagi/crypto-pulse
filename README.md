# CryptoPulse

### Cryptocurrency Market & Portfolio Dashboard

CryptoPulse is a React and TypeScript dashboard for exploring the cryptocurrency market and simulating a portfolio. It pulls live market data from an external API, lets you search, filter and sort coins, view historical price charts, track a watchlist, and measure simulated profit, loss and ROI.

> CryptoPulse is a portfolio simulation and market-analysis application. It does not perform real cryptocurrency trading or transactions.

---

## Objective

To build a fast, type-safe and easy-to-use market dashboard that shows how to structure data fetching, caching, form validation and charting in a modern React application.

## Features

- **Market overview:** prices, market cap and 24h change for each coin
- **Search, filter, sort and pagination** across the coin list
- **Coin details** with historical price charts
- **Watchlist** that persists between visits using localStorage
- **Portfolio simulator** with profit/loss and ROI calculation
- **Portfolio analytics** with charts
- **Light and dark theme**
- **Automatic data refetching** with React Query, so prices stay fresh

## Tech Stack

| Area | Technology | Why |
|---|---|---|
| UI | React 19, Material UI | Component-based UI with a consistent design system |
| Language | TypeScript | Type safety across components and API data |
| Build tool | Vite | Fast development server and optimized builds |
| Data fetching | TanStack React Query | Caching, background refetching and loading/error states |
| Charts | Recharts | Historical price and portfolio charts |
| Forms and validation | React Hook Form, Zod | Typed forms and schema validation |
| Persistence | localStorage | Watchlist and portfolio saved in the browser |

## Architecture

```
src/
├── components/   # Reusable UI components
├── pages/        # Market, coin details, watchlist and portfolio views
├── hooks/        # Custom hooks, including React Query data hooks
├── services/     # API client for the market data provider
├── schemas/      # Zod schemas for API data and forms
└── utils/        # Formatting and portfolio calculation helpers
```

> Update the folder names above so they match your actual `src` structure.

**How data flows:** the UI calls custom hooks, the hooks use React Query to request data from the service layer, and the service layer fetches from the external market data API. React Query caches results and refetches in the background, so the interface stays responsive without manual loading logic.

## Technical Highlights

- Server data is cached and refetched automatically with **React Query**, which removes the need to write this logic by hand
- **Zod** validates form input and [API responses] so bad data is caught early
- The watchlist and portfolio persist in **localStorage**, so the app works without a backend or login
- Fully typed with **TypeScript** across components, hooks and data

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm

### Installation

```bash
git clone https://github.com/vikramkalagi/crypto-pulse.git
cd crypto-pulse
npm install
```

### Environment variables

Copy the example file and fill in your own values:

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `[VITE_API_URL]` | [Public url to get bitcoins details] |

> Never commit your real `.env` file. It is listed in `.gitignore`.

### Run the app

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

### Other scripts

```bash
npm run build     # Create a production build
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint
```

## Roadmap

- [ ] Unit tests for portfolio calculations
- [ ] Price alerts for watchlist coins
- [ ] Export portfolio data as CSV

## Author

**Vikram Kalagi**
Senior Full Stack Developer | React, TypeScript, Node.js, NestJS | AWS Certified Developer

[LinkedIn](https://www.linkedin.com/in/vikram-kalagi-2345b4120/) · [GitHub](https://github.com/vikramkalagi)
