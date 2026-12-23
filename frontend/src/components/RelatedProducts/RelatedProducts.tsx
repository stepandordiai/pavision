import { getTranslations } from "next-intl/server";
import { getRelatedProducts } from "@/lib/api/products";
import RelatedProductsSwiper from "./RelatedProductsSwiper";
import "./styles.scss";

type RelatedProductsProps = {
	category: string;
	id: number;
};

const RelatedProducts = async ({ category, id }: RelatedProductsProps) => {
	const t = await getTranslations("products");
	const { data, error } = await getRelatedProducts(category, id);

	if (error) console.error("Related products:", error.message);
	if (!data?.length) return null;

	return (
		<section className="related-products">
			<div className="technology-products-container">
				<span className="related-products__category">{category}</span>
				<h2 className="related-products__heading">{t("relatedProducts")}</h2>
			</div>
			<RelatedProductsSwiper products={data} />
		</section>
	);
};

export default RelatedProducts;
