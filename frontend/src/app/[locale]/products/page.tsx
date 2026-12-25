import ProductsClient from "./ProductsClient";
import Breadcrumbs from "@/components/common/Breadcrumbs/Breadcrumbs";
import { routing } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { getProducts } from "@/lib/api/products";
import "./Products.scss";

export const revalidate = 86400;

const PAGE = "products";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "products.meta" });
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

export default async function Products({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);
	const t = await getTranslations();
	const { data: products } = await getProducts();

	return (
		<main className="products">
			<Breadcrumbs links={[{ label: t("nav.products") }]} locale={locale} />
			<div className="products-inner">
				<h1 className="products__heading">{t("nav.products")}</h1>
				<ProductsClient products={products ?? []} />
			</div>
		</main>
	);
}
