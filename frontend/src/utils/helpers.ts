import { MONDAY_DATE } from "@/lib/constants";

export const getWeekday = (index: number, locale: string) => {
	const date = new Date(MONDAY_DATE);
	date.setDate(MONDAY_DATE.getDate() + index);
	return new Intl.DateTimeFormat(locale, { weekday: "long" }).format(date);
};
