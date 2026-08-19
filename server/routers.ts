import { COOKIE_NAME } from "@shared/const";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { createWaitlistSignup, getWaitlistDemandSummary, listWaitlistSignups } from "./db";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { sendOwnerPreReservationAlert, sendPreReservationEmail } from "./resend";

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

        if (signup.status === "created") {
          const [welcomeResult, ownerAlertResult] = await Promise.allSettled([
            sendPreReservationEmail(input),
            sendOwnerPreReservationAlert(input),
          ]);

          if (welcomeResult.status === "fulfilled") {
            emailStatus = "sent";
          } else {
            emailStatus = "unavailable";
            console.error("[Waitlist] Confirmation email could not be sent:", welcomeResult.reason);
          }

          if (ownerAlertResult.status === "rejected") {
            console.error("[Waitlist] Owner notification could not be sent:", ownerAlertResult.reason);
          }
        }

        return { ...signup, emailStatus };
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
