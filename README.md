# Krikbuzz Live 🏏

A mobile-first cricket match centre built with a TypeScript monorepo.
Krikbuzz Live combines a responsive Next.js interface, a Fastify API,
WebSocket delivery streaming, PostgreSQL persistence, Redis Pub/Sub,
match predictions, a fan chat experience, and grounded match Q&A.

> **Project status:** This repository is a runnable full-stack
> implementation starter for the assessment. It has been started locally
> and key frontend/API requests have returned successful responses. It
> has **not** been externally load-tested or verified as
> production-ready. The default commentary and moderation paths use
> deterministic/local fallbacks; optional AI provider integrations
> require configuration and separate verification.

## Preview

Add genuine screenshots from your running application to
`docs/screenshots/` and keep these filenames, or update the paths below.

  ------------------------------------------------------------------------------------------
  Dashboard                                      Live match
  ---------------------------------------------- -------------------------------------------
  ![Dashboard](docs/screenshots/dashboard.png)   ![Live
                                                 match](docs/screenshots/ball-by-ball.png)

  ------------------------------------------------------------------------------------------

  --------------------------------------------------------------------------------------
  Leaderboard                                        Fan chat
  -------------------------------------------------- -----------------------------------
  ![Leaderboard](docs/screenshots/leaderboard.png)   ![Fan
                                                     chat](docs/screenshots/chat.png)

  --------------------------------------------------------------------------------------

![Ask the Match](docs/screenshots/ask-match.png)

## Features

-   Responsive cricket scoreboard and live ball-by-ball feed.
-   WebSocket streaming with sequence-based replay on reconnect.
-   PostgreSQL persistence through Prisma.
-   Redis Pub/Sub for cross-instance event fan-out.
-   Demo match simulator for local development and demonstrations.
-   Match predictions, scoring, and leaderboard.
-   Fan chat with rate limiting and moderation checks.
-   Ask the Match endpoint grounded in stored delivery records.
-   JWT-based authentication with fan/admin roles.
-   Optional AI provider adapter with deterministic fallback behavior.

## Technology stack

  -----------------------------------------------------------------------
  Area                                Technologies
  ----------------------------------- -----------------------------------
  Frontend                            Next.js 15, React 19, TypeScript,
                                      Tailwind CSS

  Backend                             Node.js, Fastify, Zod

  Database                            PostgreSQL, Prisma

  Realtime                            WebSockets, Redis Pub/Sub

  Authentication                      JWT, bcrypt

  Shared logic                        TypeScript types, cricket scoring
                                      and prediction utilities

  Optional AI                         Gemini, Groq, OpenRouter, AWS
                                      Bedrock
  -----------------------------------------------------------------------

## Repository structure

``` text
krikbuzz-live/
├── apps/
│   ├── web/          # Next.js frontend
│   └── api/          # Fastify REST and WebSocket API
├── packages/
│   └── shared/       # Shared types and cricket logic
├── docs/
│   └── screenshots/ # Real application screenshots
├── docker-compose.yml
├── .env.example
└── package.json
```

## Requirements

-   Node.js 20.10 or later (Node.js 22 LTS recommended).
-   npm 10 or later.
-   Docker Desktop or Docker Engine with Docker Compose.

## Run locally

### 1. Configure environment

Copy `.env.example` to `.env` in the repository root. On Windows
PowerShell:

``` powershell
Copy-Item .env.example .env
```

Edit the environment file and replace the development `JWT_SECRET` and
`ADMIN_PASSWORD` with strong private values. Do not commit `.env` or
share its contents.

If the API workspace uses its own environment file, copy the configured
root file to `apps/api/.env` and keep the required values synchronized.

### 2. Start PostgreSQL and Redis

``` bash
docker compose up -d
```

### 3. Install dependencies and initialize Prisma

``` bash
npm install
npm run db:generate
npm run db:migrate
npm run seed:admin
```

### 4. Start the application

``` bash
npm run dev
```

Open the frontend at <http://localhost:3000>. The API health endpoint is
<http://localhost:4000/api/health>.

The demo simulator creates the `demo` match and emits deliveries
periodically. Create a normal fan account through the UI. Admin
credentials are configured through the environment and seeded with
`npm run seed:admin`.

## Available scripts

``` bash
npm run dev          # Start the development workspaces
npm run build        # Build the workspaces
npm test             # Run the configured tests
npm run db:generate  # Generate Prisma Client
npm run db:migrate   # Apply database migrations
npm run seed:admin   # Seed the admin account
```

Run scripts from the repository root. Exact script availability is
defined by the root `package.json`.

## API overview

All `/api/*` routes except health and authentication signup/login
require a bearer token.

  --------------------------------------------------------------------------------------
  Method                  Endpoint                               Purpose
  ----------------------- -------------------------------------- -----------------------
  GET                     `/api/health`                          API health check

  POST                    `/api/auth/signup`                     Register a fan account

  POST                    `/api/auth/login`                      Authenticate and
                                                                 receive a token

  GET                     `/api/matches`                         List matches

  GET                     `/api/matches/:id/balls?since=N`       Retrieve persisted
                                                                 deliveries after
                                                                 sequence `N`

  WS                      `/ws?matchId=demo&since=N&token=JWT`   Replay and stream live
                                                                 deliveries

  POST                    `/api/matches/:id/predictions`         Submit a match
                                                                 prediction

  GET                     `/api/matches/:id/leaderboard`         Retrieve prediction
                                                                 leaderboard

  GET                     `/api/matches/:id/chat`                Retrieve recent chat
                                                                 messages

  POST                    `/api/matches/:id/chat`                Send a chat message

  POST                    `/api/matches/:id/ask`                 Ask a question grounded
                                                                 in match records

  POST                    `/api/matches/:id/simulate`            Admin-only simulator
                                                                 controls
  --------------------------------------------------------------------------------------

Refer to the API route implementation for request and response schemas.

## Realtime delivery and scoring

The client tracks the last applied delivery sequence and reconnects with
that sequence to request catch-up data. The server replays persisted
deliveries in ascending order and handles live events during replay;
clients should deduplicate by sequence.

Wides and no-balls are treated as illegal deliveries and do not advance
the legal-ball count used for over display. Prediction scoring awards 10
points for an exact bucket and 3 points for an adjacent bucket, with
other outcomes scoring zero.

The demo simulator is intended for demonstration. Run only one simulator
leader per match to avoid multiple independent demo writers.

## Ask the Match and AI behavior

The baseline Ask the Match flow uses facts derived from stored delivery
records and is designed to decline unsupported questions rather than
invent scorecard facts. Commentary is asynchronous and should not block
delivery persistence or broadcast.

Optional provider configuration is available for Gemini, Groq,
OpenRouter, and AWS Bedrock. Provider credentials are not included.
Configure them privately and validate provider output before enabling an
AI integration in a public deployment.

## Testing and verification

Run:

``` bash
npm test
npm run build
```

The current test suite includes shared-logic tests and an API
route-registration smoke test. These do not replace end-to-end testing
against PostgreSQL, Redis, WebSocket clients, and a production-like
deployment.

Before submitting the project, verify authentication and authorization,
reconnect replay, prediction locking/scoring, chat rate
limiting/moderation, mobile responsiveness, and error/loading states.
Record measured performance rather than claiming unmeasured capacity.

## Deployment notes

The frontend and backend are separate deployable services:

-   **Frontend:** deploy `apps/web` to Vercel or another
    Next.js-compatible platform.
-   **API and WebSockets:** deploy `apps/api` to a persistent Node.js
    hosting service that supports WebSockets.
-   **Database:** use a managed PostgreSQL service.
-   **Redis:** use a managed Redis-compatible service when
    cross-instance Pub/Sub is required.

Configure production environment variables in the hosting provider's
dashboard. Set the frontend's API/WebSocket base URLs to the deployed
API address. Do not use `localhost` URLs in a public deployment. Vercel
deployment of the frontend alone does not deploy the Fastify API,
PostgreSQL, or Redis.

## Security and production-readiness

Before public production use, add or verify:

-   Strong secrets stored in a secret manager.
-   HTTPS/WSS and secure deployment headers.
-   Password reset and email verification.
-   A documented CSRF strategy if authentication moves to cookies.
-   Distributed rate limiting and production-grade moderation.
-   Request logging with sensitive-data redaction and observability.
-   Database backups and migration automation.
-   WebSocket heartbeat, connection limits, and backpressure.
-   Simulator leader election and idempotent event handling.
-   End-to-end tests and load tests with measured results.

The local in-memory rate limiter and fallback moderation logic are
development defaults, not production-grade controls.

## Author

**Chandu Shree**\
Computer Science & Engineering

-   GitHub: [Add your GitHub profile](YOUR_GITHUB_PROFILE_URL)
-   Portfolio: [Add your portfolio](YOUR_PORTFOLIO_URL)

------------------------------------------------------------------------

If you are reviewing this project, start with the screenshots, run
instructions, API overview, and testing/production-readiness notes
above.
