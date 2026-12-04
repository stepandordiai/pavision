import HeroParallax from "@/components/HeroParallax/HeroParallax";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import type { Metadata } from "next";
import ContactUsBanner from "@/components/ContactUsBanner/ContactUsBanner";
import Faqs from "@/components/Faqs/Faqs";
import "./styles.scss";

const PAGE = "cinema-and-video";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "cinemaAndVideo.meta" });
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
			images: [{ url: "/pavision-og.png", width: 1200, height: 630 }],
		},
	};
}

export default async function CinemaAndVideo({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);
	const t = await getTranslations("cinemaAndVideo");

	return (
		<main>
			<HeroParallax
				heading={t("title")}
				subheading={t("subtitle")}
				imgSrc="/video/01-c.png"
				secondaryBtnTxt={t("exploreBtn")}
				imgAlt={t("imgAlt")}
				currentPage={t("heading")}
				locale={locale}
			/>
			<section className="section" id="section">
				<h2 className="section__title">{t("intro.heading")}</h2>
				{(t.raw("intro.paragraphs") as string[]).map((p, i) => (
					<p key={i}>{p}</p>
				))}
			</section>
			<section className="section">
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
						src="/video/02.jpg"
						alt={t("section1.imgAlt")}
					/>
				</div>
			</section>
			<section className="section">
				<h2 className="section__title">{t("section2.heading")}</h2>
				{(t.raw("section2.paragraphs") as string[]).map((p, i) => (
					<p key={i}>{p}</p>
				))}
			</section>
			<section className="section">
				<h2 className="section__title">{t("section3.heading")}</h2>
				<div className="technology-section-container">
					<img
						style={{
							borderRadius: 10,
						}}
						src="/video/03.png"
						alt={t("section3.imgAlt")}
					/>
					<div>
						{(t.raw("section3.paragraphs") as string[]).map((p, i) => (
							<p key={i}>{p}</p>
						))}
					</div>
				</div>
			</section>
			<section className="section">
				<h2 className="section__title">{t("section4.heading")}</h2>
				{(t.raw("section4.paragraphs") as string[]).map((p, i) => (
					<p key={i}>{p}</p>
				))}
			</section>
			<section className="section">
				<h2 className="section__title">{t("section5.heading")}</h2>
				{(t.raw("section5.paragraphs") as string[]).map((p, i) => (
					<p key={i}>{p}</p>
				))}
			</section>
			<section className="section">
				<h2 className="section__title">{t("section6.heading")}</h2>
				<p>{t("section6.intro")}</p>
				{(t.raw("section6.items") as { name: string; text: string }[]).map(
					(item) => (
						<div key={item.name}>
							<h3>{item.name}</h3>
							<p>{item.text}</p>
						</div>
					),
				)}
			</section>
			<section className="section">
				<h2 className="section__title">{t("section7.heading")}</h2>

				<div className="video-flex-process">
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
			<Faqs faqs="cinemaAndVideo.faqs" />
			<ContactUsBanner />
		</main>
	);
}
