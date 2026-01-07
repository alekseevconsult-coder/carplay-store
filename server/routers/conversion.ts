import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import * as db from "../db";

export const conversionRouter = router({
  // Check car compatibility
  checkCompatibility: publicProcedure
    .input(z.object({
      make: z.string(),
      model: z.string(),
      year: z.number(),
    }))
    .mutation(async ({ input }) => {
      const { make, model, year } = input;
      
      // Log the check for analytics
      await db.logCompatibilityCheck(make, model, year);
      
      // Check compatibility (98% of cars after 2016 are compatible)
      const isCompatible = year >= 2016;
      
      let recommendedProduct = null;
      if (isCompatible) {
        if (year >= 2022) {
          recommendedProduct = 'Pro Wireless CarPlay Adapter';
        } else if (year >= 2018) {
          recommendedProduct = 'Netflix Streaming CarPlay Adapter';
        } else {
          recommendedProduct = 'Ultra-Compact Wireless Dongle';
        }
      }
      
      return {
        isCompatible,
        recommendedProduct,
        message: isCompatible 
          ? `Your ${year} ${make} ${model} is fully compatible!`
          : `Your ${year} ${make} ${model} may have limited compatibility. Please contact support.`
      };
    }),

  // Get compatibility statistics
  getCompatibilityStats: publicProcedure.query(async () => {
    const stats = await db.getCompatibilityStats();
    return stats;
  }),

  // Submit testimonial
  submitTestimonial: publicProcedure
    .input(z.object({
      name: z.string().min(2).max(100),
      carMake: z.string().optional(),
      carModel: z.string().optional(),
      state: z.string().optional(),
      rating: z.number().min(1).max(5),
      testimonialText: z.string().min(10).max(1000),
      productId: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const testimonialId = await db.createTestimonial(input);
      return {
        success: true,
        testimonialId,
        message: 'Thank you for your review! It will be published after verification.'
      };
    }),

  // Get approved testimonials
  getTestimonials: publicProcedure
    .input(z.object({
      carFilter: z.string().optional(),
      limit: z.number().default(10),
    }))
    .query(async ({ input }) => {
      const testimonials = await db.getApprovedTestimonials(input.carFilter, input.limit);
      return testimonials;
    }),

  // Get testimonial statistics
  getTestimonialStats: publicProcedure.query(async () => {
    const stats = await db.getTestimonialStats();
    return stats;
  }),
});
