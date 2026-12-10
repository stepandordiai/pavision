import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import "./styles.scss";

const PAGE = "privacy-policy";

// NEW: company details live in one place and are not translated.
// You may also add the commercial register entry (spisová značka) if you want it public.
const COMPANY = {
	name: "P&A Vision s.r.o.",
	address: "Soběslavova 1381, Kročehlavy, 272 01 Kladno",
	companyId: "23654341",
	email: "info@pavision.cz",
	phone: "+420775632426",
	phoneDisplay: "+420 775 632 426",
};

type RowKey = "name" | "address" | "companyId" | "email" | "phone";

// NEW: which company rows are shown under which section
const ROWS_BY_SECTION: Record<string, RowKey[]> = {
	controller: ["name", "address", "companyId", "email", "phone"],
	rights: ["email"],
	contact: ["email", "phone", "address"],
};

type Section = {
	id: string;
	title: string;
	intro?: string[];
	groups?: { title: string; items: string[] }[];
	items?: string[];
	outro?: string[];
};

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({
		locale,
		namespace: "privacyPolicy.meta",
	});
	const languages = Object.fromEntries(
		routing.locales.map((l) => [l, `/${l}/${PAGE}`]),
	);

	return {
		title: t("title"),
		description: t("description"),
		alternates: {
			canonical: `/${locale}/${PAGE}`,
			languages: {
				...languages,
				"x-default": `/${routing.defaultLocale}/${PAGE}`,
			},
		},
	};
}

export default async function PrivacyPolicy({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);
	const t = await getTranslations("privacyPolicy");

	// UPDATED: all text comes from translations (privacyPolicy.sections)
	const sections = t.raw("sections") as Section[];
	const labels = t.raw("labels") as Record<RowKey, string>;

	const rows: Record<RowKey, { value: string; href?: string }> = {
		name: { value: COMPANY.name },
		address: { value: COMPANY.address },
		companyId: { value: COMPANY.companyId },
		email: { value: COMPANY.email, href: `mailto:${COMPANY.email}` },
		phone: { value: COMPANY.phoneDisplay, href: `tel:${COMPANY.phone}` },
	};

	return (
		<main className="main">
			<h1 className="main__title">{t("title")}</h1>
			<p>{t("updated")}</p>
			<br />
			<ol className="privacy-policy-ol">
				{sections.map((section) => {
					const rowKeys = (ROWS_BY_SECTION[section.id] ?? []).filter(
						(key) => rows[key].value,
					);

					return (
						// NEW: id on each section so you can link to it, e.g. /privacy-policy#cookies
						<li key={section.id} id={section.id}>
							{/* UPDATED: h2 instead of span (same look, better structure for SEO and screen readers) */}
							<h2
								style={{
									fontSize: "1.5rem",
									fontWeight: "normal",
									margin: 0,
								}}
							>
								{section.title}
							</h2>

							{section.intro?.map((text, i) => (
								<p key={i} style={i > 0 ? { paddingTop: 10 } : undefined}>
									{text}
								</p>
							))}

							{section.groups && (
								<ul
									style={{
										display: "flex",
										flexDirection: "column",
										gap: 10,
										paddingTop: 10,
									}}
								>
									{section.groups.map((group) => (
										<li key={group.title}>
											<span style={{ fontWeight: 500, fontSize: "1rem" }}>
												{group.title}
											</span>
											<ul>
												{group.items.map((item) => (
													<li key={item}>{item}</li>
												))}
											</ul>
										</li>
									))}
								</ul>
							)}

							{section.items && (
								<ul className="disc-list">
									{section.items.map((item) => (
										<li key={item}>{item}</li>
									))}
								</ul>
							)}

							{section.outro?.map((text, i) => (
								<p key={i} style={{ paddingTop: 10 }}>
									{text}
								</p>
							))}

							{rowKeys.length > 0 && (
								<div style={{ paddingTop: 10 }}>
									{rowKeys.map((key) => (
										<p key={key}>
											{labels[key]}:{" "}
											{rows[key].href ? (
												<a className="link" href={rows[key].href}>
													{rows[key].value}
												</a>
											) : (
												rows[key].value
											)}
										</p>
									))}
								</div>
							)}
						</li>
					);
				})}
			</ol>
		</main>
	);
}
