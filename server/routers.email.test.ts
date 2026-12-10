import { describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createWaitlistSignup: vi.fn(),
  prepareWaitlistConfirmationResend: vi.fn(),
  markWaitlistConfirmationResent: vi.fn(),
  getWaitlistDemandSummary: vi.fn(),
  listWaitlistSignups: vi.fn(),
  sendPreReservationEmail: vi.fn(),
  sendOwnerPreReservationAlert: vi.fn(),
}));

vi.mock("./db", () => ({
  createWaitlistSignup: mocks.createWaitlistSignup,
  prepareWaitlistConfirmationResend: mocks.prepareWaitlistConfirmationResend,
  markWaitlistConfirmationResent: mocks.markWaitlistConfirmationResent,
  getWaitlistDemandSummary: mocks.getWaitlistDemandSummary,
  listWaitlistSignups: mocks.listWaitlistSignups,
}));

vi.mock("./resend", () => ({
  sendPreReservationEmail: mocks.sendPreReservationEmail,
  sendOwnerPreReservationAlert: mocks.sendOwnerPreReservationAlert,
}));

import { appRouter } from "./routers";

const input = {
  firstName: "Élise",
  email: "elise@example.com",
  size: "M" as const,
};
const expectedStoredInput = {
  ...input,
  colorPersona: "La Romantique" as const,
};

describe("waitlist.join email delivery", () => {
  it("sends the confirmation only for a newly created sign-up", async () => {
    mocks.createWaitlistSignup.mockResolvedValue({ status: "created" });
    mocks.sendPreReservationEmail.mockResolvedValue({ id: "email_123" });
    mocks.sendOwnerPreReservationAlert.mockResolvedValue({ id: "email_456" });
    const caller = appRouter.createCaller({ user: null, req: {} as never, res: {} as never });

    await expect(caller.waitlist.join(input)).resolves.toEqual({ status: "created", emailStatus: "sent", ownerAlertStatus: "sent" });
    expect(mocks.sendPreReservationEmail).toHaveBeenCalledWith(expectedStoredInput);
    expect(mocks.sendOwnerPreReservationAlert).toHaveBeenCalledWith(expectedStoredInput);
  });

  it("does not send a second confirmation when an existing sign-up is updated", async () => {
    mocks.createWaitlistSignup.mockResolvedValue({ status: "updated" });
    mocks.sendPreReservationEmail.mockClear();
    mocks.sendOwnerPreReservationAlert.mockClear();
    const caller = appRouter.createCaller({ user: null, req: {} as never, res: {} as never });

    await expect(caller.waitlist.join(input)).resolves.toEqual({ status: "updated", emailStatus: "not-applicable", ownerAlertStatus: "not-applicable" });
    expect(mocks.sendPreReservationEmail).not.toHaveBeenCalled();
    expect(mocks.sendOwnerPreReservationAlert).not.toHaveBeenCalled();
  });

  it("renvoie uniquement l’invitation cliente lorsqu’une abonnée existante le demande", async () => {
    mocks.prepareWaitlistConfirmationResend.mockResolvedValue({ status: "ready", input: expectedStoredInput });
    mocks.sendPreReservationEmail.mockResolvedValue({ id: "email_789" });
    mocks.markWaitlistConfirmationResent.mockResolvedValue(undefined);
    mocks.sendOwnerPreReservationAlert.mockClear();
    const caller = appRouter.createCaller({ user: null, req: {} as never, res: {} as never });

    await expect(caller.waitlist.resendConfirmation({ email: input.email })).resolves.toEqual({ status: "sent" });
    expect(mocks.sendPreReservationEmail).toHaveBeenCalledWith(expectedStoredInput);
    expect(mocks.markWaitlistConfirmationResent).toHaveBeenCalledWith(input.email);
    expect(mocks.sendOwnerPreReservationAlert).not.toHaveBeenCalled();
  });

  it("respecte le délai anti-spam de renvoi", async () => {
    mocks.prepareWaitlistConfirmationResend.mockResolvedValue({ status: "cooldown", retryAt: new Date("2026-08-26T12:00:00.000Z") });
    mocks.sendPreReservationEmail.mockClear();
    const caller = appRouter.createCaller({ user: null, req: {} as never, res: {} as never });

    await expect(caller.waitlist.resendConfirmation({ email: input.email })).resolves.toMatchObject({ status: "cooldown" });
    expect(mocks.sendPreReservationEmail).not.toHaveBeenCalled();
  });

  it("n’installe aucun délai anti-spam lorsque le renvoi échoue", async () => {
    mocks.prepareWaitlistConfirmationResend.mockResolvedValue({ status: "ready", input: expectedStoredInput });
    mocks.sendPreReservationEmail.mockRejectedValue(new Error("provider unavailable"));
    mocks.markWaitlistConfirmationResent.mockClear();
    const caller = appRouter.createCaller({ user: null, req: {} as never, res: {} as never });

    await expect(caller.waitlist.resendConfirmation({ email: input.email })).resolves.toEqual({ status: "unavailable" });
    expect(mocks.markWaitlistConfirmationResent).not.toHaveBeenCalled();
  });
});

describe("owner waitlist dashboard access", () => {
  it("returns the protected list and demand summaries to the owner", async () => {
    const rows = [{ id: 1, firstName: "Élise", email: "elise@example.com", size: "M", colorPersona: "La Romantique", createdAt: new Date() }];
    const summary = { bySize: [{ label: "M", count: 1 }], byColorPersona: [{ label: "La Romantique", count: 1 }] };
    mocks.listWaitlistSignups.mockResolvedValue(rows);
    mocks.getWaitlistDemandSummary.mockResolvedValue(summary);
    const caller = appRouter.createCaller({
      user: { id: 1, openId: "owner", email: "contact@maisonemelys.com", name: "ÉMÉLYS", loginMethod: "manus", role: "admin", createdAt: new Date(), updatedAt: new Date(), lastSignedIn: new Date() },
      req: {} as never,
      res: {} as never,
    });

    await expect(caller.waitlist.list()).resolves.toEqual(rows);
    await expect(caller.waitlist.demandSummary()).resolves.toEqual(summary);
  });
});
