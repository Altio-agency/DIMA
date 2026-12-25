// Local preview with the same headers and sign-up code as the live site. Usage: npm run dev
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { handle, resendMailer } from "./lib/subscribe.js";

const here = fileURLToPath(new URL(".", import.meta.url));
try { process.loadEnvFile(join(here, ".env")); } catch { /* no .env yet */ }

const root = join(here, "public");
const vercel = JSON.parse(await readFile(join(here, "vercel.json"), "utf8"));
// HSTS is for the https site only.
const headers = vercel.headers[0].headers.filter((h) => h.key !== "Strict-Transport-Security");
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".svg": "image/svg+xml" };

// Without an email key, sign-ups are printed here so the pages can still be tried. The live site never does this.
const mailer = process.env.RESEND_API_KEY ? resendMailer : async (m) => console.log(`\n[NOT SENT, no email key]\n${m.subject}\n${m.text}\n`);

const port = Number(process.env.PORT) || 4180;
createServer(async (request, response) => {
  for (const { key, value } of headers) response.setHeader(key, value);
  const { pathname } = new URL(request.url, "http://local");
  if (pathname === "/api/subscribe") return handle(request, response, mailer);
  try {
    const path = pathname === "/" ? "/index.html" : decodeURIComponent(pathname);
    const file = join(root, path);
    if (!file.startsWith(root + sep)) throw new Error("outside");
    const body = await readFile(file);
    response.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream" });
    response.end(body);
  } catch {
    response.writeHead(404);
    response.end("Not found");
  }
}).listen(port, "127.0.0.1", () => console.log(`http://localhost:${port} (${process.env.RESEND_API_KEY ? "emails are sent" : "emails are only printed"})`));
