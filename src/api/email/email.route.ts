import { Router, type Router as ExpressRouter } from "express";

import { sendAccepted } from "@/helpers/response-handler";
import { validateBody } from "@/middleware";

import { enqueueWelcomeEmails } from "./services/enqueue-welcome-emails.service";
import {
	type WelcomeEmailRequest,
	welcomeEmailRequestSchema,
} from "./email.validation";

export const emailRouter: ExpressRouter = Router();

emailRouter.post("/welcome", validateBody(welcomeEmailRequestSchema), async (req, res) => {
	const result = await enqueueWelcomeEmails(req.body as WelcomeEmailRequest);

	return sendAccepted(res, "Welcome emails queued successfully.", result);
});
