# Nirmol client

Website and dashboards for Nirmol, a waste collection and recycling platform for homes and businesses in Dhaka. A customer books a pickup, an operator weighs and collects it, the customer pays for the actual weight, and the recycling result goes on record.

The API lives in [nirmol-server](https://github.com/TanimSec/nirmol-server).

**Status:** in development. Public pages, login, registration and the chat use live data. The customer overview still shows sample data.

## Built with

Next.js 16, TypeScript, Tailwind CSS 4, shadcn/ui, Better Auth, MongoDB, TanStack Query, React Hook Form and Zod.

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

## How login works

Better Auth handles registration, login and sessions here. For API calls the browser asks for a 15-minute signed token, keeps it in memory, and sends it to Express as `Authorization: Bearer <token>`. Express verifies it against this app's public keys and reads the account again on every request.

Photo sources and licences are listed in [`src/config/photo-credits.ts`](src/config/photo-credits.ts).
