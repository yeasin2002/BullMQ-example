# BullMQ Welcome Email Example

This repository demonstrates one focused background-email flow:

1. A client sends an array of recipients to `POST /api/emails/welcome`
2. The API validates the payload and queues one BullMQ job per unique email
3. Redis stores the jobs
4. A worker renders a React Email template and sends it through Nodemailer

There is no database in this project.

## Stack

- Express 5
- BullMQ + Redis
- Nodemailer + Gmail SMTP
- React Email rendering
- Zod + OpenAPI
- Docker + Docker Compose

## Endpoint

### `POST /api/emails/welcome`

Request body:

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

Success response:

```json
{
  "status": 202,
  "message": "Welcome emails queued successfully.",
  "data": {
    "requestedCount": 2,
    "queuedCount": 2,
    "skippedCount": 0,
    "recipients": [
      {
        "email": "alice@example.com",
        "name": "Alice"
      }
    ],
    "jobIds": [
      "welcome:alice@example.com:1710000000000:0"
    ]
  },
  "success": true
}
```

## Environment

Copy `.env.example` to `.env`.

For Gmail SMTP you must use an App Password, not your normal Gmail password.

If you want to run a local dry run without sending real mail, set `SMTP_TRANSPORT=json`.

## Local Development

```bash
pnpm install
pnpm dev
pnpm dev:worker
```

Useful routes:

- `GET /`
- `GET /health`
- `GET /swagger`
- `GET /scalar`
- `GET /api-docs.json`

## Docker

```bash
docker compose up --build
```

Services:

- `api` on `http://localhost:5000`
- `worker` for background email jobs
- `redis` on `localhost:6379`

## Verification

```bash
pnpm check-types
pnpm check
pnpm build
docker compose config
```

## Notes

- Duplicate emails in the same request are skipped before jobs are created.
- Each queued email gets its own retry policy and backoff.
- The worker rate limit is tuned for SMTP safety instead of maximum throughput.

## Contributor Docs

- See `CONTRIBUTING.md` for contribution rules and PR expectations.
- See `DEVELOPMENT.md` for local setup and day-to-day workflow.
