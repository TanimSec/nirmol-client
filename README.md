# Nirmol: Smart Waste Collection & Recycling Platform

Nirmol (নির্মল, "clean") lets homes and businesses in Dhaka book a waste pickup, pay for the weight that was actually collected, and see how much of it was recycled. Three roles share one workflow: **Customer**, **Operator** and **Admin**.

This repository holds the website and the dashboards. The API is in [nirmol-server](https://github.com/TanimSec/nirmol-server).

| | |
| --- | --- |
| Live site | https://nirmol-client.vercel.app |
| Live API | https://nirmol-server.vercel.app |
| API code | https://github.com/TanimSec/nirmol-server |

![Nirmol homepage](docs/screenshots/home.webp)

**Contents:** [How it works](#how-it-works) · [Features](#features) · [Screenshots](#screenshots) · [Architecture](#architecture) · [Login and security](#login-and-security) · [Pages](#pages) · [Design](#design) · [Run it locally](#run-it-locally) · [Project structure](#project-structure)

## How it works

One request passes through all three roles, from booking to a recycling record.

```mermaid
flowchart LR
  A["Customer<br/>books a pickup"] --> B["Admin<br/>approves and assigns"]
  B --> C["Operator<br/>schedules"]
  C --> D["Operator<br/>collects and weighs"]
  D --> E["Operator<br/>confirms the fee"]
  E --> F["Customer<br/>pays online"]
  F --> G["Operator<br/>records recycling"]
  G --> H["Completed"]
```

The fee is always `actual weight × price per kg`, using the price saved when the request was made. A later price change never affects an old request.

## Features

### Visitors
- Homepage with live waste categories, an illustrated five-step guide and recycling advice
- **Fee estimator** that uses the current prices
- **Service areas** straight from the database
- Waste category browser with prices and accepted examples
- **AI waste assistant** that knows today's categories, prices and areas
- Registration and login by email or Google

### Customer
- Four-step pickup form: categories, amounts, pickup details, review. Several categories fit in one request, each with its own weight, note and photo
- Estimated fee shown before the request is sent
- Timeline of every step, with date and time
- Online payment through SSLCommerz, with retry after a failed or cancelled payment and a "Check status" button
- Payment history with details of each payment
- Recycling result for each category
- Cancellation any time before the waste is collected

### Operator
- List of assigned pickups only
- Scheduling with a date and a two-hour slot
- Weighing form for each category, with an optional proof photo. A note is required when a weight is far from the estimate
- Fee confirmation, which opens payment for the customer
- Recyclable and non-recyclable weight for each category, with the recycling center
- Own totals and monthly collection chart

### Admin
- Platform totals: customers, operators, requests, collected and recycled waste, revenue
- Charts for monthly requests, revenue and collection, waste by category, request status and recycling split. Tables for areas and recycling centers
- Approve, assign, reassign, reject with a reason, or cancel requests
- Create, edit, deactivate and delete categories, prices, service areas, recycling centers and operators. Anything already used by a request cannot be deleted
- Review of payments that the gateway marked as risky

### Everywhere
- Notifications with an unread count, refreshed every 30 seconds
- Search, filters, sorting and pages kept in the address, so refresh, back and shared links work
- Loading skeletons, helpful empty states, retry after errors and confirmation before risky actions
- Layouts checked from 320 px phones to desktop

## Screenshots

All people and requests shown are demo data.

| Book a pickup | Follow a request |
| --- | --- |
| ![Pickup form with six waste categories](docs/screenshots/request-pickup.webp) | ![Request details with fee, recycling result and timeline](docs/screenshots/request-details.webp) |

| Operator records recycling | Admin manages requests |
| --- | --- |
| ![Operator page for a paid request](docs/screenshots/operator-recycling.webp) | ![Request list with search and filters](docs/screenshots/admin-requests.webp) |

| Admin overview | Waste categories |
| --- | --- |
| ![Admin totals and monthly charts](docs/screenshots/admin-dashboard.webp) | ![Public category page with prices](docs/screenshots/categories.webp) |

## Architecture

```mermaid
flowchart TB
  Browser["Browser<br/>React 19, TanStack Query"]

  subgraph Client["nirmol-client on Vercel"]
    Next["Next.js 16<br/>pages and layouts"]
    Auth["Better Auth<br/>login, sessions, tokens"]
  end

  subgraph Server["nirmol-server on Vercel"]
    API["Express 5 API<br/>all business rules"]
  end

  DB[("MongoDB Atlas")]
  Google["Google login"]
  Pay["SSLCommerz<br/>payments"]
  Img["Cloudinary<br/>images"]
  AI["Gemini<br/>assistant"]

  Browser -->|pages| Next
  Browser -->|log in, get token| Auth
  Browser -->|"data, with Bearer token"| API
  Next -->|categories and areas| API
  Auth --> DB
  Auth --> Google
  API -->|public keys| Auth
  API --> DB
  API --> Pay
  API --> Img
  API --> AI
```

- **Two apps, one job each.** Next.js renders pages and owns login. Express owns every permission, status and price rule. The website only shows what the API allows.
- **Public pages** read categories and areas on the server and cache them for a minute. An admin's change refreshes them at once.
- **Dashboards** read from Express through two hooks in [`use-api.ts`](src/lib/use-api.ts): `useApi` reads, `useSend` changes something and refreshes what is on screen.
- **Nothing is hardcoded.** Categories, prices, areas and statistics always come from the API.

## Login and security

```mermaid
sequenceDiagram
  participant B as Browser
  participant N as Next.js (Better Auth)
  participant E as Express
  B->>N: Email and password, or Google
  N-->>B: Session cookie
  B->>N: Ask for a token
  N-->>B: Signed token, valid 15 minutes
  B->>E: Request with the token
  E->>N: Public keys (cached)
  E->>E: Verify token, read the account again
  E-->>B: Data for this role and this user only
```

- The token is kept in memory, never in browser storage, and is renewed shortly before it expires.
- No sign-up or profile request can set a role. Express reads the role from the database on every request and does not trust the one in the token.
- Pages are protected twice: `proxy.ts` looks for a login cookie, then each dashboard layout checks the session and the role.
- New operators must change their temporary password before they can work. Deactivated accounts lose access at once.
- Pages cannot be shown inside another site's frame.
- Secrets come only from environment variables, and the app stops with a clear message if one is missing.

## Pages

| Area | Pages |
| --- | --- |
| Public | `/`, `/about`, `/services`, `/waste-categories`, `/privacy`, `/terms`, `/credits` |
| Account | `/login`, `/register`, `/change-password` |
| Customer | `/dashboard`, `/dashboard/request-pickup`, `/dashboard/requests`, `/dashboard/requests/[id]`, `/dashboard/payments`, `/dashboard/payments/[id]`, `/dashboard/payments/result`, `/dashboard/profile` |
| Operator | `/operator/dashboard`, `/operator/requests`, `/operator/requests/[id]`, `/operator/recycling`, `/operator/profile` |
| Admin | `/admin/dashboard`, `/admin/requests`, `/admin/requests/[id]`, `/admin/categories`, `/admin/operators`, `/admin/operators/[id]`, `/admin/areas`, `/admin/recycling-centers`, `/admin/profile` |
| Errors | `/unauthorized`, `/access-denied`, custom 404 and error pages |

## Design

The design is called **Sorting Lines**. The interface stays charcoal on warm cream with one forest green accent. Every waste stream owns a colour that follows it through cards, forms, request lists and charts, always next to its name. The order of the colours was checked for colour-blind readers.

The full rules are in [`DESIGN.md`](DESIGN.md). Photo sources and licences are in [`photo-credits.ts`](src/config/photo-credits.ts).

## Built with

| Purpose | Tools |
| --- | --- |
| Framework | Next.js 16, React 19, TypeScript |
| Interface | Tailwind CSS 4, shadcn/ui, Radix UI, Lucide, Motion, Sonner |
| Data and forms | TanStack Query, React Hook Form, Zod |
| Charts | Recharts |
| Login | Better Auth, MongoDB |
| Hosting | Vercel |

## Run it locally

You need Node 22 or newer, a MongoDB replica set such as a free Atlas cluster, and [nirmol-server](https://github.com/TanimSec/nirmol-server) running on port 5000.

```bash
git clone https://github.com/TanimSec/nirmol-client.git
cd nirmol-client
npm install
cp .env.example .env   # then fill in the values
npm run dev
```

Open http://localhost:3000.

| Variable | What it is |
| --- | --- |
| `MONGODB_URI`, `DB_NAME` | Database. Same values as the server |
| `BETTER_AUTH_SECRET` | Random text of at least 32 characters. Same value as the server |
| `BETTER_AUTH_URL` | Address of this app, without a slash at the end |
| `NEXT_PUBLIC_API_URL` | Address of the API, without a slash at the end |
| `JWT_AUDIENCE` | Same value as the server |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google login. The redirect address is `<BETTER_AUTH_URL>/api/auth/callback/google` |

Never commit `.env`. Git already ignores it.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server on port 3000 |
| `npm run build` | Production build. The API must be running, because public pages read from it |
| `npm start` | Runs the production build |
| `npm run typecheck` | Type check |
| `npm run lint` | Lint |

## Project structure

```
src/
  app/
    (public)/        homepage, about, services, categories, legal pages
    (auth)/          login, register, change password
    dashboard/       customer pages
    operator/        operator pages
    admin/           admin pages
    api/auth/        Better Auth endpoints
  components/
    public/          header, footer and homepage sections
    customer/  operator/  admin/    screens of one role
    requests/        list, details and timeline shared by all roles
    dashboard/  forms/  charts/     shared building blocks
    chat/            waste assistant
  lib/               API client, session, validation, formatting
  proxy.ts           first login check
```

## Contact

Built by [TanimSec](https://github.com/TanimSec) · [LinkedIn](https://www.linkedin.com/in/contacttasnimrahmantanim)
