"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import "./styles.scss";

export default function LightingScenes() {
	const t = useTranslations();

	const data = [
		{
			state: t("home.whatWeDo.scenes.relax"),
			imgSrc: "/what-we-do/scenes/relax-scene.png",
		},
		{
			state: t("home.whatWeDo.scenes.cooking"),

			imgSrc: "/what-we-do/scenes/cooking-scene.png",
		},
		{
			state: t("home.whatWeDo.scenes.dinner"),

			imgSrc: "/what-we-do/scenes/dinner-scene.png",
		},
		{
			state: t("home.whatWeDo.scenes.party"),

			imgSrc: "/what-we-do/scenes/party-scene.png",
		},
		{
			state: t("home.whatWeDo.scenes.night"),

			imgSrc: "/what-we-do/scenes/night-scene.png",
		},
	];

	const [interiorState, setInteriorState] = useState(data[0]);

	return (
		<div
			style={{
				width: "100%",
				display: "flex",
				flexDirection: "column",
				gap: "10px",
			}}
		>
			<div>
				<p
					style={{
						marginBottom: "10px",
						fontSize: "18px",
					}}
				>
					{t("home.whatWeDo.lightingScenes")}
				</p>
				<div
					style={{
						display: "flex",
						gap: 5,
						flexWrap: "wrap",
					}}
				>
					{data.map((el, i) => {
						return (
							<button
								key={i}
								onClick={() => setInteriorState(el)}
								className={`what-we-do__scene-btn ${interiorState.state === el.state ? "what-we-do__scene-btn--active" : ""}`}
							>
								{el.state}
							</button>
						);
					})}
				</div>
			</div>
			<div
				style={{
					position: "relative",
					width: "100%",
					aspectRatio: "16 / 9",
					overflow: "hidden",
					borderRadius: 10,
				}}
			>
				{data.map((item) => {
					const isActive = item.imgSrc === interiorState.imgSrc;

					return (
						<img
							key={item.imgSrc}
							style={{
								position: "absolute",
								inset: 0,
								width: "100%",
								height: "100%",
								objectFit: "cover",
								objectPosition: "center",
								opacity: isActive ? 1 : 0,
								transition: "opacity 0.5s ease-in-out",
							}}
							src={item.imgSrc}
							alt=""
						/>
					);
				})}
			</div>
		</div>
	);
}
