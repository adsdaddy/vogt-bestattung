import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { notifyOwner } from "./_core/notification";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { sendFormEmail } from "./email";
import { trackContactFormServer } from "./ga4";
import { blogPosts } from "../drizzle/schema";
import { desc, eq, and, like, sql } from "drizzle-orm";
import { getDb } from "./db";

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

  blog: router({
    getAll: publicProcedure
      .input(
        z.object({
          page: z.number().min(1).default(1),
          limit: z.number().min(1).max(50).default(12),
          tag: z.string().optional(),
          search: z.string().optional(),
        }).optional()
      )
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) return { posts: [], total: 0, totalPages: 0 };
        const page = input?.page ?? 1;
        const limit = input?.limit ?? 12;
        const offset = (page - 1) * limit;

        // Get total count
        const conditions = [eq(blogPosts.isPublished, 1)];
        if (input?.search) {
          conditions.push(like(blogPosts.title, `%${input.search}%`));
        }

        const [countResult] = await db
          .select({ count: sql<number>`count(*)` })
          .from(blogPosts)
          .where(and(...conditions));
        let total = Number(countResult?.count ?? 0);

        let posts = await db
          .select()
          .from(blogPosts)
          .where(and(...conditions))
          .orderBy(desc(blogPosts.publishedAt))
          .limit(limit)
          .offset(offset);

        // Filter by tag in-memory (tags is comma-separated)
        if (input?.tag && input.tag !== "Alle") {
          posts = posts.filter((p) =>
            p.tags.split(",").map((t) => t.trim()).includes(input.tag!)
          );
          total = posts.length;
        }

        return { posts, total, totalPages: Math.ceil(total / limit) };
      }),

    getLatest: publicProcedure
      .input(
        z.object({
          limit: z.number().min(1).max(12).default(6),
        }).optional()
      )
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) return [];
        const posts = await db
          .select()
          .from(blogPosts)
          .where(eq(blogPosts.isPublished, 1))
          .orderBy(desc(blogPosts.publishedAt))
          .limit(input?.limit ?? 6);
        return posts;
      }),

    getBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) return null;
        const [post] = await db
          .select()
          .from(blogPosts)
          .where(
            and(
              eq(blogPosts.slug, input.slug),
              eq(blogPosts.isPublished, 1)
            )
          )
          .limit(1);
        return post ?? null;
      }),

    getAllTags: publicProcedure.query(async () => {
      const db = await getDb();
      if (!db) return [];
      const posts = await db
        .select({ tags: blogPosts.tags })
        .from(blogPosts)
        .where(eq(blogPosts.isPublished, 1));
      const tagSet = new Set<string>();
      posts.forEach((p) =>
        p.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
          .forEach((t) => tagSet.add(t))
      );
      return Array.from(tagSet).sort();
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

        // Send email via Postmark to info@vogtbestattung.de
        const emailBody = [
          `Name: ${input.name}`,
          `Telefon: ${input.phone || "–"}`,
          `E-Mail: ${input.email}`,
          `Betreff: ${input.subject}`,
          ``,
          `Nachricht:`,
          input.message,
        ].join("\n");

        // Fire all in parallel — don't block on any
        const [emailSent] = await Promise.allSettled([
          sendFormEmail({
            subject: `Neue Anfrage: ${input.subject} – ${input.name}`,
            body: emailBody,
            replyTo: input.email,
          }),
          notifyOwner({
            title: `Neue Kontaktanfrage: ${input.subject} – ${input.name}`,
            content,
          }),
          // GA4 Measurement Protocol – server-side conversion tracking
          trackContactFormServer({
            formType: "contact",
            name: input.name,
            subject: input.subject,
          }),
        ]);

        if (emailSent.status === "rejected" || (emailSent.status === "fulfilled" && !emailSent.value)) {
          console.warn("[Contact] Email delivery failed — check POSTMARK_API_TOKEN");
        }

        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
