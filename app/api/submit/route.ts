import { createHash } from "node:crypto";
import { formLabels, isFormId, limits, requiredFields, type FormId } from "@/lib/forms";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_ELAPSED_MS = 3000;

type Body = {
  form?: unknown;
  name?: unknown;
  email?: unknown;
  reason?: unknown;
  message?: unknown;
  website?: unknown;
  elapsedMs?: unknown;
  path?: unknown;
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const ok = () => Response.json({ ok: true });
const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status });

function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    const o = new URL(origin).host;
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    return !!host && o === host;
  } catch {
    return false;
  }
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

async function save(env: NodeJS.ProcessEnv, row: Record<string, string>) {
  const res = await fetch(`${env.SUPABASE_URL}/rest/v1/rpc/da_empathora_submit`, {
    method: "POST",
    headers: {
      apikey: env.SUPABASE_PUBLISHABLE_KEY!,
      Authorization: `Bearer ${env.SUPABASE_PUBLISHABLE_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(row),
    cache: "no-store",
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    // The database function raises 'rate_limited' when the same visitor sends too much.
    if (text.includes("rate_limited")) return "rate_limited" as const;
    throw new Error(`supabase ${res.status}: ${text.slice(0, 300)}`);
  }
  return "saved" as const;
}

async function notify(env: NodeJS.ProcessEnv, form: FormId, f: Record<string, string>) {
  const rows = [
    ["Form", formLabels[form]],
    ["Name", f.name],
    ["Email", f.email],
    ["Reason", f.reason],
    ["Message", f.message],
    ["Page", f.source_path],
  ].filter(([, v]) => v);
  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="color:#6b0f26;font-weight:bold;vertical-align:top">${k}</td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join("")}</table><p style="font-family:Arial,sans-serif;font-size:12px;color:#777">Sent from the form on www.daempathora.org. Reply to this email to answer the visitor.</p>`;
  const who = f.name || f.email;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.NOTIFY_FROM,
      to: [env.NOTIFY_TO],
      reply_to: f.email || undefined,
      subject: `[${formLabels[form]}] New ${form === "contact" ? "message" : "signup"} from ${who}`,
      html,
    }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`resend ${res.status}: ${(await res.text().catch(() => "")).slice(0, 300)}`);
}

export async function POST(req: Request) {
  if (!(req.headers.get("content-type") ?? "").includes("application/json")) return fail(415, "json_only");
  if (!sameOrigin(req)) return fail(403, "origin");

  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return fail(400, "bad_json");
  }

  if (!isFormId(body.form)) return fail(400, "unknown_form");
  const form = body.form;

  // Spam checks. Bots get a normal-looking success and nothing is saved.
  if (str(body.website, 200)) return ok();
  if (typeof body.elapsedMs !== "number" || body.elapsedMs < MIN_ELAPSED_MS) return ok();

  const f = {
    name: str(body.name, limits.name),
    email: str(body.email, limits.email).toLowerCase(),
    reason: str(body.reason, limits.reason),
    message: str(body.message, limits.message),
    source_path: str(body.path, 200),
  };
  for (const key of requiredFields[form]) if (!f[key]) return fail(400, `missing_${key}`);
  if (f.email && !EMAIL.test(f.email)) return fail(400, "bad_email");

  const env = process.env;
  if (!env.SUPABASE_URL || !env.SUPABASE_PUBLISHABLE_KEY || !env.IP_HASH_SALT) {
    console.error("submit: missing Supabase environment variables");
    return fail(503, "not_configured");
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  const ipHash = createHash("sha256").update(`${env.IP_HASH_SALT}:${ip}`).digest("hex");

  try {
    const result = await save(env, {
      p_form: form,
      p_name: f.name,
      p_email: f.email,
      p_reason: f.reason,
      p_message: f.message,
      p_source_path: f.source_path,
      p_ip_hash: ipHash,
      p_user_agent: (req.headers.get("user-agent") ?? "").slice(0, 300),
    });
    if (result === "rate_limited") return fail(429, "rate_limited");
  } catch (err) {
    console.error("submit: save failed", err);
    return fail(502, "save_failed");
  }

  if (env.RESEND_API_KEY && env.NOTIFY_TO && env.NOTIFY_FROM) {
    try {
      await notify(env, form, f);
    } catch (err) {
      // Saved but not emailed: still a success for the visitor.
      console.error("submit: email failed", err);
    }
  } else {
    console.error("submit: email variables missing, entry saved without alert");
  }

  return ok();
}
