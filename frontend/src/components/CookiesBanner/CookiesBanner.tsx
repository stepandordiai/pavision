"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import "./styles.scss";

const Banner = () => {
	const t = useTranslations();

	const [cookieBannerVisible, setCookieBannerVisible] = useState(false);

	useEffect(() => {
		if (localStorage.getItem("cookiesBanner") === "hidden") return;
		const timeout = setTimeout(() => {
			setCookieBannerVisible(true);
		}, 2000);

		return () => clearTimeout(timeout);
	}, []);

	const handleCookieBanner = () => {
		setCookieBannerVisible(false);
		localStorage.setItem("cookiesBanner", "hidden");
	};

	return (
		<div className={`banner ${cookieBannerVisible ? "banner--visible" : ""}`}>
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					width: "100%",
				}}
			>
				<p className="banner__logo">{t("cookiesBanner.heading")}</p>
			</div>
			<p>{t("cookiesBanner.description")}</p>
			<div className="cookies-banner__btn-container">
				<button
					onClick={handleCookieBanner}
					className="cookies-banner__secondary-btn"
				>
					{t("cookiesBanner.reject")}
				</button>
				<button
					onClick={handleCookieBanner}
					className="cookies-banner__primary-btn"
				>
					{t("cookiesBanner.accept")}
				</button>
			</div>
		</div>
	);
};

export default Banner;
