import {
	OpenAPIRegistry,
	OpenApiGeneratorV3,
	extendZodWithOpenApi,
} from "@asteasolutions/zod-to-openapi";
import type { OpenAPIObject } from "openapi3-ts/oas30";
import { z } from "zod";

import { env } from "@/config/env";

extendZodWithOpenApi(z);

export const registry = new OpenAPIRegistry();

export const errorResponseSchema = z
	.object({
		data: z.null(),
		errors: z
			.array(
				z.object({
					message: z.string(),
					path: z.string(),
				}),
			)
			.optional(),
		message: z.string(),
		status: z.number().int(),
		success: z.literal(false),
	})
	.openapi("ErrorResponse");

const healthQueueCountsSchema = z
	.object({
		active: z.number().int(),
		completed: z.number().int(),
		failed: z.number().int(),
		waiting: z.number().int(),
	})
	.openapi("HealthQueueCounts");

const healthResponseSchema = z
	.object({
		data: z.object({
			queue: healthQueueCountsSchema,
			queueName: z.string(),
			status: z.literal("ok"),
		}),
		message: z.string(),
		status: z.number().int(),
		success: z.literal(true),
	})
	.openapi("HealthResponse");

let coreOpenApiRegistered = false;

export const registerCoreOpenApi = () => {
	if (coreOpenApiRegistered) {
		return;
	}

	coreOpenApiRegistered = true;
	registry.registerPath({
		method: "get",
		path: "/health",
		responses: {
			200: {
				content: {
					"application/json": {
						schema: healthResponseSchema,
					},
				},
				description: "API and queue health status",
			},
			500: {
				content: {
					"application/json": {
						schema: errorResponseSchema,
					},
				},
				description: "Service failed health check",
			},
		},
		summary: "Check API and queue health",
		tags: ["System"],
	});
};

export const generateOpenAPIDocument = (): OpenAPIObject => {
	const generator = new OpenApiGeneratorV3(registry.definitions);

	return generator.generateDocument({
		info: {
			description:
				"Example backend that queues welcome emails with BullMQ and sends them from a worker using Gmail SMTP.",
			title: "BullMQ Welcome Email API",
			version: "1.0.0",
		},
		openapi: "3.0.0",
		servers: [
			{
				description: "Configured server",
				url: env.API_BASE_URL,
			},
		],
	});
};
