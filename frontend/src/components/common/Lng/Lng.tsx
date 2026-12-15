"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import classNames from "classnames";
import Image from "next/image";
import "./Lng.scss";

const languages = [
	{ label: "Čeština", code: "cs", icon: "/lng-icons/cs.png" },
	{ label: "English", code: "en", icon: "/lng-icons/en.png" },
	{ label: "Deutsch", code: "de", icon: "/lng-icons/de.png" },
	{ label: "Slovenčina", code: "sk", icon: "/lng-icons/sk.png" },
	{ label: "Polski", code: "pl", icon: "/lng-icons/pl.png" },
] as const;

// TODO: LEARN THIS
const Lng = () => {
	const t = useTranslations();
	const pathname = usePathname();
	const locale = useLocale();

	return (
		<nav className="lng" aria-label={t("language")}>
			{languages.map((lng) => {
				const isActive = lng.code === locale;
				return (
					<Link
						key={lng.code}
						href={pathname}
						locale={lng.code}
						hrefLang={lng.code}
						lang={lng.code}
						scroll={false}
						prefetch={false}
						aria-current={isActive ? "true" : undefined}
						className={classNames("lng__btn", {
							"lng__btn--selected": isActive,
						})}
					>
						<Image src={lng.icon} width={24} height={24} alt="" unoptimized />
						<span>{lng.label}</span>
					</Link>
				);
			})}
		</nav>
	);
};

export default Lng;
