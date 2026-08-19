import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import { createWaitlistCsv } from "./waitlist";

describe("createWaitlistCsv", () => {
  it("creates a CSV with a clear header and ISO dates", () => {
    const csv = createWaitlistCsv([
      { firstName: "Élise", email: "bonjour@emelys.fr", size: "M", colorPersona: "Rose Charlotte — romantique", createdAt: new Date("2026-08-18T12:00:00.000Z") },
    ]);

    expect(csv).toContain("prenom,email,taille,personnalite_couleur,inscrit_le");
    expect(csv).toContain("\"Élise\"");
    expect(csv).toContain("\"bonjour@emelys.fr\"");
    expect(csv).toContain("2026-08-18T12:00:00.000Z");
  });
});

describe("waitlist.list", () => {
  it("refuses access to a signed-in non-owner", async () => {
    const caller = appRouter.createCaller({
      user: {
        id: 2,
        openId: "non-admin-user",
        email: "user@example.com",
        name: "User",
        loginMethod: "manus",
        role: "user",
        createdAt: new Date(),
        updatedAt: new Date(),
        lastSignedIn: new Date(),
      },
      req: {} as never,
      res: {} as never,
    });

    await expect(caller.waitlist.list()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });
});

describe("waitlist.join", () => {
  it("rejects an invalid email before writing anything", async () => {
    const caller = appRouter.createCaller({ user: null, req: {} as never, res: {} as never });

    await expect(caller.waitlist.join({ firstName: "Élise", email: "adresse-invalide", size: "M", colorPersona: "Rose Charlotte — romantique" })).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });

  it("requires a first name before recording a pre-reservation", async () => {
    const caller = appRouter.createCaller({ user: null, req: {} as never, res: {} as never });

    await expect(caller.waitlist.join({ firstName: "", email: "bonjour@emelys.fr", size: "M", colorPersona: "Rose Charlotte — romantique" })).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });
});

describe("waitlist.demandSummary", () => {
  it("refuses access to a signed-in non-owner", async () => {
    const caller = appRouter.createCaller({ user: { id: 3, openId: "another-user", email: "another@example.com", name: "Another", loginMethod: "manus", role: "user", createdAt: new Date(), updatedAt: new Date(), lastSignedIn: new Date() }, req: {} as never, res: {} as never });

    await expect(caller.waitlist.demandSummary()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });
});
