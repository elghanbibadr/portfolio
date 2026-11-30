
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const { name, email, message, captchaToken } = await req.json();

    // 1. Validate required fields
    if (!name || !email || !message || !captchaToken) {
      return NextResponse.json(
        { message: "All fields are required." },
        { status: 400 }
      );
    }

    // 2. Verify Turnstile token with Cloudflare
    const verification = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          secret: process.env.TURNSTILE_SECRET_KEY,
          response: captchaToken,
        }),
      }
    );

    const verificationResult = await verification.json();

    if (!verificationResult.success) {
      return NextResponse.json(
        { message: "Security verification failed. Please try again." },
        { status: 403 }
      );
    }

    // 3. Verify the hostname
    const allowedHosts =
      process.env.NODE_ENV === "development"
        ? ["localhost"]
        : ["badrghanbi.com", "www.badrghanbi.com"];

    if (!allowedHosts.includes(verificationResult.hostname)) {
      return NextResponse.json(
        { message: "Invalid verification hostname." },
        { status: 403 }
      );
    }

    // 4. Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      typeof email !== "string" ||
      !emailPattern.test(email) ||
      typeof name !== "string" ||
      typeof message !== "string"
    ) {
      return NextResponse.json(
        { message: "Please provide valid form information." },
        { status: 400 }
      );
    }

    // 5. Send email
    const { error } = await resend.emails.send({
      from: "Contact <hello@badrghanbi.com>",
      to: process.env.YOUR_EMAIL!,
      replyTo: email,
      subject: `New message from ${name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 520px; margin: 0 auto; padding: 32px;">
          <h2>New portfolio message</h2>
          <p><strong>From:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Message:</strong></p>
          <p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);

      return NextResponse.json(
        { message: "Failed to send email." },
        { status: 500 }
      );
    }

    return NextResponse.json({ message: "success" });
  } catch (err) {
    console.error("Send email error:", err);

    return NextResponse.json(
      { message: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}
