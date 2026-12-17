import type { IncomingMessage, ServerResponse } from "node:http";

/**
 * Vercel serverless function: POST /api/contact
 * Forwards the portfolio contact form to FormSubmit.co from the server, which
 * emails it to the owner. Doing this server-side avoids the browser CORS/AJAX
 * failure on formsubmit.co and keeps the visitor's experience instant.
 */

type VercelRequest = IncomingMessage & { body?: unknown };
type Payload = { name?: unknown; email?: unknown; message?: unknown; website?: unknown };

const RECIPIENT = process.env.CONTACT_TO || process.env.SMTP_USER || "rkrajbhai726@gmail.com";
const FORMSUBMIT_URL = `https://formsubmit.co/${RECIPIENT}`;

function send(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

function readBody(req: VercelRequest): Promise<Payload> {
  if (req.body && typeof req.body === "object") return Promise.resolve(req.body as Payload);
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 16_000) reject(new Error("Payload too large"));
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(raw || "{}") as Payload);
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

export default async function handler(req: VercelRequest, res: ServerResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return send(res, 405, { ok: false, error: "Method not allowed" });
  }

  let data: Payload;
  try {
    data = await readBody(req);
  } catch {
    return send(res, 400, { ok: false, error: "Invalid request body" });
  }

  if (data.website) return send(res, 200, { ok: true }); // honeypot

  const name = String(data.name ?? "").trim();
  const email = String(data.email ?? "").trim();
  const message = String(data.message ?? "").trim();

  if (!name || !email || !message || name.length > 120 || email.length > 200 || message.length > 5000) {
    return send(res, 400, { ok: false, error: "Please fill in all fields." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return send(res, 400, { ok: false, error: "Invalid email address." });
  }

  try {
    const form = new URLSearchParams({
      name,
      email,
      message,
      _subject: `Portfolio message from ${name}`,
      _replyto: email,
      _captcha: "false",
    });
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 90_000);
    let delivered = false;
    try {
      const response = await fetch(FORMSUBMIT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "text/html",
          "User-Agent": "PortfolioContactBot/1.0",
        },
        body: form,
        signal: controller.signal,
      });
      delivered = response.ok;
      if (!delivered) console.error("FormSubmit responded with", response.status);
    } finally {
      clearTimeout(timer);
    }

    if (!delivered) throw new Error("Delivery failed");
    return send(res, 200, { ok: true });
  } catch (error) {
    console.error("Contact delivery failed:", error);
    return send(res, 502, { ok: false, error: "Could not send message. Please try again later." });
  }
}
