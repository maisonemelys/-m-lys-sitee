export type PreReservationEmailInput = { firstName: string; email: string; size: string; colorPersona: string };
type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;
type EmailConfig = { apiKey?: string; from?: string; fetchImpl?: FetchLike };

export const OWNER_ALERT_EMAIL = "contact@maisonemelys.com";
const publicSiteUrl = process.env.PUBLIC_SITE_URL?.replace(/\/$/, "");
const WORDMARK_URL = publicSiteUrl
  ? `${publicSiteUrl}/brand/emelys-isolated-wordmark-clean.png`
  : "https://emelyslaunch-d6dczbuv.manus.space/manus-storage/emelys-isolated-wordmark-clean_41c54daa.png";
const MONOGRAM_URL = publicSiteUrl
  ? `${publicSiteUrl}/brand/emelys-em-monogram-clean.png`
  : "https://emelyslaunch-d6dczbuv.manus.space/manus-storage/emelys-em-monogram-clean_234dd9a4.png";

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character] ?? character);
}

export function buildPreReservationEmail(input: PreReservationEmailInput) {
  const firstName = escapeHtml(input.firstName.trim());
  return {
    subject: "Bienvenue dans l'univers ÉMÉLYS",
    text: `Merci ${input.firstName.trim()} — tu fais maintenant partie de l'histoire ÉMÉLYS.\n\nDepuis plusieurs mois, je construis cette maison en silence, avec patience. Tu seras la première informée du lancement, des nouveautés sur la collection, et des coulisses de sa création.\n\nEn attendant, suis le voyage sur Instagram : @maison.emelys\n\nÀ très bientôt,\nMaison ÉMÉLYS\nLe cliché nous va si bien.`,
    html: `<!doctype html><html lang="fr"><body style="margin:0;background:#FCE3E7;color:#6A4C59;font-family:Georgia,'Times New Roman',serif;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#FCE3E7;"><tr><td style="padding:28px 12px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#F3CDD4;background-image:repeating-linear-gradient(90deg,#F3CDD4 0,#F3CDD4 24px,#FFF9F0 24px,#FFF9F0 48px);border:1px solid #D79BAA;"><tr><td style="padding:14px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#FFF9F0;border:1px solid #D8A5AF;border-top:5px double #D19AA8;"><tr><td style="padding:0 24px;text-align:center;"><table role="presentation" cellspacing="0" cellpadding="0" style="margin:0 auto;"><tr><td style="background:#7A263A;padding:11px 22px 12px;color:#FAF7EA;font-family:Arial,sans-serif;font-size:10px;font-weight:bold;letter-spacing:2.3px;">COMING SOON</td></tr></table></td></tr><tr><td style="padding:25px 30px 0;text-align:center;"><img src="${WORDMARK_URL}" alt="ÉMÉLYS — Le cliché nous va si bien." width="310" style="display:block;width:100%;max-width:310px;height:auto;margin:0 auto;border:0;outline:none;"></td></tr><tr><td style="padding:20px 30px 0;text-align:center;"><img src="${MONOGRAM_URL}" alt="ÉM" width="72" height="72" style="display:block;width:72px;height:72px;object-fit:contain;margin:0 auto;border:0;outline:none;"></td></tr><tr><td style="padding:20px 34px 0;text-align:center;"><div style="height:1px;max-width:330px;margin:0 auto;border-top:1px dotted #D19AA8;"></div></td></tr><tr><td style="padding:16px 34px 0;text-align:center;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#F8E6E9;border:1px dotted #D19AA8;"><tr><td style="padding:34px 26px 36px;text-align:center;"><p style="margin:0;font-size:17px;line-height:1.65;">Merci ${firstName} — tu fais maintenant partie de l’histoire <strong>ÉMÉLYS</strong>.</p><p style="margin:22px 0 0;font-size:16px;line-height:1.7;">Depuis plusieurs mois, je construis cette maison en silence, avec patience. Tu seras la première informée du lancement, des nouveautés sur la collection, et des coulisses de sa création.</p><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:28px;border-top:1px dotted #D19AA8;border-bottom:1px dotted #D19AA8;"><tr><td style="padding:21px 8px;"><p style="margin:0;font-size:15px;line-height:1.65;">En attendant, suis le voyage sur Instagram : <a href="https://www.instagram.com/maison.emelys" style="color:#7A263A;font-weight:bold;text-decoration:underline;">@maison.emelys</a></p></td></tr></table><p style="margin:29px 0 0;font-size:16px;line-height:1.6;">À très bientôt,<br><strong>Maison ÉMÉLYS</strong><br><span style="font-style:italic;">Le cliché nous va si bien.</span></p></td></tr></table></td></tr><tr><td style="padding:18px 31px 26px;text-align:center;"><div style="height:1px;max-width:330px;margin:0 auto 16px;border-top:1px dotted #D19AA8;"></div><p style="margin:0;color:#7A263A;font-family:Arial,sans-serif;font-size:9px;letter-spacing:2.2px;">À OUVRIR AVEC PATIENCE</p></td></tr></table></td></tr></table></td></tr></table></body></html>`,
  };
}

export async function sendPreReservationEmail(input: PreReservationEmailInput, config: EmailConfig = {}) {
  const apiKey = config.apiKey ?? process.env.RESEND_API_KEY;
  const from = config.from ?? process.env.EMAIL_FROM;
  const fetchImpl = config.fetchImpl ?? fetch;
  if (!apiKey || !from) throw new Error("Resend email configuration is incomplete");
  const content = buildPreReservationEmail(input);
  const response = await fetchImpl("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" }, body: JSON.stringify({ from, to: input.email.trim().toLowerCase(), subject: content.subject, html: content.html, text: content.text, tags: [{ name: "type", value: "pre-reservation" }] }) });
  if (!response.ok) throw new Error(`Resend email delivery failed with status ${response.status}`);
  return response.json() as Promise<{ id: string }>;
}

export function buildOwnerPreReservationAlert(input: PreReservationEmailInput, receivedAt = new Date()) {
  const firstName = escapeHtml(input.firstName.trim());
  const email = escapeHtml(input.email.trim().toLowerCase());
  const size = escapeHtml(input.size);
  const colorPersona = escapeHtml(input.colorPersona);
  const date = receivedAt.toLocaleString("fr-FR", { dateStyle: "long", timeStyle: "short" });
  return { subject: `Nouvelle pré-réservation ÉMÉLYS — ${input.firstName.trim()}`, text: `Nouvelle pré-réservation ÉMÉLYS\n\nPrénom : ${input.firstName.trim()}\nE-mail : ${input.email.trim().toLowerCase()}\nPersonnalité / couleur : ${input.colorPersona}\nTaille : ${input.size}\nInscription : ${date}\n\nCette alerte est privée et réservée à la maison.`, html: `<!doctype html><html lang="fr"><body style="margin:0;background:#FAF7EA;color:#6A4C59;font-family:Georgia,'Times New Roman',serif;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#FAF7EA;"><tr><td style="padding:28px 14px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#FFF9F0;border:1px solid #7A263A;"><tr><td style="padding:28px 30px;"><p style="margin:0;color:#7A263A;font-family:Arial,sans-serif;font-size:10px;letter-spacing:2px;">ÉMÉLYS — ALERTE PRIVÉE</p><h1 style="margin:14px 0 0;color:#7A263A;font-size:30px;font-weight:400;line-height:1.1;">Une nouvelle personne rejoint la liste.</h1><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:24px;border-top:1px solid #D19AA8;border-bottom:1px solid #D19AA8;"><tr><td style="padding:17px 0;"><p style="margin:0 0 10px;font-size:15px;line-height:1.55;"><strong>Prénom :</strong> ${firstName}</p><p style="margin:0 0 10px;font-size:15px;line-height:1.55;"><strong>E-mail :</strong> ${email}</p><p style="margin:0 0 10px;font-size:15px;line-height:1.55;"><strong>Personnalité / couleur :</strong> ${colorPersona}</p><p style="margin:0 0 10px;font-size:15px;line-height:1.55;"><strong>Taille :</strong> ${size}</p><p style="margin:0;font-size:15px;line-height:1.55;"><strong>Inscription :</strong> ${date}</p></td></tr></table><p style="margin:22px 0 0;color:#7A263A;font-size:12px;font-style:italic;">Cette alerte est privée et réservée à la maison.</p></td></tr></table></td></tr></table></body></html>` };
}

export async function sendOwnerPreReservationAlert(input: PreReservationEmailInput, config: EmailConfig = {}) {
  const apiKey = config.apiKey ?? process.env.RESEND_API_KEY;
  const from = config.from ?? process.env.EMAIL_FROM;
  const fetchImpl = config.fetchImpl ?? fetch;
  if (!apiKey || !from) throw new Error("Resend email configuration is incomplete");
  const content = buildOwnerPreReservationAlert(input);
  const response = await fetchImpl("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" }, body: JSON.stringify({ from, to: OWNER_ALERT_EMAIL, subject: content.subject, html: content.html, text: content.text, tags: [{ name: "type", value: "owner-pre-reservation-alert" }] }) });
  if (!response.ok) throw new Error(`Resend owner alert delivery failed with status ${response.status}`);
  return response.json() as Promise<{ id: string }>;
}
