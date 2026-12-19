import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { BASE_URL } from "@/lib/constants";
import { getProducts } from "@/lib/api/products";

const staticPaths = [
	"",
	"/about-us",
	"/for-developers",
	"/for-architects",
	"/products",
	"/contacts",
	"/appointment",
	"/access-control",
	"/lighting",
	"/shades",
	"/climate",
	"/cinema-and-video",
	"/audio",
	"/security",
	"/loxone-smart-home",
	"/crestron-integration",
	"/privacy-policy",
];

function entries(path: string, lastModified?: string): MetadataRoute.Sitemap {
	const languages: Record<string, string> = Object.fromEntries(
		routing.locales.map((l) => [l, `${BASE_URL}/${l}${path}`]),
	);
	languages["x-default"] = `${BASE_URL}/${routing.defaultLocale}${path}`;

	return routing.locales.map((locale) => ({
		url: `${BASE_URL}/${locale}${path}`,
		lastModified,
		alternates: { languages },
	}));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const { data } = await getProducts();
	const products = data ?? [];

	const latestUpdate = products
		.map((p) => p.updated_at)
		.sort()
		.at(-1);

	return [
		...staticPaths.flatMap((p) =>
			entries(p, p === "/products" ? latestUpdate : undefined),
		),
		...products.flatMap((p) => entries(`/products/${p.slug}`, p.updated_at)),
	];
}
