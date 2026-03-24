import type { NextFunction, Request, Response } from "express";
import { z } from "zod";

import { sendError } from "@/helpers/response-handler";

const formatValidationErrors = (issues: z.ZodIssue[]) => {
	return issues.map((issue) => ({
		message: issue.message,
		path: issue.path.join(".") || "body",
	}));
};

export const validateBody = <Schema extends z.ZodTypeAny>(schema: Schema) => {
	return (req: Request, res: Response, next: NextFunction) => {
		const parsedBody = schema.safeParse(req.body);

		if (!parsedBody.success) {
			return sendError(
				res,
				400,
				"Validation failed",
				formatValidationErrors(parsedBody.error.issues),
			);
		}

		req.body = parsedBody.data;
		return next();
	};
};
