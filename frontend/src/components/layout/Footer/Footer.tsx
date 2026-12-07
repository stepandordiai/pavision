"use client";

import { usePathname } from "@/i18n/navigation";
import { useTranslations, useLocale } from "next-intl";
import technologies from "@/data/technologies.json";
import navLinks from "@/data/nav-links.json";
import { TransitionLink } from "@/components/TransitionLink";
import CopyBtn from "@/components/CopyBtn/CopyBtn";
import socials from "@/data/socials.json";
import Lng from "@/components/common/Lng/Lng";
import "./Footer.scss";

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

const Footer = () => {
	const t = useTranslations();
	const locale = useLocale();
	const pathname = usePathname();

	return (
		<footer className="footer">
			<div className="footer__inner">
				<nav className="footer__nav">
					<div>
						<p style={{ marginBottom: 10 }}>{t("navigation")}</p>
						<ul>
							{navLinks.map((navLink, i) => {
								return (
									<li key={i}>
										<TransitionLink
											className={`footer-nav__link ${pathname === navLink.path ? "footer-nav__link--active" : ""}`}
											href={navLink.path}
										>
											{t(navLink.label)}
										</TransitionLink>
									</li>
								);
							})}
						</ul>
					</div>
					<div>
						<p style={{ marginBottom: 10 }}>{t("nav.partners")}</p>
						<ul>
							<li>
								<TransitionLink
									className={`footer-nav__link ${pathname === "/crestron-integration" ? "footer-nav__link--active" : ""}`}
									href="/crestron-integration"
								>
									Crestron
								</TransitionLink>
							</li>
							<li>
								<TransitionLink
									className={`footer-nav__link ${pathname === "/loxone-smart-home" ? "footer-nav__link--active" : ""}`}
									href="/loxone-smart-home"
								>
									Loxone
								</TransitionLink>
							</li>
						</ul>
					</div>
					<div>
						<p style={{ marginBottom: 10 }}>{t("solutions")}</p>
						<ul>
							{technologies.map((technology, i) => {
								return (
									<li key={i}>
										<TransitionLink
											className={`footer-nav__link ${pathname === technology.path ? "footer-nav__link--active" : ""}`}
											href={technology.path}
										>
											{t(technology.title)}
										</TransitionLink>
									</li>
								);
							})}
						</ul>
					</div>
					<div>
						<p style={{ marginBottom: 10 }}>{t("contactUs")}</p>
						<ul>
							<li>P&A Vision s.r.o.</li>
							<li>
								<a
									className="link"
									href="https://maps.app.goo.gl/s5ke4cSpSFbSJHpWA"
									target="_blank"
								>
									Soběslavova 1381, Kročehlavy, 272 01 Kladno
								</a>
							</li>
							<li>
								IČO <CopyBtn txt="23654341" />
							</li>
							<li>
								DIČ <CopyBtn txt="CZ23654341" />
							</li>
							<li>
								<a className="link" href="tel:+420775632426">
									+420 775 632 426
								</a>
							</li>
							<li>
								<a className="link" href="tel:+420777049617">
									+420 777 049 617
								</a>
							</li>
							<li>
								<a className="link" href="mailto:info@pavision.cz">
									info@pavision.cz
								</a>
							</li>
						</ul>
					</div>
					<div>
						<p style={{ marginBottom: 10 }}>{t("footer.followUs")}</p>
						<ul>
							{socials.map((s, i) => {
								return (
									<li key={i}>
										<a
											className="link"
											href={s.url}
											target="_blank"
											rel="noopener noreferrer"
										>
											{s.label}
										</a>
									</li>
								);
							})}
						</ul>
					</div>
					<div>
						<p style={{ marginBottom: 10 }}>{t("workingHours")}</p>
						<ul>
							{workingHours.map((day, index) => {
								return (
									<li
										key={index}
										style={{
											display: "flex",
											justifyContent: "space-between",
											gap: "20px",
										}}
									>
										<span>{getWeekday(index, locale)}</span>
										<span>{day.hours ?? t("closed")}</span>
									</li>
								);
							})}
						</ul>
					</div>
				</nav>
				<a
					href="https://www.loxone.com/cscz/partner/27201-sobeslavova-1381-krocehlavy-272-01-kladno/pa-vision-sro/"
					target="_blank"
					rel="noopener"
				>
					<img
						src="/loxone-partner-logo-1.webp"
						width={200}
						alt={t("nav.loxonePartnerAlt")}
					/>
				</a>
				<div className="footer__divider"></div>
				<div className="footer__bottom">
					<p>&copy; {new Date().getFullYear()} P&A Vision s.r.o.</p>
					<p>{t("footer.allRightsReserved")}</p>
					<TransitionLink
						className={`footer-nav__link ${pathname === "/privacy-policy" ? "footer-nav__link--active" : ""}`}
						href="/privacy-policy"
					>
						{t("footer.privacyPolicy")}
					</TransitionLink>
					<p style={{ marginLeft: "auto" }}>
						Website created by{" "}
						<a
							className="link"
							href="https://www.heeeyooo.com"
							target="_blank"
							rel="noopener noreferrer"
						>
							heeeyooo studio
						</a>
					</p>
				</div>
				<Lng />
			</div>
			<TransitionLink className="footer__logo" href="/">
				<img src="/footer-logo.svg" alt="P&A Vision s.r.o. logo" />
			</TransitionLink>
		</footer>
	);
};

export default Footer;
