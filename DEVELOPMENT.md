# Development Guide

## Overview

This project has two runtime processes:

1. API server
2. Worker

The API accepts requests and pushes jobs into Redis. The worker consumes those jobs and sends emails.

## Setup

### 1. Install dependencies

```bash
pnpm install
```

### 2. Create your env file

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

### 3. Choose a mail mode

For real Gmail SMTP:

- `SMTP_TRANSPORT=gmail`
- set `SMTP_USER`
- set `SMTP_PASS`
- set `SMTP_FROM`

For local dry runs:

- `SMTP_TRANSPORT=json`

## Start The Project

### Option 1: Local processes

Terminal 1:

```bash
pnpm dev
```

Terminal 2:

```bash
pnpm dev:worker
```

### Option 2: Docker

```bash
docker compose up --build
```

If host port `4000` is busy:

```bash
API_PUBLISHED_PORT=4010 docker compose up --build
```

## Main Routes

- `GET /`
- `GET /health`
- `GET /swagger`
- `GET /scalar`
- `GET /api-docs.json`
- `POST /api/emails/welcome`

## Example Request

```json
[
  {
    "name": "Alice",
    "email": "alice@example.com"
  },
  {
    "name": "Bob",
    "email": "bob@example.com"
  }
]
```

## How The Code Is Organized

### `src/app.ts`

Creates the Express app, registers middleware, mounts routes, and exposes docs and health endpoints.

### `src/api/email/`

Contains the HTTP layer for the email feature:

- route
- validation
- OpenAPI registration
- queue-enqueue service

### `src/queue/`

Contains BullMQ queue and worker code:

- queue configuration
- retry settings
- rate limiting
- worker startup

### `src/email/`

Contains email rendering and send logic:

- React Email template
- rendering to HTML/text
- Nodemailer integration

### `src/config/env.ts`

Parses and validates environment variables in one place.

### `src/lib/`

Shared infrastructure utilities such as logger, Redis connection config, and OpenAPI helpers.

## Common Tasks

### Change the request body

Update:

- `src/api/email/email.validation.ts`
- `src/api/email/email.openapi.ts`
- `src/api/email/services/enqueue-welcome-emails.service.ts`

### Change queue behavior

Update:

- `src/queue/email.queue.ts`
- `src/queue/email.worker.ts`

Examples:

- retry count
- backoff delay
- worker concurrency
- rate limiting

### Change the email template

Update:

- `src/email/welcome-email.tsx`
- `src/email/send-welcome-email.tsx`

### Add new environment variables

Update:

- `src/config/env.ts`
- `.env.example`
- docs if needed

## Verification

Run these before finishing work:

```bash
pnpm check-types
pnpm check
pnpm build
```

If you changed the request or worker flow, also send a real or dry-run request through the API while the worker is running.
