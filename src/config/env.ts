import "dotenv/config";

import { z } from "zod";

const envSchema = z.object({
	API_BASE_URL: z.string().url().default("http://localhost:4000"),
	APP_NAME: z.string().min(1).default("BullMQ Email Example"),
	CORS_ORIGIN: z.string().default("*"),
	EMAIL_JOB_ATTEMPTS: z.coerce.number().int().positive().default(3),
	EMAIL_JOB_BACKOFF_MS: z.coerce.number().int().positive().default(3000),
	EMAIL_RATE_LIMIT_DURATION_MS: z.coerce.number().int().positive().default(1000),
	EMAIL_RATE_LIMIT_MAX: z.coerce.number().int().positive().default(5),
	EMAIL_WORKER_CONCURRENCY: z.coerce.number().int().positive().max(50).default(2),
	NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
	PORT: z.coerce.number().int().positive().default(4000),
	QUEUE_NAME: z.string().min(1).default("welcome-email"),
	REDIS_HOST: z.string().min(1).default("127.0.0.1"),
	REDIS_PASSWORD: z.string().optional(),
	REDIS_PORT: z.coerce.number().int().positive().default(6379),
	REDIS_URL: z.string().url().optional(),
	SMTP_FROM: z.string().optional(),
	SMTP_HOST: z.string().min(1).default("smtp.gmail.com"),
	SMTP_PASS: z.string().optional(),
	SMTP_PORT: z.coerce.number().int().positive().default(587),
	SMTP_SECURE: z
		.enum(["true", "false"])
		.default("false")
		.transform((value) => value === "true"),
	SMTP_TRANSPORT: z.enum(["gmail", "json"]).default("gmail"),
	SMTP_USER: z.string().optional(),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
	const message = parsedEnv.error.issues
		.map((issue) => `${issue.path.join(".")}: ${issue.message}`)
		.join(", ");

	throw new Error(`Invalid environment configuration: ${message}`);
}

const environment = parsedEnv.data;

if (environment.SMTP_TRANSPORT === "gmail") {
	if (!environment.SMTP_USER || !environment.SMTP_PASS) {
		throw new Error(
			"SMTP_USER and SMTP_PASS are required when SMTP_TRANSPORT is set to gmail.",
		);
	}
}

export const env = {
	...environment,
	SMTP_FROM:
		environment.SMTP_FROM ??
		`${environment.APP_NAME} <${environment.SMTP_USER ?? "support@example.com"}>`,
};

export const getCorsOrigins = () => {
	const origins = env.CORS_ORIGIN.split(",")
		.map((origin) => origin.trim())
		.filter(Boolean);

	if (origins.includes("*")) {
		return true;
	}

	return origins;
};

export const getEnv = () => env;
