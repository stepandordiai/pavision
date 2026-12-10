"use client";

import { useEffect, useRef, useState } from "react";
import { getProducts } from "@/lib/api/products";
import ProductCard from "@/components/ProductCard/ProductCard";
import classNames from "classnames";
import ChevronDownIcon from "@/components/icons/ChevronDownIcon";
import { useTranslations } from "next-intl";

interface Product {
	id: number;
	slug: string;
	img: string;
	name: string;
	category: string;
	technology: string;
	brand: string;
}

const initFilter = {
	brand: "",
	category: "",
};

export default function ProductsClient() {
	const t = useTranslations();

	const [products, setProducts] = useState<Product[]>([]);
	const [filterVisible, setFilterVisible] = useState(false);
	const [filter, setFilter] = useState(initFilter);

	useEffect(() => {
		const params = new URLSearchParams(window.location.search);
		setFilter({
			brand: params.get("brand") ?? "",
			category: params.get("category") ?? "",
		});
	}, []);

	useEffect(() => {
		getProducts().then(({ data }) => setProducts(data ?? []));
	}, []);

	const uniqueBrands = [...new Set(products.map((product) => product.brand))];

	const uniqueTypes = [...new Set(products.map((p) => p.category))];

	const filteredProducts = products.filter((product) => {
		const filteredBrand = !filter.brand || product.brand === filter.brand;
		const filteredCategory =
			!filter.category || product.category === filter.category;

		return filteredBrand && filteredCategory;
	});

	const filterRef = useRef<HTMLDivElement>(null);
	const listRef = useRef<HTMLParagraphElement>(null);
	const shouldScroll = useRef(false);

	// TODO: LEARN THIS
	const updateUrl = (next: typeof initFilter) => {
		const params = new URLSearchParams();
		if (next.brand) params.set("brand", next.brand);
		if (next.category) params.set("category", next.category);

		const qs = params.toString();
		window.history.replaceState(
			null,
			"",
			qs ? `${window.location.pathname}?${qs}` : window.location.pathname,
		);
	};

	const handleFilter = (name: string, value: string) => {
		shouldScroll.current = true;
		const next = { ...filter, [name]: value };
		setFilter(next);
		updateUrl(next);
	};

	// TODO: learn this
	useEffect(() => {
		if (!shouldScroll.current) return;
		shouldScroll.current = false;

		const filterEl = filterRef.current;
		const listEl = listRef.current;
		if (!filterEl || !listEl) return;

		const STICKY_TOP = 70; // .products__filter top
		const GAP = 20; // flex gap

		// put the list label right below the sticky filter
		const top =
			listEl.getBoundingClientRect().top +
			window.scrollY -
			STICKY_TOP -
			filterEl.offsetHeight -
			GAP;

		window.scrollTo({ top, behavior: "smooth" });
	}, [filter]);

	return (
		<>
			<div
				style={{
					background: "var(--secondary-clr)",
					padding: "10px",
					borderRadius: "10px",
					display: "flex",
					flexDirection: "column",
					gap: "10px",
				}}
			>
				<p>{t("products.bundles")}</p>
				<div className="products-grid">
					{products
						.filter((p) => p.category === "Bundles")
						.map((product) => {
							return <ProductCard key={product.id} product={product} />;
						})}
				</div>
			</div>
			<div
				style={{
					background: "var(--primary-clr)",
					padding: "10px",
					borderRadius: "10px",
					display: "flex",
					flexDirection: "column",
					gap: "10px",
				}}
			>
				<p>{t("products.crestronModules")}</p>
				<div className="products-grid">
					{products
						.filter((p) => p.category === "Program modules")
						.map((product) => {
							return <ProductCard key={product.id} product={product} />;
						})}
				</div>
			</div>
			<div
				ref={filterRef}
				className={classNames("products__filter", {
					"products__filter--visible": filterVisible,
				})}
			>
				<div
					onClick={() => setFilterVisible((prev) => !prev)}
					className="filter__header"
				>
					<p style={{ fontSize: "18px", fontWeight: "500" }}>
						{t("products.filter")}{" "}
						{filter.brand && `(${t("products.brand")}: ${filter.brand})`}{" "}
						{filter.category &&
							`(${t("products.category")}: ${filter.category})`}
					</p>
					<span
						className={`filter__icon ${filterVisible ? "filter__icon--active" : ""}`}
					>
						<ChevronDownIcon size={18} />
					</span>
				</div>

				<div
					className={classNames("products__filter-inner-parent", {
						"products__filter-inner-parent--visible": filterVisible,
					})}
				>
					<div className="products__filter-inner-child">
						<div style={{ display: "flex", flexDirection: "column" }}>
							<label htmlFor="">{t("products.brand")}</label>
							<div style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
								<button
									className="products__filter-btn"
									onClick={() => handleFilter("brand", "")}
									disabled={"" === filter.brand}
								>
									{t("products.all")}
								</button>
								{uniqueBrands.map((brand) => {
									return (
										<button
											key={brand}
											className="products__filter-btn"
											onClick={() => handleFilter("brand", brand)}
											disabled={brand === filter.brand}
										>
											{brand}
										</button>
									);
								})}
							</div>
						</div>
						<div style={{ display: "flex", flexDirection: "column" }}>
							<label htmlFor="">{t("products.category")}</label>
							<div style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
								<button
									className="products__filter-btn"
									onClick={() => handleFilter("category", "")}
									disabled={"" === filter.category}
								>
									{t("products.all")}
								</button>
								{uniqueTypes.map((c) => {
									return (
										<button
											key={c}
											className="products__filter-btn"
											onClick={() => handleFilter("category", c)}
											disabled={c === filter.category}
										>
											{c}
										</button>
									);
								})}
							</div>
						</div>
						<div className="filter__btn-container">
							<button
								className="filter__reset-btn"
								onClick={() => {
									shouldScroll.current = true;
									setFilter(initFilter);
									updateUrl(initFilter);
								}}
								disabled={filter.brand === "" && filter.category === ""}
							>
								{t("products.resetFilters")}
							</button>
							<button
								className="filter__close-btn"
								onClick={() => setFilterVisible(false)}
							>
								{t("products.close")}
							</button>
						</div>
					</div>
				</div>
			</div>
			{!filteredProducts.length ? (
				<p ref={listRef}>{t("products.noResults")}</p>
			) : (
				<div ref={listRef}>
					<div className="products-grid">
						{filteredProducts.map((product, i) => {
							return <ProductCard key={i} product={product} />;
						})}
					</div>
				</div>
			)}
		</>
	);
}
