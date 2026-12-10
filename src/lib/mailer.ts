import nodemailer, { type Transporter } from "nodemailer";
import type { ContactInput } from "@/lib/contact-schema";
import { site, siteCopy } from "@/content/site";
import type { Locale } from "@/i18n/config";

let cached: Transporter | null = null;

export function mailerConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASSWORD,
  );
}

function getTransport(): Transporter {
  if (cached) return cached;

  const port = Number(process.env.SMTP_PORT ?? 465);
  cached = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
    auth: {
      user: process.env.SMTP_USER as string,
      pass: process.env.SMTP_PASSWORD as string,
    },
  });
  return cached;
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const row = (label: string, value: string) => `
  <tr>
    <td style="padding:10px 0;border-bottom:1px solid #ecebe6;font:600 11px/1.4 Helvetica,Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#7a7d76;width:150px;vertical-align:top">${escapeHtml(label)}</td>
    <td style="padding:10px 0;border-bottom:1px solid #ecebe6;font:400 14px/1.6 Helvetica,Arial,sans-serif;color:#16181a">${escapeHtml(value)}</td>
  </tr>`;

export function buildNotificationEmail(data: ContactInput) {
  const html = `<!doctype html>
<html lang="fr"><body style="margin:0;background:#f5f4f0;padding:24px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e4e3dd">
    <tr><td style="padding:24px 28px;background:#07080a">
      <span style="font:600 13px/1 Helvetica,Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#f4f2ec">Dev Hipsters</span>
      <span style="display:inline-block;margin-left:10px;font:600 10px/1 Helvetica,Arial,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#c9fa45">Nouvelle demande</span>
    </td></tr>
    <tr><td style="padding:28px">
      <h1 style="margin:0 0 6px;font:600 20px/1.3 Helvetica,Arial,sans-serif;color:#16181a">Nouvelle demande depuis le site</h1>
      <p style="margin:0 0 22px;font:400 13px/1.6 Helvetica,Arial,sans-serif;color:#7a7d76">Reçue le ${new Date().toLocaleString("fr-FR", { timeZone: "Africa/Tunis" })} (heure de Tunis).</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        ${row("Nom", data.name)}
        ${row("Société", data.company || "—")}
        ${row("Email", data.email)}
        ${row("Téléphone", data.phone)}
        ${row("Service", data.service)}
        ${row("Budget", data.budget || "Non précisé")}
      </table>
      <h2 style="margin:26px 0 8px;font:600 11px/1 Helvetica,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#7a7d76">Projet</h2>
      <div style="padding:16px;background:#f7f7f3;border-left:2px solid #c9fa45;font:400 14px/1.7 Helvetica,Arial,sans-serif;color:#16181a;white-space:pre-wrap">${escapeHtml(data.message)}</div>
      <p style="margin:24px 0 0;font:400 12px/1.6 Helvetica,Arial,sans-serif;color:#9a9d96">Répondez directement à cet email pour contacter ${escapeHtml(data.name)}.</p>
    </td></tr>
  </table>
</body></html>`;

  const text = [
    "Nouvelle demande depuis devhipsters.tn",
    "",
    `Nom: ${data.name}`,
    `Société: ${data.company || "—"}`,
    `Email: ${data.email}`,
    `Téléphone: ${data.phone}`,
    `Service: ${data.service}`,
    `Budget: ${data.budget || "Non précisé"}`,
    "",
    "Projet:",
    data.message,
  ].join("\n");

  return { html, text };
}

export function buildConfirmationEmail(data: ContactInput, locale: Locale = "fr") {
  const copy = siteCopy[locale];
  const html = `<!doctype html>
<html lang="fr"><body style="margin:0;background:#f5f4f0;padding:24px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#07080a">
    <tr><td style="padding:32px 28px">
      <span style="font:600 13px/1 Helvetica,Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#f4f2ec">Dev Hipsters</span>
      <h1 style="margin:26px 0 0;font:600 24px/1.25 Helvetica,Arial,sans-serif;color:#f4f2ec">Bonjour ${escapeHtml(data.name)},</h1>
      <p style="margin:16px 0 0;font:400 14px/1.7 Helvetica,Arial,sans-serif;color:#b9bab4">
        Nous avons bien reçu votre demande concernant <strong style="color:#c9fa45">${escapeHtml(data.service)}</strong>.
        Elle nous est parvenue et sera lue personnellement.
      </p>
      <p style="margin:14px 0 0;font:400 14px/1.7 Helvetica,Arial,sans-serif;color:#b9bab4">
        Nous revenons vers vous sous 1 à 2 jours ouvrés avec une première lecture de votre besoin.
        Si votre demande est urgente, vous pouvez nous joindre directement au ${escapeHtml(site.phone)}.
      </p>
      <div style="margin:26px 0 0;padding-top:22px;border-top:1px solid #23262a">
        <p style="margin:0;font:400 12px/1.7 Helvetica,Arial,sans-serif;color:#7a7d76">
          Dev Hipsters — ${escapeHtml(copy.address)}<br/>
          <a href="mailto:${site.email}" style="color:#c9fa45;text-decoration:none">${site.email}</a> ·
          <a href="tel:${site.phoneHref}" style="color:#c9fa45;text-decoration:none">${site.phone}</a>
        </p>
      </div>
    </td></tr>
  </table>
</body></html>`;

  const text = `Bonjour ${data.name},

Nous avons bien reçu votre demande concernant : ${data.service}.

Nous revenons vers vous sous 1 à 2 jours ouvrés avec une première lecture de votre besoin.
Pour toute urgence : ${site.phone}.

Dev Hipsters
${copy.address}
${site.email}`;

  return { html, text };
}

export async function sendContactEmails(data: ContactInput, locale: Locale = "fr") {
  const transport = getTransport();
  const from = process.env.CONTACT_FROM_EMAIL ?? process.env.SMTP_USER!;
  const to = process.env.CONTACT_TO_EMAIL ?? site.email;

  const notification = buildNotificationEmail(data);
  const confirmation = buildConfirmationEmail(data, locale);

  await transport.sendMail({
    from: `"Site Dev Hipsters" <${from}>`,
    to,
    replyTo: `"${data.name}" <${data.email}>`,
    subject: `Nouvelle demande — ${data.service} — ${data.name}`,
    text: notification.text,
    html: notification.html,
  });

  // Confirmation is best-effort: a bounced auto-reply must not fail the request.
  try {
    await transport.sendMail({
      from: `"Dev Hipsters" <${from}>`,
      to: data.email,
      subject: "Nous avons bien reçu votre demande — Dev Hipsters",
      text: confirmation.text,
      html: confirmation.html,
    });
  } catch (err) {
    console.error("[contact] confirmation email failed", err);
  }
}
