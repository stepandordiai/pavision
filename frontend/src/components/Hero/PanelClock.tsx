"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import styles from "./RoomAutomation.module.scss";

export default function PanelClock() {
	const locale = useLocale();
	const [now, setNow] = useState<Date | null>(null);

	// TODO: learn this
	useEffect(() => {
		const tick = () => setNow(new Date());
		tick();
		const id = setInterval(tick, 1000);
		return () => clearInterval(id);
	}, []);

	const use12h = locale === "en";
	const hours = now?.getHours() ?? 0;
	const minutes = String(now?.getMinutes() ?? 0).padStart(2, "0");

	return (
		<p style={{ textAlign: "right", visibility: now ? "visible" : "hidden" }}>
			{use12h ? hours % 12 || 12 : String(hours).padStart(2, "0")}
			<span className={styles["panel-time-colon"]}>:</span>
			{minutes}
			{use12h && (hours < 12 ? " AM" : " PM")}
		</p>
	);
}
