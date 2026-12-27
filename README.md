# StockPilot

StockPilot is an inventory and operations workspace for small retailers and wholesalers. The project is being built incrementally, starting with a secure, testable application foundation.

> **Current status:** Phase 1 foundation. The API health endpoints and initial web shell are implemented. Authentication, inventory workflows, WhatsApp messaging, alerts and analytics are not implemented yet.

## Technology

| Layer | Technology |
| --- | --- |
| Web | Next.js 15, React 19, TypeScript, Tailwind CSS |
| API | FastAPI, Python 3.12 |
| Data access | SQLAlchemy 2 |
| Database | PostgreSQL 16 |
| Tests / lint | pytest, HTTPX, Ruff |
| Local orchestration | Docker Compose |
| CI | GitHub Actions |

## Repository layout

```text
backend/
  app/
    core/config.py       # Environment-based settings
    db/session.py        # SQLAlchemy engine and session dependency
    main.py              # FastAPI app and health endpoints
  tests/                 # API smoke tests
  Dockerfile
frontend/
  app/                   # Next.js App Router application
  Dockerfile
.github/workflows/
  ci.yml                 # Backend checks and frontend production build
  telegram-test.yml      # Manual Telegram delivery test
docker-compose.yml
.env.example
```

## Run locally with Docker

1. Install Docker Desktop (or Docker Engine with the Compose plugin).
2. Copy the root environment template: `cp .env.example .env` (Windows PowerShell: `Copy-Item .env.example .env`).
3. Edit `.env`. Set a strong, URL-safe `POSTGRES_PASSWORD` and a randomly generated `JWT_SECRET_KEY` of at least 32 characters. Never commit `.env`.
4. Start the stack: `docker compose up --build`.
5. Open:
   - Web workspace: http://localhost:3000
   - API health: http://localhost:8000/health
   - API readiness (includes database): http://localhost:8000/health/ready
   - Interactive API docs: http://localhost:8000/docs

Stop with `docker compose down`. Add `-v` only if you intentionally want to delete the local PostgreSQL volume and its data.

## Run checks without Docker

Backend (Python 3.12 recommended):

```bash
cd backend
python -m venv .venv
# Activate the environment, then:
pip install -r requirements.txt
ruff check app tests
pytest
```

Frontend (Node.js 20):

```bash
cd frontend
npm install
npm run build
```

## API endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/` | API metadata |
| GET | `/health` | Liveness check; does not require the database |
| GET | `/health/ready` | Readiness check; verifies database connectivity |

## Environment and security notes

- Secrets and local environment files are excluded by `.gitignore`; only example templates are committed.
- Docker Compose intentionally refuses to start without `POSTGRES_PASSWORD` and `JWT_SECRET_KEY`.
- The JWT secret setting is reserved for the authentication phase; token issuance and authentication are not implemented in this phase.
- The development-only default in backend settings is not suitable for deployment. Set a strong secret through the environment before adding authentication.
- Use URL-safe characters for the database password in the Compose connection URL. Never put real credentials in source code, README files, screenshots or issue comments.
- CORS currently allows the local web origin. Review and restrict origins for each deployed environment.
- This starter is not yet production-hardened. Add migrations, non-root containers, rate limiting, secret management, observability and deployment-specific policies before production use.

## Roadmap

- [x] Phase 1 — Project structure, configuration, database connection foundation, health endpoints, web shell, Docker Compose and CI checks
- [ ] Phase 2 — User accounts, password hashing, JWT authentication and role-based access control
- [ ] Phase 3 — Products, categories, suppliers, stock movements and immutable inventory history
- [ ] Phase 4 — Low-stock alerts, dashboard metrics and scheduled reports
- [ ] Phase 5 — WhatsApp Cloud API webhooks and natural-language inventory assistant
- [ ] Phase 6 — Alembic migrations, expanded automated tests, security hardening and deployment

## Development workflow

Application changes are developed on feature branches and proposed through pull requests. GitHub Actions runs backend tests/lint and a frontend production build for review. Telegram delivery has a separate manually triggered workflow; it is a notification test, not an autonomous development agent.
