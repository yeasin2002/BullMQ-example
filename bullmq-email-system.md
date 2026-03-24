# BullMQ Email Queue System

## Overview

This repository demonstrates a small production-style email flow using BullMQ, Redis, Nodemailer, and React Email.

Main request path:

`Client -> API -> BullMQ queue -> Worker -> Nodemailer SMTP -> Inbox`

## Runtime Pieces

- `src/app.ts`
  Runs the Express API and the OpenAPI docs.
- `src/api/email`
  Holds the route, validation, and OpenAPI registration for the one public endpoint.
- `src/queue/email.queue.ts`
  Creates the BullMQ queue and default retry settings.
- `src/queue/email.worker.ts`
  Runs the worker process with concurrency and rate limiting.
- `src/email`
  Contains the welcome email template and send logic.

## Flow

1. `POST /api/emails/welcome` receives an array of recipients.
2. The API validates and normalizes the list.
3. One BullMQ job is created per unique recipient.
4. The worker renders HTML and plain text from the React Email template.
5. Nodemailer sends the email with Gmail SMTP.

## Queue Defaults

- `attempts`: `3`
- `backoff`: exponential
- `removeOnComplete`: keep recent successes for one hour
- `removeOnFail`: keep recent failures for one day
- `limiter`: worker-side SMTP rate limiting

## Docker Topology

```yaml
services:
  redis:
    image: redis:7-alpine

  api:
    build: .
    command: node dist/app.js

  worker:
    build: .
    command: node dist/queue/email.worker.js
```

## Scaling Notes

- Add more `worker` replicas to increase throughput.
- Keep the API stateless; it should only validate and enqueue.
- Split queues only when you add distinct job classes with different throughput or retry requirements.

## Production Concerns

- Gmail has strict sending limits, so the worker limiter matters.
- SMTP failures should be retried by the queue, not by request handlers.
- Queue payloads should stay small. Only pass the recipient data required to render and send the email.
- Add Bull Board or queue metrics later if you want deeper operational visibility.
