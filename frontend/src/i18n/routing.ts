import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
	locales: ["cs", "en", "de", "sk"],
	defaultLocale: "cs",
	localeDetection: false,
});
