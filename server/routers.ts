import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import {
  getAllListings,
  getListingById,
  createListing,
  updateListing,
  deleteListing,
  getAllReviews,
  getApprovedReviews,
  createReview,
  approveReview,
  rejectReview,
  deleteReview,
  getTermsAndConditions,
  updateTermsAndConditions,
} from "./db";

// Admin-only guard
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user?.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  listings: router({
    // Public: all listings (admin sees all; public sees all too for now)
    list: publicProcedure.query(() => getAllListings()),
    get: publicProcedure.input(z.object({ id: z.number() })).query(({ input }) => getListingById(input.id)),

    // Admin: create listing
    create: adminProcedure
      .input(z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        priceLabel: z.string().optional(),
        imageUrl: z.string().optional(),
        inStock: z.boolean().default(true),
      }))
      .mutation(({ input }) => createListing(input)),

    // Admin: update listing (including stock toggle)
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().min(1).optional(),
        description: z.string().optional(),
        priceLabel: z.string().optional(),
        imageUrl: z.string().optional(),
        inStock: z.boolean().optional(),
      }))
      .mutation(({ input }) => {
        const { id, ...data } = input;
        return updateListing(id, data);
      }),

    // Admin: delete listing
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => deleteListing(input.id)),
  }),

  reviews: router({
    // Public: only approved reviews
    listApproved: publicProcedure.query(() => getApprovedReviews()),

    // Admin: all reviews (pending + approved)
    listAll: adminProcedure.query(() => getAllReviews()),

    // Public: submit a review (goes to pending)
    submit: publicProcedure
      .input(z.object({
        name: z.string().min(1),
        text: z.string().min(1),
        stars: z.number().int().min(1).max(5),
        location: z.string().optional(),
      }))
      .mutation(({ input }) => createReview({ ...input, approved: false })),

    // Admin: approve a review
    approve: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => approveReview(input.id)),

    // Admin: reject (unapprove) a review
    reject: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => rejectReview(input.id)),

    // Admin: delete a review
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => deleteReview(input.id)),
  }),

  termsAndConditions: router({
    // Public: get T&C content
    get: publicProcedure.query(() => getTermsAndConditions()),

    // Admin: update T&C content
    update: adminProcedure
      .input(z.object({
        content: z.string().min(1),
      }))
      .mutation(({ input, ctx }) => updateTermsAndConditions(input.content, ctx.user?.id)),
  }),
});

export type AppRouter = typeof appRouter;
