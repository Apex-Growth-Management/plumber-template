import { NextResponse } from "next/server";

const ZAPIER_WEBHOOK = process.env.ZAPIER_WEBHOOK_URL || "";

/* ── Rate limiter (in-memory, 5 requests per IP per 60s) ── */
const rateMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const WINDOW_MS = 60_000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count++;
  return entry.count > RATE_LIMIT;
}

/* ── Sanitization helpers ── */
function sanitize(str: unknown, maxLength = 500): string {
  if (typeof str !== "string") return "";
  return str.trim().slice(0, maxLength).replace(/[<>]/g, "");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ── POST handler ── */
export async function POST(req: Request) {
  // Rate limit by IP
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 },
    );
  }

  // Parse + sanitize
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const firstName = sanitize(body.firstName, 100);
  const lastName = sanitize(body.lastName, 100);
  const email = sanitize(body.email, 254);
  const phone = sanitize(body.phone, 30);
  const service = sanitize(body.service, 200);
  const message = sanitize(body.message, 2000);

  // Validate required fields
  if (!firstName || !lastName || !email || !message) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
  }

  // Forward to Zapier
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
