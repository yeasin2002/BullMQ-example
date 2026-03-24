import { registry } from "@/lib/openapi";

import {
	apiErrorResponseSchema,
	queuedWelcomeEmailResponseSchema,
	welcomeEmailRequestSchema,
} from "./email.validation";

registry.registerPath({
	method: "post",
	path: "/api/emails/welcome",
	tags: ["Emails"],
	summary: "Queue welcome emails",
	description:
		"Accepts an array of recipients and queues one BullMQ job per recipient for asynchronous email delivery.",
	request: {
		body: {
			required: true,
			content: {
				"application/json": {
					schema: welcomeEmailRequestSchema,
				},
			},
		},
	},
	responses: {
		202: {
			description: "Welcome email jobs were queued.",
			content: {
				"application/json": {
					schema: queuedWelcomeEmailResponseSchema,
				},
			},
		},
		400: {
			description: "The request body failed validation.",
			content: {
				"application/json": {
					schema: apiErrorResponseSchema,
				},
			},
		},
		500: {
			description: "The API could not queue the jobs.",
			content: {
				"application/json": {
					schema: apiErrorResponseSchema,
				},
			},
		},
	},
});
