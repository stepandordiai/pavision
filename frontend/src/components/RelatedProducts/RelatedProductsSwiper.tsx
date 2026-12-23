"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import ProductCard from "../ProductCard/ProductCard";

interface Product {
	id: number;
	slug: string;
	img: string;
	name: string;
	category: string;
	technology: string;
	brand: string;
}

const RelatedProductsSwiper = ({ products }: { products: Product[] }) => (
	<Swiper
		breakpoints={{
			0: { slidesPerView: 1 },
			600: { slidesPerView: 1.75 },
			900: { slidesPerView: 2.75 },
			1200: { slidesPerView: 3.75 },
		}}
		spaceBetween={10}
		className="technology-products-swiper"
	>
		{products.map((product) => (
			<SwiperSlide key={product.id}>
				<ProductCard product={product} />
			</SwiperSlide>
		))}
	</Swiper>
);

export default RelatedProductsSwiper;
