import { describe, expect, it, vi } from "vitest";
import { buildPreReservationEmail, sendPreReservationEmail } from "./resend";

describe("ÉMÉLYS pre-reservation email", () => {
  const signup = {
    firstName: "Élise <3",
    email: "ELISE@EXAMPLE.COM",
    size: "M",
    colorPersona: "Rose Charlotte — romantique",
  };

  it("creates a personalised and safely escaped message", () => {
    const email = buildPreReservationEmail(signup);

    expect(email.subject).toContain("Élise <3");
    expect(email.text).toContain("Rose Charlotte — romantique");
    expect(email.html).toContain("Élise &lt;3");
    expect(email.html).toContain("Tu seras la première informée du lancement.");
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
});
