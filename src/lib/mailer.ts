import nodemailer from "nodemailer";

export type ContactPayload = {
  name: string;
  email: string;
  company?: string;
  service?: string;
  message: string;
};

export function createTransport() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === "true",
    auth: { user, pass },
  });
}

export async function sendContactMail(payload: ContactPayload) {
  const transporter = createTransport();
  const to = process.env.CONTACT_TO || process.env.SMTP_USER;
  const from = process.env.CONTACT_FROM || process.env.SMTP_USER;

  if (!transporter || !to || !from) {
    throw new Error(
      "Email is not configured. Set SMTP_HOST, SMTP_USER, SMTP_PASS, and CONTACT_TO in .env.local.",
    );
  }

  const subject = `New inquiry from ${payload.name}${payload.service ? ` — ${payload.service}` : ""}`;

  await transporter.sendMail({
    from,
    to,
    replyTo: payload.email,
    subject,
    text: [
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Company: ${payload.company || "—"}`,
      `Service: ${payload.service || "—"}`,
      "",
      payload.message,
    ].join("\n"),
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.5;color:#121212">
        <h2 style="color:#5D69AE">New MadLabs inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
        <p><strong>Company:</strong> ${escapeHtml(payload.company || "—")}</p>
        <p><strong>Service:</strong> ${escapeHtml(payload.service || "—")}</p>
        <hr />
        <p>${escapeHtml(payload.message).replace(/\n/g, "<br/>")}</p>
      </div>
    `,
  });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
