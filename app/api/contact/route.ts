import { NextResponse } from "next/server";

const ZAPIER_WEBHOOK = process.env.ZAPIER_WEBHOOK_URL || "";

export async function POST(req: Request) {
  const { firstName, lastName, email, phone, service, message } = await req.json();

  if (!ZAPIER_WEBHOOK) {
    console.warn("ZAPIER_WEBHOOK_URL is not set. Form submission will not be forwarded.");
    return NextResponse.json({ success: true });
  }

  try {
    await fetch(ZAPIER_WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName, lastName, email, phone, service, message }),
    });
  } catch (err) {
    console.error("Failed to send to Zapier:", err);
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
