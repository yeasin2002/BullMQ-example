import type { NextFunction, Request, Response } from "express";

import { sendError } from "@/helpers/response-handler";
import { logWarn } from "@/lib/logger";

export const notFoundHandler = (
	req: Request,
	res: Response,
	_next: NextFunction,
) => {
	logWarn("Route not found", {
		method: req.method,
		route: req.originalUrl,
	});

	return sendError(
		res,
		404,
		`Route ${req.method} ${req.originalUrl} was not found`,
	);
};
