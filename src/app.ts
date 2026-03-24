import { apiReference } from "@scalar/express-api-reference";
import cors from "cors";
import express, { type Express } from "express";
import morgan from "morgan";
import { createServer, type Server } from "node:http";
import { pathToFileURL } from "node:url";
import swaggerUi from "swagger-ui-express";

import { apiRouter } from "@/api";
import { getEnv } from "@/config/env";
import { sendSuccess } from "@/helpers/response-handler";
import { closeWelcomeEmailQueue, welcomeEmailQueue } from "@/queue/email.queue";
import { logError, logInfo, morganStream } from "@/lib/logger";
import { morganDevFormat } from "@/lib/morgan";
import { generateOpenAPIDocument, registerCoreOpenApi } from "@/lib/openapi";
import { errorHandler, notFoundHandler } from "@/middleware";

export const createApp = (): Express => {
	const env = getEnv();

	registerCoreOpenApi();

	const openApiDocument = generateOpenAPIDocument();
	const app = express();
	const corsOrigin =
		env.CORS_ORIGIN === "*"
			? "*"
			: env.CORS_ORIGIN.split(",").map((origin) => origin.trim());

	app.use(express.json());
	app.use(express.urlencoded({ extended: true }));
	app.use(morgan(morganDevFormat, { stream: morganStream }));
	app.use(
		cors({
			origin: corsOrigin,
			methods: ["GET", "POST", "OPTIONS"],
		}),
	);

	app.get("/", (_req, res) => {
		return sendSuccess(res, 200, "BullMQ email example is running", {
			apiDocs: "/api-docs.json",
			endpoint: "POST /api/emails/welcome",
			scalar: "/scalar",
			swagger: "/swagger",
		});
	});

	app.get("/health", async (_req, res, next) => {
		try {
			const queueCounts = await welcomeEmailQueue.getJobCounts(
				"waiting",
				"active",
				"completed",
				"failed",
			);

			return sendSuccess(res, 200, "Service is healthy", {
				queue: queueCounts,
				queueName: welcomeEmailQueue.name,
				status: "ok",
			});
		} catch (error) {
			return next(error);
		}
	});

	app.use("/api", apiRouter);
	app.use("/swagger", swaggerUi.serve, swaggerUi.setup(openApiDocument));
	app.use(
		"/scalar",
		apiReference({
			theme: "deepSpace",
			content: openApiDocument,
		}),
	);
	app.get("/api-docs.json", (_req, res) => {
		res.setHeader("Content-Type", "application/json");
		res.send(openApiDocument);
	});

	app.use(notFoundHandler);
	app.use(errorHandler);

	return app;
};

export const startServer = async (): Promise<Server> => {
	const env = getEnv();
	const app = createApp();
	const server = createServer(app);

	await new Promise<void>((resolve) => {
		server.listen(env.PORT, () => {
			logInfo("API server started", {
				port: env.PORT,
				apiBaseUrl: env.API_BASE_URL,
				swaggerUrl: `${env.API_BASE_URL}/swagger`,
				scalarUrl: `${env.API_BASE_URL}/scalar`,
			});
			resolve();
		});
	});

	const shutdown = async (signal: string) => {
		logInfo("Shutting down API server", { signal });
		await new Promise<void>((resolve) => {
			server.close(() => resolve());
		});
		await closeWelcomeEmailQueue();
		process.exit(0);
	};

	for (const signal of ["SIGINT", "SIGTERM"]) {
		process.once(signal, () => {
			void shutdown(signal);
		});
	}

	return server;
};

const isMainModule =
	Boolean(process.argv[1]) &&
	import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMainModule) {
	startServer().catch((error) => {
		logError("Unable to start API server", error);
		process.exit(1);
	});
}
