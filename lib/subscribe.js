// Checks one sign-up and emails it to the owner. Used by api/subscribe.js (Vercel) and server.mjs (local).
const TERMS_VERSION = "24 December 2026";
const EMAIL = /^[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
const GOALS = ["Reading", "Moving", "Studying", "Sleep", "Something else"];
const MAX_BODY = 2048;

// Best effort: memory is per server instance. Enough to stop one visitor flooding the mailbox.
const WINDOW = 10 * 60 * 1000;
const PER_VISITOR = 5;
const PER_INSTANCE = 60;
const hits = new Map();
let all = [];

export function resetLimits() { hits.clear(); all = []; }

function limited(ip, now) {
  const fresh = (list) => list.filter((t) => now - t < WINDOW);
  all = fresh(all);
  const mine = fresh(hits.get(ip) || []);
  if (mine.length >= PER_VISITOR || all.length >= PER_INSTANCE) return true;
  if (hits.size > 5000) hits.clear();
  hits.set(ip, [...mine, now]);
  all.push(now);
  return false;
}

/** Letters, spaces and name punctuation only, so nothing typed can act as markup, a link or a header. */
const cleanName = (value) => String(value ?? "").normalize("NFC").replace(/\s+/g, " ").replace(/[^\p{L}\p{M} '-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 40);

const when = (date) => new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeStyle: "short", timeZone: "Africa/Casablanca" }).format(date);

export function compose(data, date = new Date()) {
  const join = data.type === "join";
  const lines = [
    join ? "New founding list sign-up, sent from the Dima landing page." : "Optional answers, sent from the Dima landing page.",
    "",
    `Email: ${data.email}`,
    `Date: ${when(date)} (Morocco time)`,
    `Exact time: ${date.toISOString()}`,
  ];
  if (join) lines.push(`Consent: ticked (terms and privacy policy of ${TERMS_VERSION})`);
  else lines.push(`First name: ${data.name || "-"}`, `Goals: ${data.goals.join(", ") || "-"}`, `Story emails: ${data.news ? "yes" : "no"}`);
  lines.push("", "Dima, by Altio");
  return {
    subject: join ? `Dima sign-up: ${data.email}` : `Dima answers: ${data.email}`,
    text: lines.join("\n"),
    replyTo: data.email,
  };
}

export async function resendMailer(message, env = process.env) {
  if (!env.RESEND_API_KEY || !env.SIGNUP_TO) throw new Error("email not configured: set RESEND_API_KEY and SIGNUP_TO");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: env.SIGNUP_FROM || "Dima <onboarding@resend.dev>", to: [env.SIGNUP_TO], reply_to: message.replyTo, subject: message.subject, text: message.text }),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error(`email service answered ${response.status}: ${(await response.text()).slice(0, 200)}`);
}

async function readBody(request) {
  // Vercel parses JSON itself; the local server hands over the raw stream.
  if (request.body !== undefined) {
    const raw = typeof request.body === "string" ? request.body : JSON.stringify(request.body);
    if (raw.length > MAX_BODY) throw new Error("too large");
    return JSON.parse(raw);
  }
  let raw = "";
  for await (const chunk of request) {
    raw += chunk;
    if (raw.length > MAX_BODY) throw new Error("too large");
  }
  return JSON.parse(raw);
}

export async function handle(request, response, mailer = resendMailer) {
  const reply = (status, body) => {
    response.statusCode = status;
    response.setHeader("Content-Type", "application/json; charset=utf-8");
    response.setHeader("Cache-Control", "no-store");
    response.setHeader("X-Content-Type-Options", "nosniff");
    response.end(JSON.stringify(body));
  };

  if (request.method !== "POST") { response.setHeader("Allow", "POST"); return reply(405, { ok: false }); }
  // JSON only and no CORS headers: other websites cannot post here from a visitor's browser.
  if (!String(request.headers["content-type"] || "").startsWith("application/json")) return reply(415, { ok: false });
  const origin = request.headers.origin;
  if (origin) {
    let host = "";
    try { host = new URL(origin).host; } catch { /* "null" or malformed */ }
    if (host !== request.headers.host) return reply(403, { ok: false });
  }

  let input;
  try { input = await readBody(request); } catch { return reply(400, { ok: false }); }
  if (!input || typeof input !== "object") return reply(400, { ok: false });

  // Bots fill the hidden field or submit instantly. They get a normal answer and nothing is sent.
  if (input.website) return reply(200, { ok: true });
  if (typeof input.elapsed !== "number" || input.elapsed < 1200) return reply(200, { ok: true });

  const email = typeof input.email === "string" ? input.email.trim() : "";
  if (email.length > 120 || !EMAIL.test(email)) return reply(400, { ok: false, error: "email" });
  let data;
  if (input.type === "join") {
    if (input.agree !== true) return reply(400, { ok: false, error: "consent" });
    data = { type: "join", email };
  } else if (input.type === "details") {
    const goals = Array.isArray(input.goals) ? GOALS.filter((g) => input.goals.includes(g)) : [];
    data = { type: "details", email, name: cleanName(input.name), goals, news: input.news === true };
  } else return reply(400, { ok: false });

  const ip = String(request.headers["x-forwarded-for"] || request.socket?.remoteAddress || "?").split(",")[0].trim();
  if (limited(ip, Date.now())) return reply(429, { ok: false });

  try {
    await mailer(compose(data));
  } catch (error) {
    console.error("sign-up not delivered:", error.message); // never log the visitor's details
    return reply(502, { ok: false });
  }
  return reply(200, { ok: true });
}
