export type PreReservationEmailInput = {
  firstName: string;
  email: string;
  size: string;
  colorPersona: string;
};

type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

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
  const colorPersona = escapeHtml(input.colorPersona);
  const size = escapeHtml(input.size);

  return {
    subject: `${input.firstName.trim()}, bienvenue dans l’histoire ÉMÉLYS`,
    text: `Bonjour ${input.firstName.trim()},\n\nMerci — tu fais maintenant partie de l'histoire ÉMÉLYS. Tu seras la première informée du lancement.\n\nTon univers ÉMÉLYS : ${input.colorPersona}\nTa taille habituelle : ${input.size}\n\nUne maison se construit, loin du bruit, avec patience. Lancement 2027.\n\nAvec douceur,\nÉMÉLYS`,
    html: `<!doctype html><html lang="fr"><body style="margin:0;background:#FAF7EA;color:#6A4C59;font-family:Georgia,'Times New Roman',serif;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#FAF7EA;"><tr><td style="padding:36px 16px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;margin:0 auto;background:#FCE3E7;border:1px solid #E8DDF0;"><tr><td style="padding:42px 36px;text-align:center;"><p style="margin:0 0 12px;font-size:11px;letter-spacing:2px;color:#7A263A;">MAISON ÉMÉLYS</p><h1 style="margin:0;color:#7A263A;font-size:34px;font-weight:400;line-height:1.15;">Une première confidence</h1><div style="width:44px;height:1px;background:#7A263A;margin:24px auto;"></div><p style="margin:0 0 18px;font-size:19px;line-height:1.55;">Bonjour ${firstName},</p><p style="margin:0 0 24px;font-size:17px;line-height:1.65;">Merci — tu fais maintenant partie de l’histoire <strong>ÉMÉLYS</strong>.<br>Tu seras la première informée du lancement.</p><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-top:1px solid #D9B8C0;border-bottom:1px solid #D9B8C0;text-align:left;"><tr><td style="padding:16px 0;"><p style="margin:0 0 6px;font-size:10px;letter-spacing:1.4px;color:#7A263A;">TON UNIVERS ÉMÉLYS</p><p style="margin:0;font-size:16px;line-height:1.4;">${colorPersona}</p></td></tr><tr><td style="padding:0 0 16px;"><p style="margin:0 0 6px;font-size:10px;letter-spacing:1.4px;color:#7A263A;">TA TAILLE HABITUELLE</p><p style="margin:0;font-size:16px;line-height:1.4;">${size}</p></td></tr></table><p style="margin:28px 0 0;font-size:15px;line-height:1.6;font-style:italic;">Une maison se construit, loin du bruit, avec patience. Lancement 2027.</p><p style="margin:28px 0 0;font-size:16px;line-height:1.5;">Avec douceur,<br><strong>ÉMÉLYS</strong></p></td></tr></table></td></tr></table></body></html>`,
  };
}

export async function sendPreReservationEmail(
  input: PreReservationEmailInput,
  config: { apiKey?: string; from?: string; fetchImpl?: FetchLike } = {},
) {
  const apiKey = config.apiKey ?? process.env.RESEND_API_KEY;
  const from = config.from ?? process.env.EMAIL_FROM;
  const fetchImpl = config.fetchImpl ?? fetch;

  if (!apiKey || !from) {
    throw new Error("Resend email configuration is incomplete");
  }

  const content = buildPreReservationEmail(input);
  const response = await fetchImpl("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: input.email.trim().toLowerCase(),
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
