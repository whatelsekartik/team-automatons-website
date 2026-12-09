import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DEFAULT_RECIPIENT = "automatons.robotics@gmail.com";

/** Escapes text for safe inclusion in HTML email bodies. */
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    switch (char) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      default:
        return "&#39;";
    }
  });
}

/** Trims, caps length and strips control characters (keeps newlines/tabs). */
function sanitize(value, maxLength) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

function respond(body, status) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return respond({ ok: false, error: "The request could not be read. Please try again." }, 400);
  }

  const name = sanitize(payload?.name, 100);
  const email = sanitize(payload?.email, 254);
  const message = sanitize(payload?.message, 3000);

  if (name.length < 2) {
    return respond({ ok: false, error: "Please enter your name (at least 2 characters)." }, 400);
  }
  if (!EMAIL_PATTERN.test(email)) {
    return respond({ ok: false, error: "Please enter a valid email address." }, 400);
  }
  if (message.length < 10) {
    return respond({ ok: false, error: "Your message needs at least 10 characters." }, 400);
  }

  const recipient = process.env.CONTACT_EMAIL_TO || DEFAULT_RECIPIENT;
  const senderAccount = process.env.CONTACT_EMAIL_USER || DEFAULT_RECIPIENT;
  const password = process.env.EMAIL_PASSWORD;

  if (!password) {
    // Never report success when nothing was sent.
    return respond(
      {
        ok: false,
        error: "The contact form is not configured on this server yet. Please email us directly instead.",
      },
      503,
    );
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: senderAccount, pass: password },
  });

  const safeName = name.replace(/[\r\n]+/g, " ");
  const htmlMessage = escapeHtml(message).replace(/\n/g, "<br>");

  try {
    await transporter.sendMail({
      from: `"Team Automatons Website" <${senderAccount}>`,
      replyTo: email,
      to: recipient,
      subject: `New contact form submission from ${safeName}`.slice(0, 200),
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <h3>New contact form submission</h3>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Message:</strong></p>
        <p>${htmlMessage}</p>
      `,
    });
  } catch (error) {
    console.error("Contact form email failed:", error?.code || "unknown error");
    return respond(
      {
        ok: false,
        error: "We could not send your message right now. Please try again later or email us directly.",
      },
      502,
    );
  }

  return respond({ ok: true }, 200);
}
