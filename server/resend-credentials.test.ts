import { describe, expect, it } from "vitest";

describe("Resend credentials", () => {
  it("authenticates with the configured Resend key and has a valid sender format", async () => {
    const apiKey = process.env.RESEND_API_KEY;
    const sender = process.env.EMAIL_FROM;

    expect(apiKey, "RESEND_API_KEY must be configured").toBeTruthy();
    expect(sender, "EMAIL_FROM must be configured").toMatch(/^(?:[^<>]+<)?[^<>@\s]+@[^<>@\s]+>?$/);

    const response = await fetch("https://api.resend.com/domains", {
      headers: { Authorization: `Bearer ${apiKey}` },
    });

    expect(response.ok, "Resend rejected the configured API key").toBe(true);
  }, 15_000);
});
