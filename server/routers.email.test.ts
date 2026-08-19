import { describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createWaitlistSignup: vi.fn(),
  getWaitlistDemandSummary: vi.fn(),
  listWaitlistSignups: vi.fn(),
  sendPreReservationEmail: vi.fn(),
}));

vi.mock("./db", () => ({
  createWaitlistSignup: mocks.createWaitlistSignup,
  getWaitlistDemandSummary: mocks.getWaitlistDemandSummary,
  listWaitlistSignups: mocks.listWaitlistSignups,
}));

vi.mock("./resend", () => ({
  sendPreReservationEmail: mocks.sendPreReservationEmail,
}));

import { appRouter } from "./routers";

const input = {
  firstName: "Élise",
  email: "elise@example.com",
  size: "M" as const,
  colorPersona: "Rose Charlotte — romantique" as const,
};

describe("waitlist.join email delivery", () => {
  it("sends the confirmation only for a newly created sign-up", async () => {
    mocks.createWaitlistSignup.mockResolvedValue({ status: "created" });
    mocks.sendPreReservationEmail.mockResolvedValue({ id: "email_123" });
    const caller = appRouter.createCaller({ user: null, req: {} as never, res: {} as never });

    await expect(caller.waitlist.join(input)).resolves.toEqual({ status: "created", emailStatus: "sent" });
    expect(mocks.sendPreReservationEmail).toHaveBeenCalledWith(input);
  });

  it("does not send a second confirmation when an existing sign-up is updated", async () => {
    mocks.createWaitlistSignup.mockResolvedValue({ status: "updated" });
    mocks.sendPreReservationEmail.mockClear();
    const caller = appRouter.createCaller({ user: null, req: {} as never, res: {} as never });

    await expect(caller.waitlist.join(input)).resolves.toEqual({ status: "updated", emailStatus: "not-applicable" });
    expect(mocks.sendPreReservationEmail).not.toHaveBeenCalled();
  });
});
