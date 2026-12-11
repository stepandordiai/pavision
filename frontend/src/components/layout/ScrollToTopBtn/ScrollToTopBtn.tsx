"use client";

import { useState, useEffect } from "react";
import ArrowUpIcon from "@/components/icons/ArrowUpIcon";
import "./styles.scss";
import { useTranslations } from "next-intl";
import classNames from "classnames";

export default function ScrollToTopBtn() {
	const t = useTranslations();
	const [visible, setVisible] = useState(false);

	// TODO: learn this
	const handleScrollToTop = () => {
		const reduceMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
	};

	useEffect(() => {
		const handleOnScroll = () =>
			setVisible(window.scrollY >= window.innerHeight);

		handleOnScroll();

		// TODO: learn { passive: true }
		window.addEventListener("scroll", handleOnScroll, { passive: true });

		return () => window.removeEventListener("scroll", handleOnScroll);
	}, []);

	return (
		<button
			onClick={handleScrollToTop}
			className={classNames("scroll-to-top-btn", {
				"scroll-to-top-btn--visible": visible,
			})}
			type="button"
			aria-label={t("backToTop")}
		>
			<ArrowUpIcon size={20} />
		</button>
	);
}
