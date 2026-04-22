import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { notifyOwner } from "./_core/notification";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";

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

  contact: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(2, "Name zu kurz"),
          phone: z.string().optional(),
          email: z.string().email("Ungültige E-Mail-Adresse"),
          subject: z.string().min(1),
          message: z.string().min(10, "Nachricht zu kurz"),
        })
      )
      .mutation(async ({ input }) => {
        const content = [
          `**Name:** ${input.name}`,
          `**Telefon:** ${input.phone || "–"}`,
          `**E-Mail:** ${input.email}`,
          `**Betreff:** ${input.subject}`,
          ``,
          `**Nachricht:**`,
          input.message,
        ].join("\n");

        const sent = await notifyOwner({
          title: `Neue Kontaktanfrage: ${input.subject} – ${input.name}`,
          content,
        });

        if (!sent) {
          throw new Error("Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder rufen Sie uns direkt an.");
        }

        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
