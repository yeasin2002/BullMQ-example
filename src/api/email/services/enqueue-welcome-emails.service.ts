import type { WelcomeEmailRequest, WelcomeEmailRecipient } from "@/api/email/email.validation";
import { addWelcomeEmailJobs } from "@/queue/email.queue";

const formatRecipientName = (recipient: WelcomeEmailRecipient) => {
	if (recipient.name) {
		return recipient.name.trim();
	}

	return recipient.email.split("@")[0];
};

const normalizeRecipients = (recipients: WelcomeEmailRequest) => {
	const seenEmails = new Set<string>();

	return recipients.reduce<Array<{ email: string; name: string }>>((list, recipient) => {
		const normalizedEmail = recipient.email.trim().toLowerCase();

		if (seenEmails.has(normalizedEmail)) {
			return list;
		}

		seenEmails.add(normalizedEmail);
		list.push({
			email: normalizedEmail,
			name: formatRecipientName(recipient),
		});

		return list;
	}, []);
};

export const enqueueWelcomeEmails = async (recipients: WelcomeEmailRequest) => {
	const normalizedRecipients = normalizeRecipients(recipients);
	const jobs = await addWelcomeEmailJobs(normalizedRecipients);

	return {
		requestedCount: recipients.length,
		queuedCount: jobs.length,
		skippedCount: recipients.length - jobs.length,
		recipients: normalizedRecipients,
		jobIds: jobs.map((job) => String(job.id)),
	};
};
