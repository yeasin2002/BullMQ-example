type WelcomeEmailProps = {
	recipientName: string;
	replyTo: string;
};

const previewText = "Your welcome email was queued with BullMQ and delivered by a worker.";

const outerTableStyle = {
	backgroundColor: "#f4f7fb",
	margin: "0",
	padding: "24px 0",
	width: "100%",
} as const;

const cardStyle = {
	backgroundColor: "#ffffff",
	border: "1px solid #d7e1ea",
	borderRadius: "16px",
	margin: "0 auto",
	maxWidth: "600px",
	overflow: "hidden",
	width: "100%",
} as const;

const sectionPaddingStyle = {
	padding: "32px",
} as const;

const mutedTextStyle = {
	color: "#4b5b6b",
	fontFamily: "Arial, Helvetica, sans-serif",
	fontSize: "16px",
	lineHeight: "24px",
	margin: "0 0 16px",
} as const;

export const WelcomeEmail = ({
	recipientName,
	replyTo,
}: WelcomeEmailProps) => {
	return (
		<html lang="en">
			<head>
				<meta charSet="utf-8" />
				<meta content="width=device-width, initial-scale=1.0" name="viewport" />
				<title>Welcome to the BullMQ example</title>
			</head>
			<body style={outerTableStyle}>
				<span
					style={{
						color: "transparent",
						display: "none",
						height: "0",
						maxHeight: "0",
						maxWidth: "0",
						opacity: "0",
						overflow: "hidden",
						width: "0",
					}}
				>
					{previewText}
				</span>

				<table
					align="center"
					border={0}
					cellPadding="0"
					cellSpacing="0"
					role="presentation"
					style={cardStyle}
				>
					<tbody>
						<tr>
							<td
								style={{
									background:
										"linear-gradient(135deg, #0f172a 0%, #1d4ed8 60%, #38bdf8 100%)",
									padding: "32px",
								}}
							>
								<p
									style={{
										color: "#bfdbfe",
										fontFamily: "Arial, Helvetica, sans-serif",
										fontSize: "13px",
										fontWeight: "700",
										letterSpacing: "0.12em",
										margin: "0 0 12px",
										textTransform: "uppercase",
									}}
								>
									BullMQ + Nodemailer + React Email
								</p>
								<h1
									style={{
										color: "#ffffff",
										fontFamily: "Arial, Helvetica, sans-serif",
										fontSize: "32px",
										lineHeight: "40px",
										margin: "0",
									}}
								>
									Welcome, {recipientName}.
								</h1>
							</td>
						</tr>
						<tr>
							<td style={sectionPaddingStyle}>
								<p style={mutedTextStyle}>
									Your welcome email moved through an API request, Redis queue,
									and background worker before reaching your inbox.
								</p>
								<p style={mutedTextStyle}>
									This repository keeps the flow intentionally small so you can
									focus on the core pattern: accept work fast, queue it, and let
									the worker send it safely.
								</p>
								<table
									border={0}
									cellPadding="0"
									cellSpacing="0"
									role="presentation"
									style={{
										backgroundColor: "#eff6ff",
										border: "1px solid #bfdbfe",
										borderRadius: "12px",
										margin: "24px 0",
										width: "100%",
									}}
								>
									<tbody>
										<tr>
											<td
												style={{
													padding: "20px 24px",
												}}
											>
												<p
													style={{
														...mutedTextStyle,
														color: "#1e3a8a",
														fontWeight: "700",
														margin: "0 0 8px",
													}}
												>
													What this email proves
												</p>
												<p
													style={{
														...mutedTextStyle,
														margin: "0",
													}}
												>
													The worker rendered HTML with React, converted a plain-text
													version, and delivered it through SMTP.
												</p>
											</td>
										</tr>
									</tbody>
								</table>
								<p style={{ ...mutedTextStyle, marginBottom: "0" }}>
									Reply to <strong>{replyTo}</strong> if you want to extend the
									example with retries, dashboards, or additional queue types.
								</p>
							</td>
						</tr>
					</tbody>
				</table>
			</body>
		</html>
	);
};
