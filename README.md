# Nirmol client

Website and dashboards for Nirmol, a waste collection and recycling platform for homes and businesses in Dhaka. A customer books a pickup, an operator weighs and collects it, the customer pays for the actual weight, and the recycling result goes on record.

The API lives in [nirmol-server](https://github.com/TanimSec/nirmol-server).

**Live site:** https://nirmol-client.vercel.app. **Live API:** https://nirmol-server.vercel.app

## What each role can do

| Role | Main work |
| --- | --- |
| Customer | Books a pickup in four steps, follows it on a timeline, pays the final fee with SSLCommerz, sees receipts and what was recycled |
| Operator | Schedules assigned pickups, records the actual weight of each category, confirms the fee, records recyclable and non-recyclable weight |
| Admin | Approves or rejects requests, assigns operators, manages categories, prices, operators, service areas and recycling centers, reads platform statistics |

Everyone gets notifications, a profile page and lists that keep their search, filters and page in the address. Visitors and customers can ask the waste assistant.

## Built with

Next.js 16, TypeScript, Tailwind CSS 4, shadcn/ui, Better Auth, MongoDB, TanStack Query, React Hook Form, Zod, Recharts and Motion.

## Run it

Needs Node 22 or newer and a MongoDB replica set, such as a free Atlas cluster.

```bash
npm install
cp .env.example .env   # then fill in the values
npm run dev
```

`MONGODB_URI`, `DB_NAME`, `BETTER_AUTH_SECRET` and `JWT_AUDIENCE` must match the server's values.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server on port 3000 |
| `npm run build` | Production build. The API must be running, because public pages read categories and areas from it |
| `npm run typecheck` | Type check |
| `npm run lint` | Lint |

## Where things are

| Folder | Contents |
| --- | --- |
| `src/app/(public)`, `src/app/(auth)` | Public pages, login and registration |
| `src/app/dashboard`, `operator`, `admin` | One area per role. Each layout checks the session and the role |
| `src/components/requests` | Request lists, timeline and details shared by the three roles |
| `src/components/dashboard`, `forms`, `charts` | Shared building blocks |
| `src/lib/use-api.ts` | The two hooks every page uses to read from and write to Express |

The pages only show what the API allows. Every permission, status and price rule is enforced in Express.

## How login works

Better Auth handles registration, login and sessions here. For API calls the browser asks for a 15-minute signed token, keeps it in memory, and sends it to Express as `Authorization: Bearer <token>`. Express verifies it against this app's public keys and reads the account again on every request.

Photo sources and licences are listed in [`src/config/photo-credits.ts`](src/config/photo-credits.ts).
