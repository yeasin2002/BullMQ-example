<!-- Product -->

# Product Overview

A backend API service that demonstrates production-grade BullMQ queue system integration with React Email templates and Nodemailer for email processing. This will be a example repository.

This project demonstrates a **production-style background email system** using:

- BullMQ → job queue
- React Email → email template rendering
- Nodemailer → email delivery
- Gmail SMTP → free email sending (no credit card)

The goal is to show how to **decouple email sending from your main API** and process it asynchronously using a worker.

## Key Features

- **Queue Management**: Production-ready BullMQ implementation with Redis
- **Email System**: React Email templates with Nodemailer integration
- **API Documentation**: Auto-generated OpenAPI/Swagger documentation
- **Modular Architecture**: Clean separation of concerns with services, routes, and middleware

## Core Purpose

This project serves as a reference implementation for building scalable Node.js applications with:

- Asynchronous job processing
- Email template rendering and delivery
- RESTful API design patterns
- Comprehensive validation and error handling

<!-- Structure -->

# Project Structure

## Directory Organization

```
src/
├── api/                    # API modules (feature-based)
│   └── {module}/
│       ├── {module}.route.ts      # Express routes
│       ├── {module}.validation.ts # Zod schemas
│       ├── {module}.openapi.ts    # OpenAPI specs
│       └── services/              # Business logic
│           └── {module}.service.ts
├── app.ts                  # Application entry point
├── data/                   # Data access layer
│   └── models/             # Mongoose models
├── helpers/                # Utility functions
├── lib/                    # Core libraries & configs
└── middleware/             # Express middleware
    └── common/             # Shared middleware
```

## Module Structure Pattern

Each API module follows this consistent structure:

- **Routes** (`*.route.ts`): Express router with endpoint definitions
- **Validation** (`*.validation.ts`): Zod schemas with OpenAPI extensions
- **OpenAPI** (`*.openapi.ts`): API documentation registration
- **Services** (`services/*.service.ts`): Business logic and request handlers

## Key Conventions

### File Naming

- Use kebab-case for directories and files
- Module files prefixed with module name (e.g., `user.route.ts`)
- Service files in dedicated `services/` subdirectory

### Response Handling

- Use standardized response helpers from `@/helpers/response-handler`
- All responses follow `ApiResponse<T>` interface structure
- Consistent error handling with proper HTTP status codes

### Validation & OpenAPI

- Extend Zod schemas with OpenAPI metadata using `extendZodWithOpenApi`
- Register all schemas and paths in OpenAPI registry
- Use validation middleware for request validation

### Path Aliases

- `@/*` maps to `./src/*` for clean imports
- Prefer absolute imports over relative paths

## Special Directories

- **uploads/**: Static file storage
- **.agents/**: AI assistant skills and configurations
- **.kiro/**: Kiro IDE steering rules
- **.ruler/**: Project structure and convention rules

<!-- Tech -->

# Technology Stack

## Core Technologies

- **Runtime**: Node.js with TypeScript (ESNext modules)
- **Framework**: Express.js v5
- **Database**: MongoDB with Mongoose ODM
- **Queue System**: BullMQ with Redis (ioredis client)
- **Email**: Nodemailer + React Email templates
- **Validation**: Zod with OpenAPI integration
- **Authentication**: JWT with bcryptjs

## Build System & Tools

- **Build Tool**: tsdown (TypeScript bundler)
- **Package Manager**: pnpm
- **Linting**: oxlint + Biome formatter
- **Git Hooks**: Husky with lint-staged
- **Development**: tsx (TypeScript execution)

## Common Commands

```bash
# Development
pnpm dev              # Start development server with tsx watch
pnpm dev:b            # Start with Bun hot reload

# Building & Production
pnpm build            # Build with tsdown
pnpm start            # Start production server
pnpm compile          # Create standalone executable with Bun

# Code Quality
pnpm check            # Run oxlint
pnpm check-types      # TypeScript type checking
pnpm format           # Format code with Biome

# Project Tools
pnpm generate:module  # Generate new API module
pnpm ruler:apply      # Apply project structure rules
```

## Key Libraries

| Purpose                        | Package Name        |
| ------------------------------ | ------------------- |
| Queue system                   | bullmq              |
| Redis client (peer dep)        | ioredis             |
| Email sending                  | nodemailer          |
| React Email renderer           | @react-email/render |
| React (required for templates) | react               |
| React DOM (required)           | react-dom           |
| Container           | Docker           |

## Available Skills

Skills are available in `.agents/skills/` directory, and get all available skills list and metadata from `./skills-lock.json`
