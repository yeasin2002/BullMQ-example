import nodemailer from "nodemailer";

import { env } from "@/config/env";

let cachedTransporter: ReturnType<typeof nodemailer.createTransport> | null = null;

export const getMailTransport = () => {
	if (!cachedTransporter) {
		cachedTransporter =
			env.SMTP_TRANSPORT === "json"
				? nodemailer.createTransport({
						jsonTransport: true,
					})
				: nodemailer.createTransport({
						auth: {
							pass: env.SMTP_PASS,
							user: env.SMTP_USER,
						},
						host: env.SMTP_HOST,
						port: env.SMTP_PORT,
						secure: env.SMTP_SECURE,
					});
	}

	return cachedTransporter;
};

export const mailTransporter = getMailTransport();

export const verifyMailTransport = async () => {
	if (env.SMTP_TRANSPORT === "json") {
		return;
	}

	await getMailTransport().verify();
};
