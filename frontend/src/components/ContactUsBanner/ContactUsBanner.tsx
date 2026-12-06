"use client";

import { supabase } from "@/lib/supabase";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import "./styles.scss";
import ContactForm from "../ContactForm/ContactForm";

const INIT_FORM = {
	name: "",
	tel: "",
	email: "",
	message: "",
};

export default function ContactUsBanner() {
	const t = useTranslations();

	const [formError, setFormError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);
	const [success, setSuccess] = useState(false);
	const [form, setForm] = useState(INIT_FORM);

	const handleForm = (name: string, value: string) => {
		setForm((prev) => ({ ...prev, [name]: value }));
	};

	// TODO: LEARN THIS
	// Supabase
	const createClient = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		setFormError(null);
		setLoading(true);

		const { error } = await supabase.from("clients").insert([form]);
		if (error) {
			if (error.code !== "23505") {
				setFormError(error.message);
				console.error("Insert error:", error.message);
				setLoading(false);
				return;
			}
		}

		// TODO: LEARN THIS
		fetch("/api/notify-lead", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(form),
		}).catch(() => {});

		setLoading(false);
		setSuccess(true);

		setTimeout(() => {
			setSuccess(false);
			setForm(INIT_FORM);
		}, 3000);
	};

	return (
		<section className="contact-us-banner">
			<div>
				<h2 className="contact-us-banner__heading">
					{t("contactUsBanner.heading")}
				</h2>
				<p>
					{t("contactUsBanner.description")}{" "}
					<a className="link" href="mailto:info@pavision.cz">
						info@pavision.cz
					</a>
					.
				</p>
			</div>
			<div>
				<ContactForm />
			</div>
		</section>
	);
}
