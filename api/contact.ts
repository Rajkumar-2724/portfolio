import type { IncomingMessage, ServerResponse } from "node:http";
import nodemailer from "nodemailer";

/**
 * Vercel serverless function: POST /api/contact
 * Sends the portfolio contact form through the owner's SMTP account.
 * All secrets come from environment variables (never from the client).
 */

type VercelRequest = IncomingMessage & { body?: unknown };

type Payload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown; // honeypot
};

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

  if (data.website) return send(res, 200, { ok: true }); // silent honeypot

  const name = String(data.name ?? "").trim();
  const email = String(data.email ?? "").trim();
  const message = String(data.message ?? "").trim();

  if (!name || !email || !message || name.length > 120 || email.length > 200 || message.length > 5000) {
    return send(res, 400, { ok: false, error: "Please fill in all fields." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return send(res, 400, { ok: false, error: "Invalid email address." });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    console.error("SMTP configuration is missing");
    return send(res, 500, { ok: false, error: "Mail service is not configured." });
  }

  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: SMTP_SECURE === "true" || SMTP_PORT === "465",
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    await transport.sendMail({
      from: `"Portfolio Contact" <${SMTP_USER}>`,
      to: CONTACT_TO || SMTP_USER,
      replyTo: email,
      subject: `Portfolio message from ${name}`,
      text: `${message}\n\n---\nFrom: ${name}\nEmail: ${email}`,
    });

    return send(res, 200, { ok: true });
  } catch (error) {
    console.error("Mail send failed:", error);
    return send(res, 500, { ok: false, error: "Could not send message. Please try again later." });
  }
}
