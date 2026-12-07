import { getTranslations, setRequestLocale } from "next-intl/server";
import EnvelopeIcon from "@/components/icons/EnvelopeIcon";
import TelIcon from "@/components/icons/TelIcon";
import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import Breadcrumbs from "@/components/common/Breadcrumbs/Breadcrumbs";
import PersonFillIcon from "@/components/icons/PersonFillIcon";
import socials from "@/data/socials.json";
import { Fragment } from "react";
import ContactForm from "@/components/ContactForm/ContactForm";
import ClockFillIcon from "@/components/icons/ClockFillIcon";
import { EMAIL } from "@/lib/constants";
import "./Contacts.scss";

const PAGE = "contacts";

const workingHours = [
	{
		hours: "8:00 - 17:00",
	},
	{
		hours: "8:00 - 17:00",
	},
	{
		hours: "8:00 - 17:00",
	},
	{
		hours: "8:00 - 17:00",
	},
	{
		hours: "8:00 - 17:00",
	},
	{
		hours: "9:00 - 15:00",
	},
	{
		hours: null,
	},
];

const MONDAY_DATE = new Date(2024, 0, 1);

const getWeekday = (index: number, locale: string) => {
	const date = new Date(MONDAY_DATE);
	date.setDate(MONDAY_DATE.getDate() + index);
	return new Intl.DateTimeFormat(locale, { weekday: "long" }).format(date);
};

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "contacts.meta" });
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

		openGraph: {
			title: t("title"),
			description: t("description"),
			url: `/${locale}/${PAGE}`,
			type: "website",
			images: "/pavision-og.png",
		},
	};
}

export default async function Contacts({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);
	const t = await getTranslations();

	return (
		<main className="contacts">
			<Breadcrumbs links={[{ label: t("nav.contacts") }]} locale={locale} />
			<div className="contacts-inner">
				<div className="contacts-details">
					<h1 className="contacts__title">{t("contacts.heading")}</h1>
					<div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
						<div
							style={{
								display: "flex",
								alignItems: "flex-start",
								flexDirection: "column",
								gap: 10,
							}}
						>
							<div>
								<div
									style={{
										display: "flex",
										alignItems: "center",
										gap: 5,
										marginBottom: 10,
									}}
								>
									<TelIcon />
									<h2 style={{ fontSize: "18px", fontWeight: 500 }}>
										{t("contacts.callUs")}
									</h2>
								</div>
								<p>{t("contacts.callUsDescription")}</p>
							</div>
							<div className="contacts-card">
								<p
									style={{
										fontSize: "18px",
										fontWeight: 500,
										display: "flex",
										alignItems: "center",
										gap: 5,
									}}
								>
									<PersonFillIcon size={16} />
									<span>Petr Fojtů</span>
								</p>
								<div
									style={{
										display: "flex",
										gap: 5,
										flexWrap: "wrap",
									}}
								>
									<div
										style={{
											display: "flex",
											alignItems: "center",
											gap: 5,
										}}
									>
										<EnvelopeIcon />

										<a className="link" href="mailto:petr.fojtu@pavision.cz">
											petr.fojtu@pavision.cz
										</a>
									</div>
									<div
										style={{
											display: "flex",
											alignItems: "center",
											gap: 5,
										}}
									>
										<TelIcon />
										<a className="link" href="tel:+420775632426">
											+420 775 632 426
										</a>
									</div>
								</div>
							</div>
							<div className="contacts-card">
								<p
									style={{
										fontSize: "18px",
										fontWeight: 500,
										display: "flex",
										alignItems: "center",
										gap: 5,
									}}
								>
									<PersonFillIcon size={16} />
									<span>Oleksandr Honcharenko</span>
								</p>
								<div
									style={{
										display: "flex",
										gap: 5,
										flexWrap: "wrap",
									}}
								>
									<div
										style={{
											display: "flex",
											alignItems: "center",
											gap: 5,
										}}
									>
										<EnvelopeIcon />
										<a className="link" href="mailto:alex@pavision.cz">
											alex@pavision.cz
										</a>
									</div>
									<div
										style={{
											display: "flex",
											alignItems: "center",
											gap: 5,
										}}
									>
										<TelIcon />
										<a className="link" href="tel:+420777049617">
											+420 777 049 617
										</a>
									</div>
								</div>
							</div>
						</div>
						<div
							style={{
								display: "flex",
								alignItems: "flex-start",
								flexDirection: "column",
								gap: 10,
							}}
						>
							<div>
								<div
									style={{
										display: "flex",
										alignItems: "center",
										gap: 5,
										marginBottom: 10,
									}}
								>
									<EnvelopeIcon />
									<h2 style={{ fontSize: "18px", fontWeight: 500 }}>
										{t("contacts.writeToUs")}
									</h2>
								</div>
								<p>{t("contacts.writeToUsDescription")}</p>
							</div>
							<a className="link" href={`mailto:${EMAIL}`}>
								{EMAIL}
							</a>
						</div>
						<div>
							<div
								style={{
									display: "flex",
									alignItems: "center",
									gap: 5,
									marginBottom: 10,
								}}
							>
								<ClockFillIcon />
								<h2 style={{ fontSize: "18px", fontWeight: 500 }}>
									{t("workingHours")}
								</h2>
							</div>
							<ul>
								{workingHours.map((day, index) => {
									return (
										<li
											key={index}
											style={{
												display: "flex",
												justifyContent: "space-between",
											}}
										>
											<span>{getWeekday(index, locale)}</span>
											<span>{day.hours ?? t("closed")}</span>
										</li>
									);
								})}
							</ul>
						</div>
					</div>
					<div style={{ marginTop: "auto" }}>
						<h2 style={{ fontSize: "18px", fontWeight: 500 }}>
							{t("footer.followUs")}
						</h2>
						<div>
							{socials.map((s, i) => {
								return (
									<Fragment key={i}>
										<a
											className="contacts-details__link"
											href={s.url}
											target="_blank"
											rel="noopener noreferrer"
										>
											{s.label}
										</a>
										{i < socials.length - 1 && ", "}
									</Fragment>
								);
							})}
						</div>
					</div>
				</div>
				<div className="contacts-form">
					<ContactForm />
				</div>
			</div>
		</main>
	);
}
