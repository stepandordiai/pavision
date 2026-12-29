"use client";

import { usePathname } from "@/i18n/navigation";
import { useTranslations, useLocale } from "next-intl";
import technologies from "@/data/technologies.json";
import navLinks from "@/data/nav-links.json";
import { TransitionLink } from "@/components/TransitionLink";
import CopyBtn from "@/components/CopyBtn/CopyBtn";
import socials from "@/data/socials.json";
import Lng from "@/components/common/Lng/Lng";
import { getWeekday } from "@/utils/helpers";
import { EMAIL } from "@/lib/constants";
import workingHours from "@/data/workingHours.json";
import "./Footer.scss";

const Footer = ({ year }: { year: number }) => {
	const t = useTranslations();
	const locale = useLocale();
	const pathname = usePathname();

	return (
		<footer className="footer">
			<div className="footer__inner">
				<div className="footer__nav">
					<div>
						<h3 style={{ marginBottom: 10 }}>{t("navigation")}</h3>
						<nav aria-label={t("navigation")}>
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
						</nav>
					</div>
					<div>
						<h3 style={{ marginBottom: 10 }}>{t("nav.partners")}</h3>
						<nav aria-label={t("nav.partners")}>
							<ul>
								<li>
									<TransitionLink
										className={`footer-nav__link ${pathname === "/crestron-integration" ? "footer-nav__link--active" : ""}`}
										href="/crestron-integration"
									>
										{t("nav.crestron")}
									</TransitionLink>
								</li>
								<li>
									<TransitionLink
										className={`footer-nav__link ${pathname === "/loxone-smart-home" ? "footer-nav__link--active" : ""}`}
										href="/loxone-smart-home"
									>
										{t("nav.loxone")}
									</TransitionLink>
								</li>
							</ul>
						</nav>
					</div>
					<div>
						<h3 style={{ marginBottom: 10 }}>{t("solutions")}</h3>
						<nav aria-label={t("solutions")}>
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
						</nav>
					</div>
					<div>
						<h3 style={{ marginBottom: 10 }}>{t("contactUs")}</h3>
						<ul>
							<li>P&A Vision s.r.o.</li>
							<li>
								<a
									className="link"
									href="https://maps.app.goo.gl/s5ke4cSpSFbSJHpWA"
									target="_blank"
									rel="noopener noreferrer"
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
								<a className="link" href={`mailto:${EMAIL}`}>
									{EMAIL}
								</a>
							</li>
						</ul>
					</div>
					<div>
						<h3 style={{ marginBottom: 10 }}>{t("footer.followUs")}</h3>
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
						<h3 style={{ marginBottom: 10 }}>{t("workingHours")}</h3>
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
				</div>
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
					<p>&copy; {year} P&A Vision s.r.o.</p>
					<p>{t("footer.allRightsReserved")}</p>
					<TransitionLink
						className={`footer-nav__link ${pathname === "/privacy-policy" ? "footer-nav__link--active" : ""}`}
						href="/privacy-policy"
					>
						{t("nav.privacyPolicy")}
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
				<img src="/footer-logo.svg" alt="P&A Vision logo" />
			</TransitionLink>
		</footer>
	);
};

export default Footer;
