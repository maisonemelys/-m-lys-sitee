import { describe, expect, it } from "vitest";
import { formatWaitlistCsv } from "./waitlistCsv";

describe("formatWaitlistCsv", () => {
  it("prepares the owner download with all approved fields and escaped cells", () => {
    const csv = formatWaitlistCsv([
      {
        firstName: "Élise \"Lou\"",
        email: "elise@example.com",
        size: "XL",
        colorPersona: "Mauve Miranda — affirmée",
        createdAt: new Date("2026-08-18T12:00:00.000Z"),
      },
    ]);

    expect(csv).toBe([
      "prenom,email,taille,personnalite_couleur,inscrit_le",
      "\"Élise \"\"Lou\"\"\",\"elise@example.com\",\"XL\",\"Mauve Miranda — affirmée\",\"2026-08-18T12:00:00.000Z\"",
    ].join("\n"));
  });
});
