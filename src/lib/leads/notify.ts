import nodemailer from "nodemailer";

// Email alert for each new lead. Switched off until these are set in Coolify:
// SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, LEAD_NOTIFY_TO (comma-separated),
// and optionally LEAD_NOTIFY_FROM.
export function emailAlertsEnabled() {
  return Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.LEAD_NOTIFY_TO
  );
}

const escape = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendLeadEmail(subject: string, rows: [string, string][]) {
  if (!emailAlertsEnabled()) return;
  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  const filled = rows.filter(([, value]) => value);
  const text = filled.map(([label, value]) => `${label}: ${value}`).join("\n");
  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${filled
    .map(
      ([label, value]) =>
        `<tr><td style="color:#555;border-bottom:1px solid #eee"><b>${escape(label)}</b></td><td style="border-bottom:1px solid #eee">${escape(value)}</td></tr>`
    )
    .join("")}</table>`;

  await transporter.sendMail({
    from: process.env.LEAD_NOTIFY_FROM || process.env.SMTP_USER,
    to: process.env.LEAD_NOTIFY_TO,
    subject,
    text,
    html,
  });
}
