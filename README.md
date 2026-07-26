# StockPilot AI (MVP)

Centralized inventory management system with WhatsApp notifications and a
conversational chat interface — built as the foundation for an AI-powered
WhatsApp inventory assistant.

## Stack

| Layer      | Technology |
|------------|------------|
| Frontend   | Next.js (App Router) + React + TypeScript + Tailwind CSS |
| Backend    | FastAPI (Python) |
| Database   | PostgreSQL (Supabase-compatible) via SQLAlchemy |
| Auth       | JWT + Role Based Access Control (Admin / Manager / Employee) |
| Messaging  | Meta WhatsApp Cloud API (simulated/logged until credentials are set) |
| Scheduling | APScheduler (daily + weekly reports) |
| Deployment | Docker / docker-compose |

## Project structure

```
stockpilot/
├── backend/
│   └── app/
│       ├── api/          # FastAPI routers (auth, parts, inventory, chat, ...)
│       ├── models/        # SQLAlchemy models
│       ├── schemas/       # Pydantic request/response schemas
│       ├── services/      # Business logic (inventory, reports, chat parser)
│       ├── database/      # DB session + seed script
│       ├── auth/          # JWT + RBAC dependencies
│       ├── scheduler/     # APScheduler jobs
│       └── whatsapp/      # WhatsApp Cloud API client
└── frontend/
    ├── app/                # Next.js routes (dashboard, inventory, chat, ...)
    ├── components/         # Sidebar, Navbar, UI primitives
    ├── hooks/              # useAuth
    └── services/           # API client + TypeScript types
```

## Quick start (Docker)

```bash
cp backend/.env.example backend/.env      # edit as needed
docker compose up --build
```

- Backend: http://localhost:8000 (docs at `/docs`)
- Frontend: http://localhost:3000

The backend auto-creates tables on startup for local development. Run the
seed script once the containers are up to get a login and sample data:

```bash
docker compose exec backend python -m app.database.seed
```

Login with **admin@stockpilot.ai / Admin@123**.

## Quick start (without Docker)

**Backend**
```bash
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # point DATABASE_URL at your Postgres/Supabase instance
python -m app.database.seed   # creates tables + admin user + sample parts
uvicorn main:app --reload
```

**Frontend**
```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev
```

## Core features implemented in this MVP

- Central inventory: create/update/delete/search/filter/paginate parts
- Stock In / Stock Out / Manual Stock Update, each writing an immutable
  transaction log entry (previous stock → new stock)
- Automatic low-stock alerts (`current_stock <= minimum_stock`), stored in
  the Alerts table and sent to WhatsApp (or logged, if not configured)
- Daily report (6 PM) and weekly report (Monday 8 AM) via APScheduler,
  also viewable in the dashboard
- Chat Assistant page that parses commands like "Add 20 Bearings",
  "Sold 5 Bearings", "Update Bearing stock to 120", "Search Alternator",
  "Show low stock", "Inventory Report" using regex/keyword matching
  (`app/services/chat_parser.py`) and executes the matching inventory
  operation. This endpoint (`POST /chat`) is designed to receive real
  WhatsApp webhook messages unchanged once that's wired up.
- JWT auth with role-based access control (Admin/Manager/Employee)
- Every inventory mutation is logged; every HTTP request is logged via
  middleware

## API overview

Full interactive docs are served at `/docs` (Swagger) once the backend is
running. Key endpoints:

```
POST   /auth/register            POST /auth/login          GET /auth/me
GET    /parts                    POST /parts                GET/PUT/DELETE /parts/{id}
POST   /inventory/stock-in       POST /inventory/stock-out  PUT /inventory/update
GET    /inventory/search
GET    /transactions
GET    /alerts
GET    /dashboard/summary
GET    /reports/daily            GET /reports/weekly
POST   /chat
GET    /suppliers                POST/PUT/DELETE /suppliers/{id}
GET    /users (Admin only)       POST /users (Admin only)
```

## WhatsApp setup

Set these in `backend/.env`:

```
WHATSAPP_TOKEN=your-meta-cloud-api-token
WHATSAPP_PHONE_NUMBER_ID=your-phone-number-id
WHATSAPP_ADMIN_NUMBERS=911234567890,919876543210
```

Until these are set, the app runs in simulated mode: all outgoing messages
are written to the backend logs instead of sent, so you can develop and
test everything else without a live WhatsApp Business account.

## Roadmap (next phases)

This MVP intentionally does not include everything from the original
brief in one pass — it establishes a clean, working foundation. Suggested
next phases, in order:

1. **Alembic migrations** — replace `create_all()` with versioned migrations
   before production use.
2. **Incoming WhatsApp webhook** — wire `POST /chat`'s logic into a real
   Meta webhook endpoint so customers can message the business number directly.
3. **AI-powered chat parsing** — swap `chat_parser.parse_message()` for an
   LLM call (OpenAI or Claude); the rest of the system doesn't need to change.
4. **Richer dashboard analytics** — trend charts, per-category breakdowns.
5. **Audit/request logging to persistent storage** (currently stdout only).
6. **Automated tests** — pytest for backend services, Playwright/RTL for frontend.
7. **shadcn/ui component adoption** — the frontend currently uses small
   hand-rolled primitives styled to match shadcn conventions; running the
   shadcn CLI can swap these in directly if richer components are needed.
