import { Link } from "@/i18n/navigation";
import { type Metadata } from "next";
import { useTranslations } from "next-intl";

export const metadata: Metadata = {
	title: "404",
};

const NotFound = () => {
	const t = useTranslations("notFound");
	return (
		<main className="not-found">
			<p aria-hidden="true">(┬┬﹏┬┬)</p>
			<h1>{t("heading")}</h1>
			<Link className="link" href="/">
				{t("backHome")}
			</Link>
		</main>
	);
};

export default NotFound;
