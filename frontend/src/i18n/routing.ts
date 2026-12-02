import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
	locales: ["cs", "en", "de", "sk", "pl"],
	defaultLocale: "cs",
	localeDetection: false,
});
