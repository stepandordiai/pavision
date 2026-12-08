import { NextRequest, NextResponse } from "next/server";
import { submitToIndexNow } from "@/lib/indexnow";

export async function POST(req: NextRequest) {
	if (req.headers.get("x-secret") !== process.env.INDEXNOW_SECRET) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}
	const { urls } = await req.json();
	const result = await submitToIndexNow(urls);
	return NextResponse.json(result, { status: result.ok ? 200 : 502 });
}
