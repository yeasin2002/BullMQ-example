import "dotenv/config";

import { Worker } from "bullmq";

import type { WelcomeEmailRecipient } from "@/api/email/email.validation";
import { getEnv } from "@/config/env";
import { sendWelcomeEmail } from "@/email/send-welcome-email";
import { logError, logInfo } from "@/lib/logger";
import { verifyMailTransport } from "@/lib/nodemailer";
import { createRedisConnection } from "@/lib/redis";

const env = getEnv();

export const createWelcomeEmailWorker = () => {
	const worker = new Worker<WelcomeEmailRecipient>(
		env.QUEUE_NAME,
		async (job) => sendWelcomeEmail(job.data),
		{
			connection: createRedisConnection(),
			concurrency: env.EMAIL_WORKER_CONCURRENCY,
			limiter: {
				max: env.EMAIL_RATE_LIMIT_MAX,
				duration: env.EMAIL_RATE_LIMIT_DURATION_MS,
			},
		},
	);

	worker.on("completed", (job) => {
		logInfo("Welcome email job completed", {
			jobId: job.id,
			email: job.data.email,
		});
	});

	worker.on("failed", (job, error) => {
		logError("Welcome email job failed", error, {
			jobId: job?.id,
			email: job?.data.email,
		});
	});

	return worker;
};

export const startWelcomeEmailWorker = async () => {
	await verifyMailTransport();
	const worker = createWelcomeEmailWorker();

	await worker.waitUntilReady();
	logInfo("Welcome email worker is ready", {
		queueName: env.QUEUE_NAME,
		concurrency: env.EMAIL_WORKER_CONCURRENCY,
	});

	const shutdown = async (signal: string) => {
		logInfo("Shutting down welcome email worker", { signal });
		await worker.close();
		process.exit(0);
	};

	for (const signal of ["SIGINT", "SIGTERM"]) {
		process.once(signal, () => {
			void shutdown(signal);
		});
	}

	return worker;
};

if (
	process.argv[1]?.endsWith("email.worker.ts") ||
	process.argv[1]?.endsWith("email.worker.js") ||
	process.argv[1]?.endsWith("email.worker.mjs")
) {
	startWelcomeEmailWorker().catch((error) => {
		logError("Unable to start welcome email worker", error);
		process.exit(1);
	});
}
