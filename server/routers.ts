import { COOKIE_NAME } from "../shared/const.js";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { createWaitlistSignup, getWaitlistDemandSummary, listWaitlistSignups, markWaitlistConfirmationResent, prepareWaitlistConfirmationResend } from "./db.js";
import { getSessionCookieOptions } from "./_core/cookies.js";
import { systemRouter } from "./_core/systemRouter.js";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc.js";
import { sendOwnerPreReservationAlert, sendPreReservationEmail } from "./resend.js";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  waitlist: router({
    join: publicProcedure
      .input(z.object({
        firstName: z.string().trim().min(1, "Veuillez saisir votre prénom.").max(120),
        email: z.string().trim().email("Veuillez saisir une adresse e-mail valide."),
        size: z.enum(["XS", "S", "M", "L", "XL", "XXL"]),
        colorPersona: z.enum(["Rose Charlotte — romantique", "Rouge Samantha — audacieuse", "Mauve Miranda — affirmée", "Ivoire Carrie — iconique"]),
      }))
      .mutation(async ({ input }) => {
        const signup = await createWaitlistSignup(input);
        let emailStatus: "sent" | "unavailable" | "not-applicable" = "not-applicable";
        let ownerAlertStatus: "sent" | "unavailable" | "not-applicable" = "not-applicable";

        if (signup.status === "created") {
          try {
            await sendPreReservationEmail(input);
            emailStatus = "sent";
          } catch (error) {
            emailStatus = "unavailable";
            console.error("[Waitlist] Confirmation email could not be sent:", error);
          }

          try {
            await sendOwnerPreReservationAlert(input);
            ownerAlertStatus = "sent";
          } catch (error) {
            ownerAlertStatus = "unavailable";
            console.error("[Waitlist] Owner alert could not be sent:", error);
          }
        }

        return { ...signup, emailStatus, ownerAlertStatus };
      }),
    resendConfirmation: publicProcedure
      .input(z.object({ email: z.string().trim().email("Veuillez saisir une adresse e-mail valide.") }))
      .mutation(async ({ input }) => {
        const prepared = await prepareWaitlistConfirmationResend(input.email);
        if (prepared.status !== "ready") return prepared;

        try {
          await sendPreReservationEmail(prepared.input);
          await markWaitlistConfirmationResent(prepared.input.email);
          return { status: "sent" as const };
        } catch (error) {
          console.error("[Waitlist] Requested confirmation email could not be sent:", error);
          return { status: "unavailable" as const };
        }
      }),
    list: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Accès réservé à la propriétaire." });
      }
      return listWaitlistSignups();
    }),
    demandSummary: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Accès réservé à la propriétaire." });
      }
      return getWaitlistDemandSummary();
    }),
  }),
});

export type AppRouter = typeof appRouter;
