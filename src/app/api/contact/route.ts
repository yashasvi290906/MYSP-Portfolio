
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const TARGET_EMAIL = 'yashasvisp29@gmail.com';

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

// Escape user input before inserting it into HTML.
function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };

    return entities[char];
  });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ContactPayload;

    const name = body.name?.trim() || '';
    const email = body.email?.trim() || '';
    const subject = body.subject?.trim() || '';
    const message = body.message?.trim() || '';

    // Validate required fields.
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { ok: false, error: 'All fields are required.' },
        { status: 400 }
      );
    }

    // Basic email format validation.
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    // Prevent excessively large submissions.
    if (
      name.length > 100 ||
      email.length > 254 ||
      subject.length > 200 ||
      message.length > 5000
    ) {
      return NextResponse.json(
        { ok: false, error: 'One or more fields exceed the allowed length.' },
        { status: 400 }
      );
    }

    // Gmail SMTP (App Password).
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Contact form is temporarily unavailable. Please try again later.',
        },
        { status: 503 }
      );
    }

    // Escape all user-controlled values for HTML email.
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message);

    const configs = [
      { host: 'smtp.gmail.com', port: 465, secure: true },
      { host: 'smtp.gmail.com', port: 587, secure: false },
    ];

    let sent = false;

    for (const cfg of configs) {
      try {
        const transporter = nodemailer.createTransport({
          host: cfg.host,
          port: cfg.port,
          secure: cfg.secure,
          requireTLS: !cfg.secure,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
          // Keep default TLS certificate verification enabled.
        });

        await transporter.sendMail({
          from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
          to: TARGET_EMAIL,
          replyTo: email,
          subject: `[Portfolio] ${subject}`,
          html: `
            <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
              <h2 style="color:#C9A84C;">New Portfolio Contact</h2>
              <p><strong>From:</strong> ${safeName} &lt;${safeEmail}&gt;</p>
              <p><strong>Subject:</strong> ${safeSubject}</p>
              <hr />
              <p style="white-space:pre-wrap;">${safeMessage}</p>
            </div>
          `,
          text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
        });

        sent = true;
        break;
      } catch {
        // Try the next SMTP configuration without exposing errors.
      }
    }

    if (!sent) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Unable to deliver your message. Please try again later.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, provider: 'smtp' });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: 'An unexpected error occurred. Please try again later.',
      },
      { status: 500 }
    );
  }
}
