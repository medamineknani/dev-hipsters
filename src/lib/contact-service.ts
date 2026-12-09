import {
  contactMessages,
  createContactSchema,
  localeFromFormData,
  type ContactResult,
} from "@/lib/contact-schema";
import { mailerConfigured, sendContactEmails } from "@/lib/mailer";

/**
 * Rate limiting — in-memory sliding window.
 * Suitable for a single-instance deployment (VPS, Node server).
 * On serverless / multi-instance hosting, swap the Map for a KV or Redis store.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

export function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);

  // Opportunistic cleanup so the map cannot grow unbounded
  if (hits.size > 500) {
    for (const [k, v] of hits) {
      if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
    }
  }

  return recent.length > MAX_PER_WINDOW;
}

async function verifyTurnstile(token: string | null, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured → skip
  if (!token) return false;

  try {
    const body = new URLSearchParams({ secret, response: token, remoteip: ip });
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      { method: "POST", body, cache: "no-store" },
    );
    const json = (await res.json()) as { success?: boolean };
    return json.success === true;
  } catch (err) {
    console.error("[contact] turnstile verification failed", err);
    return false;
  }
}

/**
 * Full contact submission pipeline: honeypot → validation → timing →
 * rate limit → anti-bot → delivery. Never reports success for an
 * undelivered message.
 */
export async function processContactSubmission(
  formData: FormData,
  clientIp: string,
): Promise<ContactResult> {
  const raw = {
    name: formData.get("name"),
    company: formData.get("company"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    service: formData.get("service"),
    budget: formData.get("budget"),
    message: formData.get("message"),
    consent: formData.get("consent"),
    website: formData.get("website"),
    elapsedMs: formData.get("elapsedMs"),
  };

  const locale = localeFromFormData(formData);
  const m = contactMessages(locale);

  // 1. Honeypot — silently accepted, never forwarded
  if (typeof raw.website === "string" && raw.website.length > 0) {
    return { ok: true, message: m.honeypotAck };
  }

  // 2. Validation
  const parsed = createContactSchema(locale).safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return {
      ok: false,
      message: m.invalidFields,
      fieldErrors: fieldErrors as Partial<Record<string, string>>,
    };
  }

  const data = parsed.data;

  // 3. Timing guard — a human cannot fill this form in under 2.5s
  if (typeof data.elapsedMs === "number" && data.elapsedMs < 2500) {
    return { ok: false, message: m.tooFast };
  }

  // 4. Rate limit per IP
  if (isRateLimited(clientIp)) {
    return {
      ok: false,
      message: m.rateLimited,
    };
  }

  // 5. Optional Turnstile
  const turnstileToken = formData.get("cf-turnstile-response");
  const turnstileOk = await verifyTurnstile(
    typeof turnstileToken === "string" ? turnstileToken : null,
    clientIp,
  );
  if (!turnstileOk) {
    return {
      ok: false,
      message: m.turnstileFailed,
    };
  }

  // 6. Delivery — never fake success
  if (!mailerConfigured()) {
    console.error(
      "[contact] SMTP is not configured. Set SMTP_HOST, SMTP_USER and SMTP_PASSWORD.",
    );
    return {
      ok: false,
      message: m.mailerUnavailable,
    };
  }

  try {
    await sendContactEmails(data, locale);
    return {
      ok: true,
      message: m.success,
    };
  } catch (err) {
    console.error("[contact] send failed", err);
    return {
      ok: false,
      message: m.failure,
    };
  }
}
