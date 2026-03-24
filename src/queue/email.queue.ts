import { Queue } from "bullmq";

import type { WelcomeEmailRecipient } from "@/api/email/email.validation";
import { getEnv } from "@/config/env";
import { createRedisConnection } from "@/lib/redis";

export const welcomeEmailJobName = "send-welcome-email";

const env = getEnv();

export const welcomeEmailQueue = new Queue<WelcomeEmailRecipient>(env.QUEUE_NAME, {
	connection: createRedisConnection(),
	defaultJobOptions: {
		attempts: env.EMAIL_JOB_ATTEMPTS,
		backoff: {
			type: "exponential",
			delay: env.EMAIL_JOB_BACKOFF_MS,
		},
		removeOnComplete: {
			age: 3600,
			count: 500,
		},
		removeOnFail: {
			age: 86400,
			count: 500,
		},
	},
});

export const addWelcomeEmailJobs = async (recipients: WelcomeEmailRecipient[]) => {
	return welcomeEmailQueue.addBulk(
		recipients.map((recipient, index) => {
			const safeEmail = recipient.email.replace(/[^a-zA-Z0-9]/g, "_");

			return {
				name: welcomeEmailJobName,
				data: recipient,
				opts: {
					jobId: `welcome_${safeEmail}_${Date.now()}_${index}`,
				},
			};
		}),
	);
};

export const closeWelcomeEmailQueue = async () => {
	await welcomeEmailQueue.close();
};
