import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// nodemailer needs the Node.js runtime (not Edge).
export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    let body: Record<string, string>;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }

    if (!EMAIL_RE.test(email) || name.length > 200 || message.length > 5000) {
      return NextResponse.json({ error: "Please check your name, email and message." }, { status: 400 });
    }

    const user = process.env.GMAIL_USER?.trim();
    // Google shows app passwords as "abcd efgh ijkl mnop"; the spaces must be removed.
    const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");

    if (!user || !pass) {
      console.error("[contact] GMAIL_USER or GMAIL_APP_PASSWORD is not set");
      return NextResponse.json(
        { error: "Email service not configured. Please reach out directly at guptasankalp2004@gmail.com" },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${user}>`,
      to: user,
      replyTo: email,
      subject: `New portfolio message from ${name.replace(/[\r\n]+/g, " ")}`,
      html: `
        <div style="font-family:sans-serif;max-width:560px;margin:0 auto;background:#111;color:#fff;border-radius:12px;overflow:hidden;">
          <div style="background:#3B82F6;padding:20px 28px;">
            <h2 style="margin:0;font-size:18px;font-weight:600;">New Portfolio Message</h2>
          </div>
          <div style="padding:28px;">
            <p style="margin:0 0 6px;color:#A1A1AA;font-size:12px;text-transform:uppercase;letter-spacing:.08em;">From</p>
            <p style="margin:0 0 20px;font-size:15px;font-weight:500;">${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
            <p style="margin:0 0 6px;color:#A1A1AA;font-size:12px;text-transform:uppercase;letter-spacing:.08em;">Message</p>
            <p style="margin:0;font-size:15px;line-height:1.7;white-space:pre-wrap;">${escapeHtml(message)}</p>
          </div>
          <div style="padding:16px 28px;border-top:1px solid #222;color:#555;font-size:12px;">
            Sent via sankalpgupta0.vercel.app portfolio contact form
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    // Log the real cause (e.g. Gmail "Invalid login") for Vercel logs, but don't leak it to visitors.
    console.error("[contact] failed to send email:", err);
    return NextResponse.json(
      { error: "Couldn't send your message right now. Please email guptasankalp2004@gmail.com directly." },
      { status: 500 }
    );
  }
}
