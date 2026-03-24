import type { Response } from "express";

export interface ApiResponse<T> {
	status: number;
	message: string;
	data: T | null;
	success: boolean;
	errors?: Array<{
		path: string;
		message: string;
	}>;
}

export const sendSuccess = <T>(
	res: Response,
	statusCode: number,
	message: string,
	data: T | null,
): Response<ApiResponse<T>> => {
	return res.status(statusCode).json({
		status: statusCode,
		success: true,
		message,
		data,
	});
};

export const sendAccepted = <T>(
	res: Response,
	message: string,
	data: T | null,
): Response<ApiResponse<T>> => {
	return sendSuccess(res, 202, message, data);
};

export const sendError = (
	res: Response,
	statusCode: number,
	message: string,
	errors?: Array<{ path: string; message: string }>,
): Response<ApiResponse<null>> => {
	const response: ApiResponse<null> = {
		status: statusCode,
		success: false,
		message,
		data: null,
	};

	if (errors && errors.length > 0) {
		response.errors = errors;
	}

	return res.status(statusCode).json(response);
};
