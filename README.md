# BOTNEX HOST

A starter project for a bot-hosting control panel.

## Architecture
- `web/`: Next.js dashboard, intended for Vercel.
- `worker/`: Python FastAPI worker agent, intended for a persistent Linux VPS.
- `database/schema.sql`: PostgreSQL starter schema.

**Important:** Vercel does not run persistent Discord/Telegram bot processes. Deploy `web/` to Vercel and run `worker/` on a persistent VPS. This starter is a foundation, not a production-hardened multi-tenant hosting service.

## 1. Deploy the dashboard
1. Upload the `web` folder to a GitHub repository (or put its contents at the repository root).
2. Import the repository into Vercel.
3. Set the Root Directory to `web`.
4. Add environment variables:
   - `DATABASE_URL`: Neon PostgreSQL connection string.
   - `WORKER_URL`: HTTPS URL of your worker agent.
   - `WORKER_API_KEY`: long random secret shared with the worker.
5. Deploy.

## 2. Prepare the database
Run `database/schema.sql` in the Neon SQL editor.

## 3. Run the worker on a VPS
1. Install Docker and Docker Compose on a Linux VPS.
2. Copy the `worker/` folder to the VPS.
3. Copy `.env.example` to `.env`.
4. Set a long random `WORKER_API_KEY`.
5. Run `docker compose up -d --build`.

## Current starter limitations
- Dashboard is a functional UI scaffold with bot records stored in PostgreSQL.
- The worker exposes authenticated health/status endpoints and a safe process-control foundation.
- Arbitrary uploaded code execution is intentionally not enabled in this starter. Before allowing users to upload and execute bots, add per-bot containers, CPU/RAM/PID limits, filesystem isolation, network policy, quotas, audit logs, malware controls, and a secure upload pipeline.
- Never put Discord/Telegram tokens in frontend code or commit `.env` files.
- Use only bots and accounts you own or are authorized to operate.
