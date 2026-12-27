import HeroParallax from "@/components/HeroParallax/HeroParallax";
import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import ContactUsBanner from "@/components/ContactUsBanner/ContactUsBanner";
import Faqs from "@/components/Faqs/Faqs";
import { TransitionLink } from "@/components/TransitionLink";
import "./styles.scss";

const PAGE = "audio";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "audio.meta" });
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

export default async function Audio({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);
	const t = await getTranslations("audio");

	return (
		<main style={{ overflow: "hidden" }}>
			<HeroParallax
				heading={t("title")}
				subheading={t("subtitle")}
				imgSrc="https://www.bowerswilkins.com/on/demandware.static/-/Sites-master-catalog-soundunited/default/dw0b413071/bowers/Rich-Content/bandw_formationbar_be_desktop.jpg"
				secondaryBtnTxt={t("exploreBtn")}
				imgAlt={t("imgAlt")}
				currentPage={t("heading")}
				locale={locale}
			/>
			<section className="technology-section" id="section">
				<h2 className="section__title">{t("intro.heading")}</h2>
				{(t.raw("intro.paragraphs") as string[]).map((p, i) => (
					<p key={i}>{p}</p>
				))}
			</section>
			<section className="technology-section">
				<h2 className="section__title">{t("section1.heading")}</h2>
				<div className="technology-section-container">
					<div>
						{(t.raw("section1.paragraphs") as string[]).map((p, i) => (
							<p key={i}>{p}</p>
						))}
					</div>
					<img
						style={{
							borderRadius: 10,
						}}
						src="/audio/01.png"
						alt={t("section1.imgAlt")}
					/>
				</div>
			</section>
			<section className="technology-section">
				<h2 className="section__title">{t("section2.heading")}</h2>
				{(t.raw("section2.paragraphs") as string[]).map((p, i) => (
					<p key={i}>{p}</p>
				))}
			</section>
			<section className="technology-section">
				<h2 className="section__title">{t("section3.heading")}</h2>
				{(t.raw("section3.paragraphs") as string[]).map((p, i) => (
					<p key={i}>{p}</p>
				))}
			</section>
			<section className="technology-section">
				<h2 className="section__title">{t("section4.heading")}</h2>
				<div className="technology-section-container">
					<img
						style={{
							borderRadius: 10,
						}}
						src="/audio/02.png"
						alt={t("section4.imgAlt")}
					/>
					<div>
						{(t.raw("section4.paragraphs") as string[]).map((p, i) => (
							<p key={i}>{p}</p>
						))}
					</div>
				</div>
			</section>
			<section className="technology-section">
				<h2 className="section__title">{t("section5.heading")}</h2>
				{(t.raw("section5.paragraphs") as string[]).map((p, i) => (
					<p key={i}>{p}</p>
				))}
			</section>
			<section className="technology-section">
				<h2 className="section__title">{t("section6.heading")}</h2>
				<p>{t("section6.intro")}</p>
				<div className="audio__flex-container">
					{(t.raw("section6.items") as { name: string; text: string }[]).map(
						(item, i, items) => (
							<div className="audio__container" key={item.name}>
								<h3>{item.name}</h3>
								<p>{item.text}</p>
								{i === items.length - 1 && (
									<TransitionLink href="/crestron-integration" className="link">
										{t("moreAboutCrestron")}
									</TransitionLink>
								)}
							</div>
						),
					)}
				</div>
			</section>
			<section className="technology-section">
				<h2 className="section__title">{t("section7.heading")}</h2>
				<div className="audio-flex-process">
					<div>
						<h3>{t("section7.item1.title")}</h3>
						<p>{t("section7.item1.description")}</p>
					</div>
					<div>
						<h3>{t("section7.item2.title")}</h3>
						<p>{t("section7.item2.description")}</p>
					</div>
					<div>
						<h3>{t("section7.item3.title")}</h3>
						<p>{t("section7.item3.description")}</p>
					</div>
					<div>
						<h3>{t("section7.item4.title")}</h3>
						<p>{t("section7.item4.description")}</p>
					</div>
					<div>
						<h3>{t("section7.item5.title")}</h3>
						<p>{t("section7.item5.description")}</p>
					</div>
					<div>
						<h3>{t("section7.item6.title")}</h3>
						<p>{t("section7.item6.description")}</p>
					</div>
				</div>
			</section>
			<Faqs faqs="audio.faqs" />
			<ContactUsBanner />
		</main>
	);
}
