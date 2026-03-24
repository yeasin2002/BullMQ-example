import path from "node:path";
import { fileURLToPath } from "node:url";

import DailyRotateFile from "winston-daily-rotate-file";
import winston from "winston";

import { getEnv } from "@/config/env";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const levels = {
	error: 0,
	warn: 1,
	info: 2,
	http: 3,
	debug: 4,
};

const format = winston.format.combine(
	winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
	winston.format.errors({ stack: true }),
	winston.format.json(),
);

const consoleFormat = winston.format.combine(
	winston.format.colorize({ all: true }),
	winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
	winston.format.printf(({ level, message, stack, timestamp }) => {
		return `${timestamp} ${level}: ${message}${stack ? `\n${stack}` : ""}`;
	}),
);

export const logger = winston.createLogger({
	level: getEnv().NODE_ENV === "production" ? "info" : "debug",
	levels,
	format,
	transports: [
		new winston.transports.Console({
			format: consoleFormat,
		}),
		new DailyRotateFile({
			datePattern: "YYYY-MM-DD",
			filename: path.join(__dirname, "../../logs/error-%DATE%.log"),
			format,
			level: "error",
			maxFiles: "14d",
			maxSize: "20m",
		}),
		new DailyRotateFile({
			datePattern: "YYYY-MM-DD",
			filename: path.join(__dirname, "../../logs/combined-%DATE%.log"),
			format,
			maxFiles: "14d",
			maxSize: "20m",
		}),
	],
});

export const morganStream = {
	write: (message: string) => {
		logger.http(message.trim());
	},
};

export const logInfo = (message: string, meta?: Record<string, unknown>) => {
	logger.info(message, meta);
};

export const logWarn = (message: string, meta?: Record<string, unknown>) => {
	logger.warn(message, meta);
};

export const logError = (
	message: string,
	error?: unknown,
	meta?: Record<string, unknown>,
) => {
	if (error instanceof Error) {
		logger.error(message, {
			...meta,
			error: {
				message: error.message,
				name: error.name,
				stack: error.stack,
			},
		});
		return;
	}

	logger.error(message, {
		...meta,
		error,
	});
};
