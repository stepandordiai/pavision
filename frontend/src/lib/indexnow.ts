const HOST = "www.pavision.cz";

export async function submitToIndexNow(urls: string[]) {
	const key = process.env.INDEXNOW_KEY;
	if (!key || urls.length === 0) return { ok: false, status: 0 };

	const res = await fetch("https://api.indexnow.org/indexnow", {
		method: "POST",
		headers: { "Content-Type": "application/json; charset=utf-8" },
		body: JSON.stringify({
			host: HOST,
			key,
			keyLocation: `https://${HOST}/${key}.txt`,
			urlList: urls.slice(0, 10000), // max 10,000 per request
		}),
	});

	return { ok: res.ok, status: res.status }; // 200 or 202 = accepted
}

// One page -> all language versions
export function localizedUrls(
	path: string,
	locales = ["cs", "en", "de", "sk", "pl"],
) {
	return locales.map((l) => `https://${HOST}/${l}${path}`);
}
