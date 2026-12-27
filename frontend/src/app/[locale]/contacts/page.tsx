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
import workingHours from "@/data/workingHours.json";
import { getWeekday } from "@/utils/helpers";
import CalendarIcon from "@/components/icons/CalendarIcon";
import { TransitionLink } from "@/components/TransitionLink";
import "./Contacts.scss";

const PAGE = "contacts";

const team = [
	{
		name: "Petr Fojtů",
		position: "aboutUs.ourTeam.programmer",
		tel: "+420 775 632 426",
		email: "petr.fojtu@pavision.cz",
		socials: [
			{
				label: "WhatsApp",
				url: "https://wa.me/420775632426",
			},
		],
	},
	{
		name: "Oleksandr Honcharenko",
		position: "aboutUs.ourTeam.programmer",
		tel: "+420 777 049 617",
		email: "alex@pavision.cz",
		socials: [
			{
				label: "WhatsApp",
				url: "https://wa.me/420777049617",
			},
			{
				label: "Telegram",
				url: "https://t.me/MrCHIP_TR",
			},
		],
	},
];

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
							<div className="contacts__icon-title">
								<CalendarIcon />
								<h2 style={{ fontSize: "18px", fontWeight: 500 }}>
									{t("contacts.bookAFreeConsultation")}
								</h2>
							</div>
							<p>{t("contacts.bookAFreeConsultationDesc")}</p>
							<TransitionLink href="/appointment" className="link">
								{t("contacts.chooseATime")}
							</TransitionLink>
						</div>
						<div
							style={{
								display: "flex",
								flexDirection: "column",
								gap: 10,
							}}
						>
							<div className="contacts__icon-title">
								<TelIcon />
								<h2 style={{ fontSize: "18px", fontWeight: 500 }}>
									{t("contacts.callUs")}
								</h2>
							</div>
							<p>{t("contacts.callUsDescription")}</p>
							<div className="contacts__card-container">
								{team.map((member) => {
									return (
										<div key={member.name} className="contacts-card">
											<div className="contacts__icon-title">
												<PersonFillIcon size={16} />
												<span>{member.name}</span>
											</div>
											<div className="contacts__icon-title">
												<EnvelopeIcon />

												<a className="link" href={`mailto:${member.email}`}>
													{member.email}
												</a>
											</div>
											<div
												className="contacts__icon-title"
												style={{
													flexWrap: "wrap",
												}}
											>
												<TelIcon />
												<a
													className="link"
													href={`tel:${member.tel.replaceAll(" ", "")}`}
												>
													{member.tel}
												</a>
												<span>
													(
													{member.socials.map((social, i) => {
														return (
															<Fragment key={i}>
																<a
																	className="link"
																	href={social.url}
																	target="_blank"
																	rel="noopener noreferrer"
																>
																	{social.label}
																</a>
																{i + 1 < member.socials.length && (
																	<span>, </span>
																)}
															</Fragment>
														);
													})}
													)
												</span>
											</div>
										</div>
									);
								})}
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
							<div className="contacts__icon-title">
								<EnvelopeIcon />
								<h2 style={{ fontSize: "18px", fontWeight: 500 }}>
									{t("contacts.writeToUs")}
								</h2>
							</div>
							<p>{t("contacts.writeToUsDescription")}</p>
							<a className="link" href={`mailto:${EMAIL}`}>
								{EMAIL}
							</a>
						</div>
						<div
							style={{
								display: "flex",
								flexDirection: "column",
								gap: 10,
							}}
						>
							<div className="contacts__icon-title">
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
