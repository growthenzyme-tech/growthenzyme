import { NextRequest, NextResponse } from "next/server";

const TARGET_EMAIL = "contact@growthenzyme.com";
const MAX_INQUIRIES_PER_24H = 3;
const WINDOW_MS = 24 * 60 * 60 * 1000;
const MIN_SUBMIT_TIME_MS = 1200;
const MAX_BODY_BYTES = 16_384;
const COOKIE_NAME = "ge_contact_inq";
const MAX_TRACKED_IPS = 10_000;

declare global {
  var __geInquiryRateMap: Map<string, number[]> | undefined;
  var __geCookieHmacSecret: string | undefined;
}

const rateMap =
  globalThis.__geInquiryRateMap ?? new Map<string, number[]>();
globalThis.__geInquiryRateMap = rateMap;

function getCookieSecret(): string {
  if (process.env.CONTACT_COOKIE_SECRET) {
    return process.env.CONTACT_COOKIE_SECRET;
  }
  if (!globalThis.__geCookieHmacSecret) {
    globalThis.__geCookieHmacSecret =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? `${crypto.randomUUID()}-${crypto.randomUUID()}`
        : `${Date.now()}-${Math.random()}`;
  }
  return globalThis.__geCookieHmacSecret;
}

async function signPayload(payload: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(getCookieSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payload));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function verifyAndParseCookie(
  rawCookie: string | undefined,
  now: number
): Promise<number[]> {
  if (!rawCookie) return [];
  const dotIdx = rawCookie.lastIndexOf(".");
  if (dotIdx <= 0) return [];
  const payload = rawCookie.slice(0, dotIdx);
  const providedSig = rawCookie.slice(dotIdx + 1);
  const expectedSig = await signPayload(payload);
  if (providedSig.length !== expectedSig.length) return [];

  // Constant-time comparison
  let mismatch = 0;
  for (let i = 0; i < expectedSig.length; i++) {
    mismatch |= providedSig.charCodeAt(i) ^ expectedSig.charCodeAt(i);
  }
  if (mismatch !== 0) return [];

  const parsed = payload
    .split(",")
    .map((part) => Number(part))
    .filter((n) => Number.isFinite(n));
  return pruneRecent(parsed, now).slice(-MAX_INQUIRIES_PER_24H);
}

function getClientIp(req: NextRequest): string {
  const cfIp = req.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "unknown";
}

function isAllowedOrigin(req: NextRequest): boolean {
  if (process.env.NODE_ENV !== "production") return true;
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      return originHost === host;
    } catch {
      return false;
    }
  }
  const secFetchSite = req.headers.get("sec-fetch-site");
  return secFetchSite === "same-origin";
}

function pruneRecent(timestamps: number[], now: number): number[] {
  return timestamps.filter((ts) => Number.isFinite(ts) && now - ts < WINDOW_MS);
}

function formatWaitDuration(seconds: number): string {
  const mins = Math.max(1, Math.ceil(seconds / 60));
  if (mins < 60) return `${mins} minute${mins === 1 ? "" : "s"}`;
  const hours = Math.floor(mins / 60);
  const remMins = mins % 60;
  if (remMins === 0) return `${hours} hour${hours === 1 ? "" : "s"}`;
  return `${hours}h ${remMins}m`;
}

export async function POST(req: NextRequest) {
  if (!isAllowedOrigin(req)) {
    return NextResponse.json(
      { error: "Cross-origin requests are not allowed." },
      { status: 403 }
    );
  }

  const contentLengthHeader = req.headers.get("content-length");
  if (contentLengthHeader && Number(contentLengthHeader) > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Request payload too large." },
      { status: 413 }
    );
  }

  let rawText: string;
  try {
    rawText = await req.text();
  } catch {
    return NextResponse.json(
      { error: "Unable to read request payload." },
      { status: 400 }
    );
  }

  if (rawText.length > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Request payload too large." },
      { status: 413 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(rawText) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot check against spam bots
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json(
      { error: "Submission rejected." },
      { status: 400 }
    );
  }

  const now = Date.now();

  // Basic bot-timing check: reject automated instant POSTs without a real form load
  const formLoadedAt =
    typeof body.formLoadedAt === "number" ? body.formLoadedAt : 0;
  if (
    !Number.isFinite(formLoadedAt) ||
    formLoadedAt <= 0 ||
    now - formLoadedAt < MIN_SUBMIT_TIME_MS
  ) {
    return NextResponse.json(
      { error: "Please wait a moment before submitting your inquiry." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";
  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const service =
    typeof body.service === "string" && body.service.trim()
      ? body.service.trim()
      : "Performance Marketing";
  const brief = typeof body.brief === "string" ? body.brief.trim() : "";

  if (!name || !email || !phone || !brief) {
    return NextResponse.json(
      { error: "Please fill in all required fields marked with *." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (phone.replace(/\D/g, "").length < 7) {
    return NextResponse.json(
      { error: "Please enter a valid phone or WhatsApp number." },
      { status: 400 }
    );
  }

  if (
    name.length > 120 ||
    company.length > 120 ||
    email.length > 254 ||
    phone.length > 32 ||
    service.length > 80 ||
    brief.length > 2500
  ) {
    return NextResponse.json(
      { error: "One or more fields exceed the maximum allowed length." },
      { status: 400 }
    );
  }

  const ip = getClientIp(req);

  if (rateMap.size >= MAX_TRACKED_IPS) {
    for (const [key, list] of rateMap.entries()) {
      const fresh = pruneRecent(list, now);
      if (fresh.length === 0) {
        rateMap.delete(key);
      } else {
        rateMap.set(key, fresh);
      }
    }
    if (rateMap.size >= MAX_TRACKED_IPS) {
      const oldestKey = rateMap.keys().next().value;
      if (oldestKey !== undefined) rateMap.delete(oldestKey);
    }
  }

  const ipRecent =
    ip !== "unknown" ? pruneRecent(rateMap.get(ip) ?? [], now) : [];
  const cookieRecent = await verifyAndParseCookie(
    req.cookies.get(COOKIE_NAME)?.value,
    now
  );
  const combinedCount = Math.max(ipRecent.length, cookieRecent.length);

  if (combinedCount >= MAX_INQUIRIES_PER_24H) {
    const oldestTs = Math.min(
      ...(ipRecent.length ? [ipRecent[0]] : []),
      ...(cookieRecent.length ? [cookieRecent[0]] : [])
    );
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldestTs + WINDOW_MS - now) / 1000)
    );
    return NextResponse.json(
      {
        error: `You have reached the limit of ${MAX_INQUIRIES_PER_24H} inquiries per 24 hours. Please try again in ${formatWaitDuration(
          retryAfterSeconds
        )}.`,
        retryAfterSeconds,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(retryAfterSeconds),
        },
      }
    );
  }

  const subject = `New Project Inquiry: ${service} — ${name}`;
  const lines = [
    "Hello Growth Enzyme! I'd like to discuss a project.",
    "",
    `Name: ${name}`,
    ...(company ? [`Company / Brand: ${company}`] : []),
    `Email: ${email}`,
    `Phone / WhatsApp: ${phone}`,
    `Service Interest: ${service}`,
    "",
    "Project Brief / Objectives:",
    brief,
  ];
  const textBody = lines.join("\n");
  const mailtoUrl = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(textBody)}`;

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  let delivered: "server" | "mailto" = "mailto";

  if (resendApiKey) {
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() ||
      "Growth Enzyme <onboarding@resend.dev>";

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [TARGET_EMAIL],
        reply_to: email,
        subject,
        text: textBody,
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json(
        {
          error:
            "Unable to deliver your inquiry right now. Please try emailing contact@growthenzyme.com directly.",
        },
        { status: 502 }
      );
    }

    delivered = "server";
  } else if (webhookUrl) {
    const webhookRes = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        to: TARGET_EMAIL,
        name,
        company,
        email,
        phone,
        service,
        brief,
        subject,
        submittedAt: new Date(now).toISOString(),
      }),
    });

    if (!webhookRes.ok) {
      return NextResponse.json(
        {
          error:
            "Unable to deliver your inquiry right now. Please try emailing contact@growthenzyme.com directly.",
        },
        { status: 502 }
      );
    }

    delivered = "server";
  }

  const nextIpRecent = [...ipRecent, now].slice(-MAX_INQUIRIES_PER_24H);
  const nextCookieRecent = [...cookieRecent, now].slice(-MAX_INQUIRIES_PER_24H);
  if (ip !== "unknown") {
    rateMap.set(ip, nextIpRecent);
  }

  const remaining = Math.max(
    0,
    MAX_INQUIRIES_PER_24H - Math.max(nextIpRecent.length, nextCookieRecent.length)
  );

  const payload = nextCookieRecent.join(",");
  const signature = await signPayload(payload);

  const response = NextResponse.json({
    ok: true,
    delivered,
    ...(delivered === "mailto" ? { mailtoUrl } : {}),
    remaining,
  });

  response.cookies.set(COOKIE_NAME, `${payload}.${signature}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: Math.floor(WINDOW_MS / 1000),
  });

  return response;
}
