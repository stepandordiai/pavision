"use client";

import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import type { User } from "@supabase/supabase-js";
import getCreatedDate from "@/utils/getCreatedDate";
import { useTranslations } from "next-intl";
import styles from "./Testimonials.module.scss";
import StarIcon from "../icons/StarIcon";
import StarFillIcon from "../icons/StarFillIcon";
import classNames from "classnames";

interface Testimonial {
	id: string;
	author_name: string;
	content: string;
	rating: number;
	created_at: string;
	user_id: string | null;
}

function getInitials(name: string): string {
	return name
		.split(" ")
		.map((w) => w[0])
		.join("")
		.toUpperCase()
		.slice(0, 2);
}

interface StarsProps {
	rating: number;
	interactive?: boolean;
	onChange?: (value: number) => void;
}

function Stars({ rating, interactive = false, onChange }: StarsProps) {
	const t = useTranslations("testimonials");
	const [hovered, setHovered] = useState(0);
	const display = interactive && hovered ? hovered : rating;

	if (!interactive) {
		return (
			<div
				className={styles.stars}
				role="img"
				aria-label={t("ratingOutOf", { rating })}
			>
				{[1, 2, 3, 4, 5].map((i) => (
					<span key={i} className={styles.star} aria-hidden="true">
						{i <= rating ? <StarFillIcon size={24} /> : <StarIcon size={24} />}
					</span>
				))}
			</div>
		);
	}

	return (
		<div className={classNames(styles.stars, styles.starsInteractive)}>
			{[1, 2, 3, 4, 5].map((i) => (
				<button
					key={i}
					type="button"
					className={styles.star}
					onClick={() => onChange?.(i)}
					onMouseEnter={() => setHovered(i)}
					onMouseLeave={() => setHovered(0)}
					aria-pressed={i === rating}
					aria-label={t("rateStars", { count: i })}
				>
					{i <= display ? <StarFillIcon size={24} /> : <StarIcon size={24} />}
				</button>
			))}
		</div>
	);
}

export default function Testimonials() {
	const t = useTranslations();
	const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
	const [user, setUser] = useState<User | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [modalOpen, setModalOpen] = useState(false);
	const [content, setContent] = useState("");
	const [rating, setRating] = useState(5);
	const [authorName, setAuthorName] = useState("");
	const [submitting, setSubmitting] = useState(false);

	const fetchTestimonials = useCallback(async () => {
		const { data, error } = await supabase
			.from("testimonials")
			.select("*")
			.order("created_at", { ascending: false });

		if (!error && data) setTestimonials(data as Testimonial[]);
		setLoading(false);
	}, [supabase]);

	useEffect(() => {
		fetchTestimonials();

		supabase.auth.getUser().then(({ data }) => setUser(data.user));

		const {
			data: { subscription },
		} = supabase.auth.onAuthStateChange((_, session) => {
			setUser(session?.user ?? null);
		});

		return () => subscription.unsubscribe();
	}, [supabase, fetchTestimonials]);

	const openModal = () => {
		setContent("");
		setRating(5);
		setAuthorName("");
		setError("");
		setModalOpen(true);
	};

	const createTestimonial = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		setError("");

		if (authorName.trim().split(" ").length > 2) {
			setError("Please, provide correct name or leave it blank");
			return;
		}

		setSubmitting(true);

		const { error } = await supabase.from("testimonials").insert({
			content: content.trim(),
			rating,
			author_name: authorName,
			user_id: user?.id ?? null,
		});

		if (error) {
			setError(error.message);
			setSubmitting(false);
			return;
		}

		setModalOpen(false);
		fetchTestimonials();
		setSubmitting(false);
	};

	return (
		<section className="section" aria-labelledby="testimonials-heading">
			<h2 id="testimonials-heading" className="section__title">
				{t("testimonials.heading")}
			</h2>
			<button className={styles.btnPrimary} onClick={openModal}>
				<span>{t("testimonials.addTestimonial")}</span>
				<span>+</span>
			</button>
			<div className={styles.grid}>
				{testimonials.map((t) => (
					<article key={t.id} className={styles.card}>
						<div className={styles.cardHeader}>
							<div
								style={{
									display: "flex",
									justifyContent: "center",
									alignItems: "center",
									gap: "5px",
								}}
							>
								<div className={styles.avatar} aria-hidden="true">
									{getInitials(t.author_name)}
								</div>
								<p className={styles.authorName}>{t.author_name}</p>
							</div>
							<time className={styles.date} dateTime={t.created_at}>
								{getCreatedDate(t.created_at)}
							</time>
						</div>
						<Stars rating={t.rating} />
						<p className={styles.content}>{t.content}</p>
					</article>
				))}
			</div>
			{modalOpen && (
				<div className={styles.modal}>
					<div
						className={styles.backdrop}
						onClick={() => setModalOpen(false)}
						role="dialog"
						aria-modal="true"
					></div>
					<form className={styles["modal__form"]} onSubmit={createTestimonial}>
						<div
							style={{
								display: "flex",
								justifyContent: "space-between",
								alignItems: "flex-start",
								marginBottom: "20px",
							}}
						>
							<h3 className={styles.modalTitle}>
								{t("testimonials.leaveTestimonial")}
							</h3>
							<button
								type="button"
								className={styles.modalClose}
								onClick={() => setModalOpen(false)}
								aria-label="Close"
							>
								✕
							</button>
						</div>
						{error && <p style={{ color: "#f00" }}>{error}</p>}
						<div
							className={classNames(styles["input-container"], {
								[styles["input-container--active"]]: authorName,
							})}
						>
							<label htmlFor="name">{t("testimonials.fullName")}</label>
							<input
								id="name"
								className={styles.input}
								type="text"
								placeholder={t("testimonials.nameP")}
								value={authorName}
								onChange={(e) => setAuthorName(e.target.value)}
								maxLength={60}
								required
							/>
						</div>
						<div>
							<label>{t("testimonials.rating")}</label>
							<Stars rating={rating} interactive onChange={setRating} />
						</div>
						<div
							className={classNames(styles["input-container"], {
								[styles["input-container--active"]]: content,
							})}
						>
							<label htmlFor="testimonialMessage">
								{t("testimonials.yourMessage")}
							</label>
							<textarea
								id="testimonialMessage"
								className={styles.textarea}
								placeholder={t("testimonials.yourMessageP")}
								value={content}
								onChange={(e) => setContent(e.target.value)}
								rows={6}
								maxLength={600}
								required
							/>
							<span className={styles["input-length"]}>
								{content.length} / 600
							</span>
						</div>
						<button
							type="submit"
							className={styles["submit-btn"]}
							disabled={submitting}
						>
							{submitting
								? t("testimonials.submitting")
								: t("testimonials.submit")}
						</button>
					</form>
				</div>
			)}
		</section>
	);
}
