export type PreReservationEmailInput = {
  firstName: string;
  email: string;
  size: string;
  colorPersona: string;
};

type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;
type EmailConfig = { apiKey?: string; from?: string; fetchImpl?: FetchLike };

export const OWNER_ALERT_EMAIL = "contact@maisonemelys.com";

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;",
  })[character] ?? character);
}

export function buildPreReservationEmail(input: PreReservationEmailInput) {
  const firstName = escapeHtml(input.firstName.trim());

  return {
    subject: "Bienvenue dans l'univers ÉMÉLYS",
    text: `Merci ${input.firstName.trim()} — tu fais maintenant partie de l'histoire ÉMÉLYS.\n\nDepuis plusieurs mois, je construis cette maison en silence, avec patience. Tu seras la première informée du lancement, des nouveautés sur la collection, et des coulisses de sa création.\n\nEn attendant, suis le voyage sur Instagram : @maison.emelys\n\nÀ très bientôt,\nMaison ÉMÉLYS\nLe cliché nous va si bien.`,
    html: `<!doctype html><html lang="fr"><body style="margin:0;background:#FAF7EA;color:#6A4C59;font-family:Georgia,'Times New Roman',serif;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#FAF7EA;"><tr><td style="padding:34px 14px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#F3CDD4;border:1px solid #7A263A;"><tr><td style="padding:10px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#FDF8ED;border:1px solid #D79BAA;"><tr><td style="padding:0 24px 0;text-align:center;"><table role="presentation" cellspacing="0" cellpadding="0" style="margin:0 auto;"><tr><td style="background:#7A263A;padding:10px 20px 11px;color:#FAF7EA;font-family:Arial,sans-serif;font-size:10px;font-weight:bold;letter-spacing:2.4px;">COMING SOON</td></tr></table></td></tr><tr><td style="padding:19px 31px 0;text-align:center;"><p style="margin:0;color:#7A263A;font-family:Arial,sans-serif;font-size:10px;letter-spacing:2.5px;">MAISON ÉMÉLYS — CORRESPONDANCE PRIVÉE</p></td></tr><tr><td style="padding:18px 31px 0;text-align:center;"><table role="presentation" cellspacing="0" cellpadding="0" style="margin:0 auto;border:2px solid #7A263A;border-radius:50%;background:#7A263A;"><tr><td width="64" height="64" align="center" valign="middle" style="width:64px;height:64px;color:#FCE3E7;font-size:29px;font-style:italic;line-height:64px;font-family:Georgia,'Times New Roman',serif;">ÉM</td></tr></table></td></tr><tr><td style="padding:21px 31px 10px;text-align:center;"><div style="height:1px;max-width:328px;margin:0 auto;background:#A96579;"></div></td></tr><tr><td style="padding:19px 34px 0;text-align:center;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#F8E6E9;border:1px solid #D19AA8;"><tr><td style="padding:34px 26px 36px;text-align:center;"><p style="margin:0;font-size:17px;line-height:1.65;">Merci ${firstName} — tu fais maintenant partie de l’histoire <strong>ÉMÉLYS</strong>.</p><p style="margin:22px 0 0;font-size:16px;line-height:1.7;">Depuis plusieurs mois, je construis cette maison en silence, avec patience. Tu seras la première informée du lancement, des nouveautés sur la collection, et des coulisses de sa création.</p><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:28px;border-top:1px solid #D19AA8;border-bottom:1px solid #D19AA8;"><tr><td style="padding:21px 8px;"><p style="margin:0;font-size:15px;line-height:1.65;">En attendant, suis le voyage sur Instagram : <a href="https://www.instagram.com/maison.emelys" style="color:#7A263A;font-weight:bold;text-decoration:underline;">@maison.emelys</a></p></td></tr></table><p style="margin:29px 0 0;font-size:16px;line-height:1.6;">À très bientôt,<br><strong>Maison ÉMÉLYS</strong><br><span style="font-style:italic;">Le cliché nous va si bien.</span></p></td></tr></table></td></tr><tr><td style="padding:18px 31px 25px;text-align:center;"><div style="height:1px;max-width:328px;margin:0 auto 16px;background:#A96579;"></div><p style="margin:0;color:#7A263A;font-family:Arial,sans-serif;font-size:9px;letter-spacing:2.2px;">À OUVRIR AVEC PATIENCE</p></td></tr></table></td></tr></table></td></tr></table></body></html>`,
  };
}

export function buildOwnerPreReservationAlert(input: PreReservationEmailInput, createdAt = new Date()) {
  const firstName = escapeHtml(input.firstName.trim());
  const email = escapeHtml(input.email.trim().toLowerCase());
  const size = escapeHtml(input.size);
  const colorPersona = escapeHtml(input.colorPersona);
  const timestamp = createdAt.toISOString();

  return {
    subject: `Nouvelle pré-réservation ÉMÉLYS — ${input.size} · ${input.colorPersona}`,
    text: `Nouvelle pré-réservation gratuite ÉMÉLYS\n\nPrénom : ${input.firstName.trim()}\nE-mail : ${input.email.trim().toLowerCase()}\nTaille habituelle : ${input.size}\nCouleur / personnalité : ${input.colorPersona}\nInscrite le : ${timestamp}\n\nCette alerte est réservée à la planification interne de la première collection.`,
    html: `<!doctype html><html lang="fr"><body style="margin:0;background:#FAF7EA;color:#6A4C59;font-family:Georgia,'Times New Roman',serif;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#FAF7EA;"><tr><td style="padding:28px 14px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#FDF8ED;border:1px solid #7A263A;"><tr><td style="padding:8px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#F8E6E9;border:1px solid #D19AA8;"><tr><td style="padding:30px 30px 26px;text-align:center;"><p style="margin:0;color:#7A263A;font-family:Arial,sans-serif;font-size:10px;letter-spacing:2.3px;">ÉMÉLYS — SUIVI INTERNE</p><h1 style="margin:15px 0 0;color:#7A263A;font-size:30px;font-weight:400;line-height:1.15;">Nouvelle pré-réservation</h1><div style="height:1px;max-width:300px;margin:22px auto 0;background:#A96579;"></div><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:22px;text-align:left;border-top:1px solid #D19AA8;border-bottom:1px solid #D19AA8;"><tr><td style="padding:14px 0;border-bottom:1px solid #D19AA8;"><p style="margin:0 0 4px;color:#7A263A;font-family:Arial,sans-serif;font-size:9px;letter-spacing:1.6px;">PRÉNOM</p><p style="margin:0;font-size:16px;">${firstName}</p></td></tr><tr><td style="padding:14px 0;border-bottom:1px solid #D19AA8;"><p style="margin:0 0 4px;color:#7A263A;font-family:Arial,sans-serif;font-size:9px;letter-spacing:1.6px;">E-MAIL</p><p style="margin:0;font-size:16px;"><a href="mailto:${email}" style="color:#6A4C59;text-decoration:underline;">${email}</a></p></td></tr><tr><td style="padding:14px 0;border-bottom:1px solid #D19AA8;"><p style="margin:0 0 4px;color:#7A263A;font-family:Arial,sans-serif;font-size:9px;letter-spacing:1.6px;">TAILLE HABITUELLE</p><p style="margin:0;font-size:16px;">${size}</p></td></tr><tr><td style="padding:14px 0;border-bottom:1px solid #D19AA8;"><p style="margin:0 0 4px;color:#7A263A;font-family:Arial,sans-serif;font-size:9px;letter-spacing:1.6px;">COULEUR / PERSONNALITÉ</p><p style="margin:0;font-size:16px;">${colorPersona}</p></td></tr><tr><td style="padding:14px 0;"><p style="margin:0 0 4px;color:#7A263A;font-family:Arial,sans-serif;font-size:9px;letter-spacing:1.6px;">INSCRITE LE</p><p style="margin:0;font-size:16px;">${timestamp}</p></td></tr></table><p style="margin:22px 0 0;font-size:13px;line-height:1.55;">Pré-réservation gratuite — donnée réservée à la planification interne de la première collection.</p></td></tr></table></td></tr></table></td></tr></table></body></html>`,
  };
}

async function sendEmail(to: string, content: { subject: string; text: string; html: string }, config: EmailConfig) {
  const apiKey = config.apiKey ?? process.env.RESEND_API_KEY;
  const from = config.from ?? process.env.EMAIL_FROM;
  const fetchImpl = config.fetchImpl ?? fetch;

  if (!apiKey || !from) {
    throw new Error("Resend email configuration is incomplete");
  }

  const response = await fetchImpl("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      subject: content.subject,
      html: content.html,
      text: content.text,
      tags: [{ name: "type", value: "pre-reservation" }],
    }),
  });

  if (!response.ok) {
    throw new Error(`Resend email delivery failed with status ${response.status}`);
  }

  return response.json() as Promise<{ id: string }>;
}

export async function sendPreReservationEmail(
  input: PreReservationEmailInput,
  config: EmailConfig = {},
) {
  return sendEmail(input.email.trim().toLowerCase(), buildPreReservationEmail(input), config);
}

export async function sendOwnerPreReservationAlert(
  input: PreReservationEmailInput,
  config: EmailConfig & { to?: string; createdAt?: Date } = {},
) {
  return sendEmail(config.to ?? OWNER_ALERT_EMAIL, buildOwnerPreReservationAlert(input, config.createdAt), config);
}
