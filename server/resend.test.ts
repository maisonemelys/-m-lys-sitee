import { describe, expect, it, vi } from "vitest";
import { buildOwnerPreReservationAlert, buildPreReservationEmail, OWNER_ALERT_EMAIL, sendOwnerPreReservationAlert, sendPreReservationEmail } from "./resend";

describe("ÉMÉLYS pre-reservation email", () => {
  const signup = {
    firstName: "Élise <3",
    email: "ELISE@EXAMPLE.COM",
    size: "M",
    colorPersona: "Rose Charlotte — romantique",
  };

  it("creates a personalised and safely escaped message", () => {
    const email = buildPreReservationEmail(signup);
    const expectedText = "Merci Élise <3 — tu fais maintenant partie de l'histoire ÉMÉLYS.\n\nDepuis plusieurs mois, je construis cette maison en silence, avec patience. Tu seras la première informée du lancement, des nouveautés sur la collection, et des coulisses de sa création.\n\nEn attendant, suis le voyage sur Instagram : @maison.emelys\n\nÀ très bientôt,\nMaison ÉMÉLYS\nLe cliché nous va si bien.";

    expect(email.subject).toBe("Bienvenue dans l'univers ÉMÉLYS");
    expect(email.text).toBe(expectedText);
    expect(email.html).toContain("Élise &lt;3");
    expect(email.html).toContain("Merci Élise &lt;3 — tu fais maintenant partie de l’histoire <strong>ÉMÉLYS</strong>.");
    expect(email.html).toContain("des nouveautés sur la collection, et des coulisses de sa création.");
    expect(email.html).toContain("@maison.emelys");
    expect(email.html).toContain("COMING SOON");
    expect(email.html).toContain("ÉMÉLYS — Le cliché nous va si bien.");
    expect(email.html).toContain("emelys-isolated-wordmark-clean_41c54daa.png");
    expect(email.html).toContain("emelys-em-monogram-clean_234dd9a4.png");
    expect(email.html).toContain("repeating-linear-gradient");
    expect(email.html).toContain("border:1px dotted #D19AA8");
    expect(email.html).toContain("À OUVRIR AVEC PATIENCE");
    expect(email.html).toContain("width=\"72\" height=\"72\"");
  });

  it("submits the expected Resend payload without exposing configuration", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: "email_123" }), { status: 200 }));

    await expect(sendPreReservationEmail(signup, { apiKey: "re_test", from: "ÉMÉLYS <contact@maisonemelys.com>", fetchImpl })).resolves.toEqual({ id: "email_123" });

    expect(fetchImpl).toHaveBeenCalledWith("https://api.resend.com/emails", expect.objectContaining({
      method: "POST",
      headers: expect.objectContaining({ Authorization: "Bearer re_test" }),
    }));
    expect(JSON.parse(fetchImpl.mock.calls[0][1].body)).toMatchObject({
      from: "ÉMÉLYS <contact@maisonemelys.com>",
      to: "elise@example.com",
      tags: [{ name: "type", value: "pre-reservation" }],
    });
  });

  it("builds and sends the private production-planning alert to the maison", async () => {
    const alert = buildOwnerPreReservationAlert(signup, new Date("2026-08-19T12:00:00.000Z"));
    expect(alert.subject).toBe("Nouvelle pré-réservation ÉMÉLYS — Élise <3");
    expect(alert.html).toContain("Rose Charlotte — romantique");
    expect(alert.html).toContain("<strong>Taille :</strong> M");

    const fetchImpl = vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: "owner_123" }), { status: 200 }));
    await expect(sendOwnerPreReservationAlert(signup, { apiKey: "re_test", from: "ÉMÉLYS <contact@maisonemelys.com>", fetchImpl })).resolves.toEqual({ id: "owner_123" });
    expect(JSON.parse(fetchImpl.mock.calls[0][1].body)).toMatchObject({
      to: OWNER_ALERT_EMAIL,
      tags: [{ name: "type", value: "owner-pre-reservation-alert" }],
    });
  });
});
