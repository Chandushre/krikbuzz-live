<div align="center">

# 🏏 KRIKBUZZ LIVE

### The game never stops.

**A real-time cricket match centre powered by fans and AI.**

[![GitHub](https://img.shields.io/badge/GitHub-Chandushre-181717?style=for-the-badge&logo=github)](https://github.com/Chandushre)
[![Repository](https://img.shields.io/badge/Project-Krikbuzz%20Live-7ED957?style=for-the-badge)](https://github.com/Chandushre/krikbuzz-live)

</div>

---

## 📌 About the Project

Krikbuzz Live is a full-stack cricket match centre designed to bring live match updates, ball-by-ball delivery tracking, fan predictions, leaderboard rankings, chat, and match-focused Q&A into one responsive application.

The project is implemented as a TypeScript monorepo with a **Next.js frontend**, **Fastify backend**, **PostgreSQL database**, **Prisma ORM**, **WebSockets**, and **Redis Pub/Sub**.

> **Project scope:** The current application includes a demo match simulator for development and demonstration. It is not connected to a verified external live-cricket data provider and has not been externally load-tested or certified as production-ready. Optional AI providers require configuration and validation.

## ✨ Features

- **Live match dashboard** — scoreboard, current run rate, overs, and recent deliveries.
- **Ball-by-ball feed** — delivery updates streamed to connected clients.
- **Realtime reconnect replay** — clients can request missed deliveries using sequence numbers.
- **Match predictions** — predict the runs scored in an upcoming over.
- **Leaderboard** — points and prediction accuracy.
- **Fan chat** — authenticated chat with rate limiting and moderation checks.
- **Ask the Match** — Q&A designed to use facts from stored delivery records.
- **Authentication and roles** — JWT-based authentication with fan/admin access.
- **Demo simulator** — generates match deliveries for local demonstrations.

## 🖥️ Application Screenshots

### 1. Sign in

![Krikbuzz Live sign-in screen](docs/screenshots/login.webp)

### 2. Live match dashboard

![Krikbuzz Live dashboard showing India vs Australia scoreboard](docs/screenshots/dashboard.webp)

### 3. Ball-by-ball feed and leaderboard

![Krikbuzz Live ball-by-ball feed and leaderboard](docs/screenshots/live-feed-leaderboard.webp)

### 4. Match predictions

![Krikbuzz Live predictions interface](docs/screenshots/predictions.webp)

### 5. Fan chat

![Krikbuzz Live fan chat interface](docs/screenshots/fan-chat.webp)

### 6. Ask the Match

![Krikbuzz Live Ask the Match interface](docs/screenshots/ask-the-match.webp)

## 🧰 Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | Next.js 15, React 19, TypeScript, Tailwind CSS |
| Backend | Node.js, Fastify, Zod |
| Database | PostgreSQL, Prisma ORM |
| Realtime | WebSockets |
| Pub/Sub | Redis |
| Authentication | JWT, bcrypt |
| Optional AI providers | Gemini, Groq, OpenRouter, AWS Bedrock |

## 🏗️ Architecture

```mermaid
flowchart LR
    Browser[Next.js Web Client] <-->|REST + JWT| API[Fastify API]
    Browser <-->|WebSocket| WS[Realtime WebSocket Hub]
    API --> DB[(PostgreSQL)]
    API <--> Redis[(Redis Pub/Sub)]
    API --> Simulator[Demo Match Simulator]
    Simulator --> DB
    Simulator --> WS
    API --> AI[Optional AI Adapter]
```

## 📁 Repository Structure

```text
krikbuzz-live/
├── apps/
│   ├── web/                 # Next.js frontend
│   └── api/                 # Fastify REST API and WebSocket server
├── packages/
│   └── shared/              # Shared types and cricket logic
├── scripts/                 # Development and verification scripts
├── docs/
│   └── screenshots/         # Application screenshots
├── docker-compose.yml
├── .env.example
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 20.10 or later (Node.js 22 LTS recommended)
- npm 10 or later
- Docker Desktop or Docker Engine with Docker Compose

### 1. Clone the repository

```bash
git clone https://github.com/Chandushre/krikbuzz-live.git
cd krikbuzz-live
```

### 2. Configure environment variables

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

macOS/Linux:

```bash
cp .env.example .env
```

Edit `.env` and replace the development `JWT_SECRET` and `ADMIN_PASSWORD` with strong private values. If the API workspace requires its own environment file, create `apps/api/.env` with the required settings.

**Never commit `.env` files, passwords, tokens, or API keys.** Use `.env.example` only as a template.

### 3. Start PostgreSQL and Redis

```bash
docker compose up -d
```

### 4. Install dependencies

```bash
npm install
```

### 5. Generate Prisma Client and apply migrations

```bash
npm run db:generate
npm run db:migrate
```

### 6. Seed the administrator account

```bash
npm run seed:admin
```

### 7. Start the application

```bash
npm run dev
```

- Frontend: http://localhost:3000
- API health check: http://localhost:4000/api/health

The demo simulator creates a `demo` match and periodically emits deliveries. It is intended for local demonstration, not as a verified external cricket data feed.

## 🔌 API Overview

Except for health and authentication signup/login, API routes require a bearer token.

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | API health check |
| `POST` | `/api/auth/signup` | Register a fan account |
| `POST` | `/api/auth/login` | Authenticate and receive a token |
| `GET` | `/api/matches` | List available matches |
| `GET` | `/api/matches/:id/balls?since=N` | Retrieve deliveries after sequence `N` |
| `WS` | `/ws?matchId=demo&since=N&token=JWT` | Replay and stream live deliveries |
| `POST` | `/api/matches/:id/predictions` | Submit a match prediction |
| `GET` | `/api/matches/:id/leaderboard` | Retrieve leaderboard standings |
| `GET` | `/api/matches/:id/chat` | Retrieve recent chat messages |
| `POST` | `/api/matches/:id/chat` | Submit a chat message |
| `POST` | `/api/matches/:id/ask` | Ask about stored match data |
| `POST` | `/api/matches/:id/simulate` | Admin-only simulator controls |

Refer to the API implementation for exact request and response schemas.

## 🧮 Prediction Scoring

- Exact prediction: **10 points**
- Adjacent prediction: **3 points**
- Other outcomes: **0 points**

Predictions lock when the selected over begins. Scoring is designed to avoid repeatedly scoring the same prediction.

## ⚡ Realtime Design

Each delivery has an increasing sequence number. A reconnecting client sends its last applied sequence so the server can replay missed persisted deliveries in ascending order and resume live updates. Clients should deduplicate deliveries by sequence number.

Redis Pub/Sub supports event fan-out when Redis is configured. Pub/Sub is not a durable event store; production deployments should validate replay behavior during process restarts and subscriber interruptions.

## 🤖 AI and Data Grounding

The baseline commentary and moderation behavior can use deterministic local fallbacks. Optional provider adapters support Gemini, Groq, OpenRouter, and AWS Bedrock through environment configuration.

Ask the Match is designed to answer from facts computed from stored delivery records and decline unsupported questions. AI output should be validated against those facts before being shown to users. Provider credentials are not included in this repository.

## 🧪 Testing

Run the configured tests and build:

```bash
npm test
npm run build
```

The configured tests include shared-logic tests and an API route-registration smoke test. These do not replace end-to-end testing against PostgreSQL, Redis, WebSocket clients, and a production-like deployment.

## ☁️ Deployment Notes

The frontend and backend are separate services:

- **Frontend:** `apps/web` can be deployed to Vercel or another Next.js-compatible platform.
- **Backend and WebSockets:** `apps/api` requires a persistent Node.js hosting service that supports WebSockets.
- **Database:** use a managed PostgreSQL instance.
- **Redis:** use a managed Redis-compatible service when cross-instance Pub/Sub is needed.

Configure production environment variables in the hosting dashboards and set frontend API/WebSocket URLs to the deployed backend. Do not use `localhost` URLs in a public deployment.

**Deploying the frontend to Vercel alone does not deploy the Fastify API, PostgreSQL, or Redis.**

## 🔐 Security and Production Readiness

Before production use, review and implement:

- Strong secrets stored in a secret manager.
- HTTPS/WSS and secure deployment headers.
- Password reset and email verification.
- A suitable CSRF strategy if authentication moves to cookies.
- Distributed rate limiting and production-grade moderation.
- Request logging with sensitive-data redaction and observability.
- Database backups and automated migration workflows.
- WebSocket heartbeat, connection limits, and backpressure.
- Simulator leader election and idempotent event handling.
- End-to-end and load testing.

The local in-memory rate limiter and fallback moderation logic are development defaults, not production-grade controls. Do not claim production capacity without measured load-test results.

## 👩‍💻 Author

**Chandu Shree**  
Computer Science and Engineering

- GitHub: [Chandushre](https://github.com/Chandushre)
- Project repository: [Krikbuzz Live](https://github.com/Chandushre/krikbuzz-live)

---

<div align="center">

**Krikbuzz Live — The game never stops. 🏏**

</div>
