"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import "./styles.scss";

type Message = {
	id: string;
	role: "visitor" | "admin" | "system";
	text: string;
	timestamp: number;
	name?: string;
};

/** Quick-reply buttons – edit as needed */
const FAQ_BUTTONS = [
	{ label: "Ceník", text: "Jaká je přibližná cena řešení?" },
	{
		label: "Jak to funguje",
		text: "Jak probíhá spolupráce od návrhu po realizaci?",
	},
	{
		label: "Loxone / Crestron",
		text: "Jaký systém doporučujete – Loxone nebo Crestron?",
	},
	{ label: "Konzultace", text: "Chtěl(a) bych nezávaznou konzultaci." },
];

function getOrCreateSessionId(): string {
	if (typeof window === "undefined") return "";
	let id = localStorage.getItem("pavision_chat_session");
	if (!id) {
		id = crypto.randomUUID();
		localStorage.setItem("pavision_chat_session", id);
	}
	return id;
}

export default function ChatWidget() {
	const [sessionId, setSessionId] = useState("");
	const [messages, setMessages] = useState<Message[]>([]);
	const [input, setInput] = useState("");
	const [name, setName] = useState("");
	const [nameSet, setNameSet] = useState(false);
	const [isOpen, setIsOpen] = useState(false);
	const [sending, setSending] = useState(false);
	const [connected, setConnected] = useState(true);
	const bottomRef = useRef<HTMLDivElement>(null);
	const lastTsRef = useRef<number>(0);

	useEffect(() => {
		const id = getOrCreateSessionId();
		setSessionId(id);
		const savedName = localStorage.getItem("pavision_chat_name");
		if (savedName) {
			setName(savedName);
			setNameSet(true);
		}
	}, []);

	useEffect(() => {
		if (!sessionId || !isOpen) return;

		const poll = async () => {
			try {
				const after = lastTsRef.current || 0;
				const res = await fetch(
					`/api/chat/messages?sessionId=${encodeURIComponent(sessionId)}&after=${after}`,
				);
				if (!res.ok) throw new Error("poll failed");
				const data = await res.json();
				if (data.messages?.length) {
					setMessages((prev) => {
						const existingIds = new Set(prev.map((m) => m.id));
						const newOnes = data.messages.filter(
							(m: Message) => !existingIds.has(m.id),
						);
						if (newOnes.length === 0) return prev;
						const merged = [...prev, ...newOnes].sort(
							(a, b) => a.timestamp - b.timestamp,
						);
						lastTsRef.current = Math.max(
							lastTsRef.current,
							...merged.map((m) => m.timestamp),
						);
						return merged;
					});
				}
				setConnected(true);
			} catch {
				setConnected(false);
			}
		};

		poll();
		const interval = setInterval(poll, 2500);
		return () => clearInterval(interval);
	}, [sessionId, isOpen]);

	useEffect(() => {
		bottomRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [messages, isOpen]);

	const sendMessage = useCallback(
		async (text: string) => {
			if (!text.trim() || !sessionId || sending) return;
			setSending(true);

			const tempId = crypto.randomUUID();
			const optimistic: Message = {
				id: tempId,
				role: "visitor",
				text: text.trim(),
				timestamp: Date.now(),
				name: name || undefined,
			};
			setMessages((prev) => [...prev, optimistic]);
			setInput("");

			try {
				const res = await fetch("/api/chat/send", {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({
						sessionId,
						message: text.trim(),
						name: name || undefined,
					}),
				});
				const data = await res.json();
				if (data.message) {
					setMessages((prev) =>
						prev.map((m) => (m.id === tempId ? data.message : m)),
					);
					lastTsRef.current = Math.max(
						lastTsRef.current,
						data.message.timestamp,
					);
				}
			} catch {
				setMessages((prev) =>
					prev.map((m) =>
						m.id === tempId ? { ...m, text: m.text + " (neodesláno)" } : m,
					),
				);
			} finally {
				setSending(false);
			}
		},
		[sessionId, name, sending],
	);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		sendMessage(input);
	};

	const handleNameSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (name.trim()) {
			localStorage.setItem("pavision_chat_name", name.trim());
			setNameSet(true);
		}
	};

	return (
		<>
			{/* Floating button – replaces the old WhatsApp float-contact */}
			{!isOpen && (
				<button
					type="button"
					className="tg-chat-float-btn"
					onClick={() => setIsOpen(true)}
					aria-label="Otevřít chat"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="20"
						height="20"
						fill="currentColor"
						viewBox="0 0 16 16"
					>
						<path d="M16 2a2 2 0 0 0-2-2H2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h9.586a1 1 0 0 1 .707.293l2.853 2.853a.5.5 0 0 0 .854-.353zM5 6a1 1 0 1 1-2 0 1 1 0 0 1 2 0m4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0m3 1a1 1 0 1 1 0-2 1 1 0 0 1 0 2" />
					</svg>
				</button>
			)}

			{/* Chat window */}
			{isOpen && (
				<div className="tg-chat-window">
					{/* Header */}
					<div className="tg-chat-header">
						<div>
							<h2 className="tg-chat-title">P&A Vision – podpora</h2>
							<p className="tg-chat-status">
								{connected ? "● Online" : "○ Připojuji…"}
							</p>
						</div>
						<button
							type="button"
							className="tg-chat-close"
							onClick={() => setIsOpen(false)}
							aria-label="Zavřít chat"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="20"
								height="20"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M6 18L18 6M6 6l12 12"
								/>
							</svg>
						</button>
					</div>

					{/* Name gate */}
					{!nameSet ? (
						<form className="tg-chat-name-form" onSubmit={handleNameSubmit}>
							<p className="tg-chat-name-text">
								Dobrý den! Jak vás máme oslovovat?
							</p>
							<input
								type="text"
								className="tg-chat-input"
								value={name}
								onChange={(e) => setName(e.target.value)}
								placeholder="Vaše jméno"
								autoFocus
							/>
							<button type="submit" className="tg-chat-primary-btn">
								Začít chat
							</button>
						</form>
					) : (
						<>
							{/* Messages */}
							<div className="tg-chat-messages">
								{messages.length === 0 && (
									<div className="tg-chat-welcome">
										<p className="tg-chat-welcome-text">
											Dobrý den{name ? `, ${name}` : ""}! Jak vám můžeme pomoci?
										</p>
										<div className="tg-chat-faq">
											{FAQ_BUTTONS.map((btn) => (
												<button
													key={btn.label}
													type="button"
													className="tg-chat-faq-btn"
													onClick={() => sendMessage(btn.text)}
												>
													{btn.label}
												</button>
											))}
										</div>
									</div>
								)}

								{messages.map((m) => (
									<div
										key={m.id}
										className={`tg-chat-bubble-row ${
											m.role === "visitor" ? "is-visitor" : "is-admin"
										}`}
									>
										<div
											className={`tg-chat-bubble ${
												m.role === "visitor" ? "is-visitor" : "is-admin"
											}`}
										>
											{m.role === "admin" && (
												<span className="tg-chat-bubble-label">
													{m.name || "Podpora"}
												</span>
											)}
											<p className="tg-chat-bubble-text">{m.text}</p>
											<span className="tg-chat-bubble-time">
												{new Date(m.timestamp).toLocaleTimeString("cs-CZ", {
													hour: "2-digit",
													minute: "2-digit",
												})}
											</span>
										</div>
									</div>
								))}
								<div ref={bottomRef} />
							</div>

							{/* Quick replies when there are already messages */}
							{messages.length > 0 && (
								<div className="tg-chat-faq tg-chat-faq--bar">
									{FAQ_BUTTONS.map((btn) => (
										<button
											key={btn.label}
											type="button"
											className="tg-chat-faq-btn"
											onClick={() => sendMessage(btn.text)}
										>
											{btn.label}
										</button>
									))}
								</div>
							)}

							{/* Input */}
							<form className="tg-chat-form" onSubmit={handleSubmit}>
								<input
									type="text"
									className="tg-chat-input tg-chat-input--round"
									value={input}
									onChange={(e) => setInput(e.target.value)}
									placeholder="Napište zprávu…"
									disabled={sending}
								/>
								<button
									type="submit"
									className="tg-chat-send-btn"
									disabled={sending || !input.trim()}
									aria-label="Odeslat"
								>
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="16"
										height="16"
										viewBox="0 0 20 20"
										fill="currentColor"
									>
										<path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
									</svg>
								</button>
							</form>
						</>
					)}
				</div>
			)}
		</>
	);
}
