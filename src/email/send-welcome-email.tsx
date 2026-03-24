import { render } from "@react-email/render";

import type { WelcomeEmailRecipient } from "@/api/email/email.validation";
import { getEnv } from "@/config/env";
import { logInfo } from "@/lib/logger";
import { getMailTransport } from "@/lib/nodemailer";

import { WelcomeEmail } from "./welcome-email";

export const sendWelcomeEmail = async (recipient: WelcomeEmailRecipient) => {
	const env = getEnv();
	const transport = getMailTransport();
	const template = (
		<WelcomeEmail
			recipientName={recipient.name ?? recipient.email.split("@")[0]}
			replyTo={env.SMTP_USER ?? "support@example.com"}
		/>
	);
	const html = await render(template, { pretty: true });
	const text = await render(template, { plainText: true });

	const info = await transport.sendMail({
		from: env.SMTP_FROM,
		to: recipient.email,
		subject: "Welcome to the BullMQ email example",
		html,
		text,
	});

	logInfo("Welcome email sent", {
		email: recipient.email,
		messageId: info.messageId,
	});

	return info;
};
