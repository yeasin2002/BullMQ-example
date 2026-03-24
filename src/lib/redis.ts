import { getEnv } from "@/config/env";

export const createRedisConnection = () => {
	const env = getEnv();

	if (env.REDIS_URL) {
		const redisUrl = new URL(env.REDIS_URL);

		return {
			db:
				redisUrl.pathname && redisUrl.pathname !== "/"
					? Number(redisUrl.pathname.slice(1))
					: undefined,
			host: redisUrl.hostname,
			maxRetriesPerRequest: null,
			password: redisUrl.password || undefined,
			port: redisUrl.port ? Number(redisUrl.port) : 6379,
		};
	}

	return {
		host: env.REDIS_HOST,
		maxRetriesPerRequest: null,
		password: env.REDIS_PASSWORD || undefined,
		port: env.REDIS_PORT,
	};
};
