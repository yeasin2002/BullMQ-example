import morgan from "morgan";

morgan.token("time", () => {
	const now = new Date();
	const hours = now.getHours();
	const minutes = now.getMinutes().toString().padStart(2, "0");
	const suffix = hours >= 12 ? "PM" : "AM";
	const formattedHour = hours % 12 || 12;

	return `${formattedHour}:${minutes}${suffix}`;
});

export const morganDevFormat =
	":time :method :url :status :response-time ms - :res[content-length] bytes (:remote-addr)";
