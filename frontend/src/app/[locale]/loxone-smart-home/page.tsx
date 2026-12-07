import { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import HeroParallax from "@/components/HeroParallax/HeroParallax";
import { TransitionLink } from "@/components/TransitionLink";
import Faqs from "@/components/Faqs/Faqs";
import "./styles.scss";

const PAGE = "loxone-smart-home";

const CONTROLS = [
	{
		key: "lighting",
		href: "/lighting",
		img: "/loxone-smart-home-lighting.jpg",
	},
	{
		key: "climate",
		href: "/climate",
		img: "https://www.loxone.com/enus/wp-content/uploads/sites/13/2021/08/Replacing-the-HVAC-system.jpg",
	},
	{
		key: "audio",
		href: "/audio",
		img: "https://www.soundsuit.fm/images/sonos/loxone_hero_full_e2d9ac8e.jpg",
	},
	{
		key: "access",
		href: "/access-control",
		img: "/loxone-smart-home-home-access.jpg",
	},
	{
		key: "security",
		href: "/security",
		img: "https://images.squarespace-cdn.com/content/v1/625702dfac602b778c23aa2c/1751296538172-I73ZA3PW2XKOQ00WJTT7/Loxone-domestic.png?format=750w",
	},
	{
		key: "shading",
		href: "/shades",
		img: "https://www.loxone.com/enus/wp-content/uploads/sites/13/2019/09/shading_remote_air.jpg",
	},
	{
		key: "energy",
		href: null,
		img: "https://www.loxone.com/int/wp-content/uploads/sites/21/2025/10/PH-Header-Blog-Easy-Energymanagement.jpg",
	},
] as const;

const SECURITY_IMAGES = [
	"https://pim.loxone.com//01%20Product%20Data/01%20Products/Access/100481%20-%20NFC%20Code%20Touch%20Tree%20Wei%C3%9F/Images/ph-shop-100481-NFC-Code-Touch-Tree-Wei%C3%9F-09.jpg",
	"https://pim.loxone.com//01%20Product%20Data/01%20Products/Access/100485%20-%20Intercom%20Anthrazit/Images/PH-Shop-Intercom-1.jpg",
];

const SERVICE_IMAGES = [
	"https://www.loxone.com/enus/wp-content/uploads/sites/13/2021/09/PH-Header-Blog-Smart-Home-Installation-Consulting.jpg",
	"https://www.loxone.com/enus/wp-content/uploads/sites/13/2026/03/ph_loxone_header_software-scaled-1.jpg",
	"/loxone-smart-home.jpg",
	"https://www.loxone.com/enen/wp-content/uploads/sites/3/2026/03/PH-Library.jpg",
	"https://infrastor.de/wp-content/uploads/2024/09/Loxone-App-1.jpg",
	"https://www.loxone.com/enus/wp-content/uploads/sites/13/2026/04/fs-header-support-loxone-desktop-scaled-1.jpg",
];

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({
		locale,
		namespace: "loxoneSmartHome.meta",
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

		openGraph: {
			title: t("title"),
			description: t("description"),
			url: `/${locale}/${PAGE}`,
			type: "website",
			images: "/pavision-og.png",
		},
	};
}

export default async function LoxoneSmartHome({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);
	const t = await getTranslations();

	return (
		<main>
			<HeroParallax
				heading={t("loxoneSmartHome.heading")}
				subheading={t("loxoneSmartHome.subheading")}
				imgSrc="/loxone-smart-home.jpg"
				secondaryBtnTxt={t("loxoneSmartHome.exploreBtn")}
				imgAlt={t("loxoneSmartHome.imgAlt")}
				currentPage={t("nav.loxone")}
				locale={locale}
			/>
			<section className="section" id="section">
				<h2 className="section__title">
					{t("loxoneSmartHome.numbers.heading")}
				</h2>
				<ul className="loxone__section-container">
					<li>
						<span>4+</span>
						<span>{t("loxoneSmartHome.numbers.years")}</span>
					</li>
					<li>
						<span>50+</span>
						<span>{t("loxoneSmartHome.numbers.installations")}</span>
					</li>
					<li>
						<span>Silver</span>
						<span>{t("loxoneSmartHome.numbers.partner")}</span>
					</li>
				</ul>
			</section>
			<section className="section">
				<h2 className="section__title">{t("loxoneSmartHome.why.heading")}</h2>
				<div className="section-container">
					<div
						style={{ display: "flex", flexDirection: "column", gap: "10px" }}
					>
						{(t.raw("loxoneSmartHome.why.paragraphs") as string[]).map(
							(p, i) => (
								<p key={i}>{p}</p>
							),
						)}
						<p>{t("loxoneSmartHome.why.benefitsTitle")}</p>
						<ul className="loxone-smart-home-list">
							{(t.raw("loxoneSmartHome.why.benefits") as string[]).map(
								(item, i) => (
									<li key={i}>{item}</li>
								),
							)}
						</ul>
					</div>
					{/* TODO: hotlinked from portal.loxone.com, replace with your own photo in /public */}
					<img
						style={{ borderRadius: "10px" }}
						src="https://portal.loxone.com/admin/wp-content/uploads/2023/12/1702551165-1024x576.jpeg"
						alt={t("loxoneSmartHome.why.imgAlt")}
					/>
				</div>
			</section>
			<section className="section">
				<h2 className="section__title">
					{t("loxoneSmartHome.controls.heading")}
				</h2>
				<div className="loxone-smart-home-flex">
					{CONTROLS.map((item) => (
						<div key={item.key}>
							<h3>{t(`loxoneSmartHome.controls.items.${item.key}.title`)}</h3>
							<p>{t(`loxoneSmartHome.controls.items.${item.key}.text`)}</p>
							{item.href && (
								<TransitionLink
									style={{ alignSelf: "flex-end" }}
									className="link"
									href={item.href}
								>
									{t("loxoneSmartHome.controls.more")}
								</TransitionLink>
							)}
							<img
								src={item.img}
								alt={t(`loxoneSmartHome.controls.items.${item.key}.imgAlt`)}
							/>
						</div>
					))}
				</div>
			</section>
			<section className="section">
				<h2 className="section__title">
					{t("loxoneSmartHome.lighting.heading")}
				</h2>
				<div className="section-container">
					<img src="/09.jpg" alt={t("loxoneSmartHome.lighting.imgAlt")} />
					<div
						style={{ display: "flex", flexDirection: "column", gap: "10px" }}
					>
						<p>{t("loxoneSmartHome.lighting.text")}</p>
						<p>{t("loxoneSmartHome.lighting.benefitsTitle")}</p>
						<ul className="loxone-smart-home-list">
							{(t.raw("loxoneSmartHome.lighting.benefits") as string[]).map(
								(item, i) => (
									<li key={i}>{item}</li>
								),
							)}
						</ul>
					</div>
				</div>
			</section>
			<section className="section">
				<h2 className="section__title">
					{t("loxoneSmartHome.climate.heading")}
				</h2>
				<div className="section-container">
					<div
						style={{ display: "flex", flexDirection: "column", gap: "10px" }}
					>
						<p>{t("loxoneSmartHome.climate.text")}</p>
						<p>{t("loxoneSmartHome.climate.featuresTitle")}</p>
						<ul>
							{(t.raw("loxoneSmartHome.climate.features") as string[]).map(
								(item, i) => (
									<li key={i}>{item}</li>
								),
							)}
						</ul>
					</div>
					<img
						style={{ maxHeight: "100svh", borderRadius: "10px" }}
						src="/10.jpg"
						alt={t("loxoneSmartHome.climate.imgAlt")}
					/>
				</div>
			</section>
			<section className="section">
				<h2 className="section__title">
					{t("loxoneSmartHome.security.heading")}
				</h2>
				<div className="section-container">
					{/* TODO: hotlinked from squarespace, replace with your own photo in /public */}
					<img
						style={{ borderRadius: "10px" }}
						src="https://images.squarespace-cdn.com/content/v1/57ab07976a49635fe425fbf1/1672777734317-6WIRDVF5UTYKE2ZCR9OV/%28c%29Loxone-Intercom-NFC-Code-Touch-03.jpg"
						alt={t("loxoneSmartHome.security.imgAlt")}
					/>
					<div
						style={{ display: "flex", flexDirection: "column", gap: "10px" }}
					>
						<p>{t("loxoneSmartHome.security.text")}</p>
						<ul className="loxone-smart-home-list-flex">
							{(t.raw("loxoneSmartHome.security.items") as string[]).map(
								(item, i) =>
									SECURITY_IMAGES[i] ? (
										<li key={i}>
											<span>{item}</span>
											<img src={SECURITY_IMAGES[i]} alt="" />
										</li>
									) : (
										<li key={i}>{item}</li>
									),
							)}
						</ul>
					</div>
				</div>
			</section>
			<section className="section">
				<h2 className="section__title">
					{t("loxoneSmartHome.energy.heading")}
				</h2>
				<div className="section-container">
					<div
						style={{ display: "flex", flexDirection: "column", gap: "10px" }}
					>
						<p>{t("loxoneSmartHome.energy.text")}</p>
						<p>{t("loxoneSmartHome.energy.capabilitiesTitle")}</p>
						<ul className="loxone-smart-home-list">
							{(t.raw("loxoneSmartHome.energy.capabilities") as string[]).map(
								(item, i) => (
									<li key={i}>{item}</li>
								),
							)}
						</ul>
					</div>
					<div
						style={{
							display: "grid",
							gridTemplateColumns:
								"repeat(auto-fill, minmax(min(100%, 170px), 170px))",
							gap: "10px",
							justifyContent: "center",
						}}
					>
						{/* TODO: hotlinked from loxone.com, replace with your own screenshots in /public */}
						<img
							src="https://www.loxone.com/cscz/wp-content/uploads/sites/7/2024/06/Mockup-%E2%80%93-iPhone-13-Pro-3.png"
							alt={t("loxoneSmartHome.energy.imgAlt")}
						/>
						<img
							src="https://www.loxone.com/cscz/wp-content/uploads/sites/7/2024/06/Vizu-1-F.png"
							alt=""
						/>
						<img
							src="https://www.loxone.com/cscz/wp-content/uploads/sites/7/2024/06/Vizu-2-F.png"
							alt=""
						/>
						<img
							src="https://www.loxone.com/cscz/wp-content/uploads/sites/7/2024/06/Vizu-3-F.png"
							alt=""
						/>
					</div>
				</div>
			</section>
			<section className="section">
				<h2 className="section__title">{t("loxoneSmartHome.whyUs.heading")}</h2>
				<div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
					<p>{t("loxoneSmartHome.whyUs.intro")}</p>
					<ul className="loxone-smart-home-flex-img">
						{(t.raw("loxoneSmartHome.whyUs.services") as string[]).map(
							(item, i) => (
								<li key={i}>
									<span>{item}</span>
									<img src={SERVICE_IMAGES[i]} alt="" />
								</li>
							),
						)}
					</ul>
					<p>{t("loxoneSmartHome.whyUs.text")}</p>
				</div>
			</section>
			<section className="section">
				<h2 className="section__title">
					{t("loxoneSmartHome.process.heading")}
				</h2>
				<div className="loxone-smart-home-flex-process">
					{(t.raw("loxoneSmartHome.process.steps") as string[]).map(
						(step, i) => (
							<div key={i}>
								<span>
									{t("loxoneSmartHome.process.step")} {i + 1}
								</span>
								<p>{step}</p>
							</div>
						),
					)}
				</div>
			</section>
			<Faqs faqs={"loxoneSmartHome.faqs"} />
		</main>
	);
}
