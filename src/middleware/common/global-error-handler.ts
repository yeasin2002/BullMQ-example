import type { ErrorRequestHandler } from "express";

import { sendError } from "@/helpers/response-handler";
import { logError } from "@/lib/logger";

type HttpError = Error & {
	details?: Array<{ path: string; message: string }>;
	status?: number;
	statusCode?: number;
};

export const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
	if (res.headersSent) {
		return next(error);
	}

	const handledError = error as HttpError;
	const status = handledError.statusCode ?? handledError.status ?? 500;
	const message = handledError.message || "Internal Server Error";

	logError("Unhandled API error", error, {
		body: req.body,
		method: req.method,
		params: req.params,
		query: req.query,
		route: req.originalUrl,
		status,
	});

	return sendError(
		res,
		status,
		status === 500 ? "Internal Server Error" : message,
		handledError.details,
	);
};
