import "@/lib/openapi";

import { z } from "zod";

export const welcomeEmailRecipientSchema = z.object({
	email: z
		.string()
		.trim()
		.email("Each recipient must include a valid email address.")
		.openapi({
			example: "jane@example.com",
		}),
	name: z
		.string()
		.trim()
		.min(1, "Recipient name cannot be empty.")
		.max(80, "Recipient name cannot be longer than 80 characters.")
		.optional()
		.openapi({
			example: "Jane Doe",
		}),
});

export const welcomeEmailRequestSchema = z
	.array(welcomeEmailRecipientSchema)
	.min(1, "Provide at least one recipient.")
	.max(100, "You can queue at most 100 recipients per request.");

export const queuedWelcomeEmailResultSchema = z.object({
	requestedCount: z.number().int().openapi({ example: 3 }),
	queuedCount: z.number().int().openapi({ example: 2 }),
	skippedCount: z.number().int().openapi({ example: 1 }),
	recipients: z
		.array(
			z.object({
				email: z.string().email().openapi({ example: "jane@example.com" }),
				name: z.string().openapi({ example: "Jane Doe" }),
			}),
		)
		.openapi({
			example: [
				{
					email: "jane@example.com",
					name: "Jane Doe",
				},
			],
	}),
	jobIds: z.array(z.string()).openapi({ example: ["welcome:jane@example.com:0"] }),
});

export const queuedWelcomeEmailResponseSchema = z.object({
	status: z.number().int().openapi({ example: 202 }),
	success: z.literal(true),
	message: z.string().openapi({ example: "Welcome emails queued successfully." }),
	data: queuedWelcomeEmailResultSchema,
});

export const apiErrorResponseSchema = z.object({
	status: z.number().int().openapi({ example: 400 }),
	success: z.literal(false),
	message: z.string().openapi({ example: "Validation failed" }),
	data: z.null(),
	errors: z
		.array(
			z.object({
				path: z.string().openapi({ example: "0.email" }),
				message: z.string().openapi({
					example: "Each recipient must include a valid email address.",
				}),
			}),
		)
		.optional(),
});

export type WelcomeEmailRequest = z.infer<typeof welcomeEmailRequestSchema>;
export type WelcomeEmailRecipient = z.infer<typeof welcomeEmailRecipientSchema>;
