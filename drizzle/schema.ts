import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// TODO: Add your tables here

// Car compatibility database
export const carCompatibility = mysqlTable("car_compatibility", {
  id: int("id").autoincrement().primaryKey(),
  make: varchar("make", { length: 100 }).notNull(),
  model: varchar("model", { length: 100 }).notNull(),
  yearStart: int("year_start").notNull(),
  yearEnd: int("year_end").notNull(),
  isCompatible: int("is_compatible").notNull().default(1), // 1 = compatible, 0 = not compatible
  recommendedProduct: varchar("recommended_product", { length: 200 }),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type CarCompatibility = typeof carCompatibility.$inferSelect;
export type InsertCarCompatibility = typeof carCompatibility.$inferInsert;

// Customer testimonials
export const testimonials = mysqlTable("testimonials", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("user_id"),
  name: varchar("name", { length: 100 }).notNull(),
  carMake: varchar("car_make", { length: 100 }),
  carModel: varchar("car_model", { length: 100 }),
  state: varchar("state", { length: 50 }),
  rating: int("rating").notNull(), // 1-5
  testimonialText: text("testimonial_text").notNull(),
  isVerified: int("is_verified").notNull().default(0), // 1 = verified purchase
  productId: varchar("product_id", { length: 50 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  approvedAt: timestamp("approvedAt"),
});

export type Testimonial = typeof testimonials.$inferSelect;
export type InsertTestimonial = typeof testimonials.$inferInsert;

// Compatibility check logs (for analytics)
export const compatibilityChecks = mysqlTable("compatibility_checks", {
  id: int("id").autoincrement().primaryKey(),
  make: varchar("make", { length: 100 }).notNull(),
  model: varchar("model", { length: 100 }).notNull(),
  year: int("year").notNull(),
  result: varchar("result", { length: 50 }).notNull(), // 'compatible' or 'not_compatible'
  ipAddress: varchar("ip_address", { length: 45 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type CompatibilityCheck = typeof compatibilityChecks.$inferSelect;
export type InsertCompatibilityCheck = typeof compatibilityChecks.$inferInsert;
