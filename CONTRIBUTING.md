# Contributing

## Purpose

This repository is a small reference project for one specific backend flow:

- accept an array of recipients
- queue one BullMQ job per unique email
- render a welcome email
- send it from a worker

Keep contributions aligned with that goal. Favor clarity and maintainability over adding generic framework scaffolding.

## Before You Start

1. Read `README.md`.
2. Copy `.env.example` to `.env`.
3. Use `SMTP_TRANSPORT=json` if you want to work locally without sending real emails.
4. Install dependencies with `pnpm install`.

## Local Workflow

Run the API:

```bash
pnpm dev
```

Run the worker in a second terminal:

```bash
pnpm dev:worker
```

Useful checks:

```bash
pnpm check-types
pnpm check
pnpm build
```

## Docker Workflow

Run the full stack:

```bash
docker compose up --build
```

If port `4000` is already in use:

```bash
API_PUBLISHED_PORT=4010 docker compose up --build
```

## Project Rules

- Keep the code functional. Do not introduce service classes or controller classes for this example.
- Keep files separated by responsibility, but do not split out tiny files with almost no value.
- Validate request input with Zod.
- Keep the API thin and move queueing or email logic into small service/helper modules.
- Do not introduce a database layer unless the scope of the repository changes.
- Prefer simple, explicit code over abstract patterns.

## Where To Change Things

- API route and request contract: `src/api/email/`
- Queue setup and worker behavior: `src/queue/`
- Email rendering and sending: `src/email/`
- Env parsing and infrastructure config: `src/config/` and `src/lib/`
- App bootstrap, docs, and middleware: `src/app.ts` and `src/middleware/`

## Pull Request Checklist

- The change still matches the repository purpose.
- README or docs are updated if behavior changed.
- `.env.example` is updated if new config was added.
- `pnpm check-types` passes.
- `pnpm check` passes.
- `pnpm build` passes.
- If you changed queue or email flow, you tested the API and worker together.

## Testing Changes Safely

For safe local testing, use:

```bash
SMTP_TRANSPORT=json
```

That exercises the queue, worker, rendering, and send path without sending a real email.
