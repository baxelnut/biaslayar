// @ts-nocheck
import { createClient } from "npm:@supabase/supabase-js@2";

const MAX_BODY_CHARS = 16_000;
const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const KNOWN_ERRORS = new Set([
  "consent_required",
  "invalid_name",
  "invalid_message",
  "invalid_contact",
  "invalid_region",
  "invalid_category",
  "rate_limited",
]);

const allowedOrigins = (Deno.env.get("ALLOWED_ORIGINS") ?? "")
  .split(",")
  .map((value) => value.trim())
  .filter(Boolean);
const turnstileSecret = Deno.env.get("TURNSTILE_SECRET_KEY") ?? "";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL") ?? "",
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
  { auth: { persistSession: false, autoRefreshToken: false } },
);

const text = (value: unknown) => (typeof value === "string" ? value : "");

function corsHeaders(origin: string | null) {
  const headers: Record<string, string> = {
    Vary: "Origin",
    "Access-Control-Allow-Headers":
      "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
  };
  if (origin && allowedOrigins.includes(origin))
    headers["Access-Control-Allow-Origin"] = origin;
  return headers;
}

function json(body: unknown, status: number, origin: string | null) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(origin), "Content-Type": "application/json" },
  });
}

function clientIp(req: Request) {
  const direct =
    req.headers.get("cf-connecting-ip") ?? req.headers.get("x-real-ip");
  if (direct) return direct.trim();
  return (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim();
}

function fakeCode() {
  return `ASP-${crypto.randomUUID().replaceAll("-", "").slice(0, 10).toUpperCase()}`;
}

async function verifyTurnstile(token: string, ip: string) {
  const form = new FormData();
  form.append("secret", turnstileSecret);
  form.append("response", token);
  if (ip) form.append("remoteip", ip);

  const response = await fetch(VERIFY_URL, { method: "POST", body: form });
  const result = await response.json();
  return result.success === true;
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");

  if (req.method === "OPTIONS")
    return new Response(null, { status: 204, headers: corsHeaders(origin) });
  if (req.method !== "POST") return json({ error: "bad_request" }, 405, origin);
  if (!origin || !allowedOrigins.includes(origin))
    return json({ error: "forbidden" }, 403, origin);
  if (!turnstileSecret) return json({ error: "server_error" }, 500, origin);

  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY_CHARS)
      return json({ error: "bad_request" }, 413, origin);

    let body: Record<string, unknown>;
    try {
      const parsed = JSON.parse(raw);
      if (
        typeof parsed !== "object" ||
        parsed === null ||
        Array.isArray(parsed)
      )
        throw new Error("shape");
      body = parsed;
    } catch {
      return json({ error: "bad_request" }, 400, origin);
    }

    if (text(body.website).trim() !== "")
      return json({ code: fakeCode() }, 200, origin);

    const token = text(body.turnstileToken);
    if (!token || token.length > 2048)
      return json({ error: "captcha_failed" }, 400, origin);

    const ip = clientIp(req);
    if (!(await verifyTurnstile(token, ip)))
      return json({ error: "captcha_failed" }, 400, origin);

    const regencyId = Number(body.regencyId);
    const categoryId = Number(body.categoryId);
    if (!Number.isInteger(regencyId) || regencyId < 1 || regencyId > 32767) {
      return json({ error: "invalid_region" }, 400, origin);
    }
    if (!Number.isInteger(categoryId) || categoryId < 1 || categoryId > 32767) {
      return json({ error: "invalid_category" }, 400, origin);
    }

    const { data, error } = await supabase.rpc("submit_aspiration", {
      p_name: text(body.name),
      p_regency_id: regencyId,
      p_category_id: categoryId,
      p_message: text(body.message),
      p_consent: body.consent === true,
      p_consent_version: text(body.consentVersion),
      p_contact: text(body.contact) || null,
      p_website: null,
      p_client_key: ip || "unknown",
    });

    if (error) {
      const key = KNOWN_ERRORS.has(error.message)
        ? error.message
        : "server_error";
      const status =
        key === "rate_limited" ? 429 : key === "server_error" ? 500 : 400;
      return json({ error: key }, status, origin);
    }

    return json({ code: data }, 200, origin);
  } catch {
    return json({ error: "server_error" }, 500, origin);
  }
});
