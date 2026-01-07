import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// TODO: add feature queries here as your schema grows.


// Conversion blocks database helpers
import { 
  carCompatibility, 
  compatibilityChecks, 
  testimonials,
  InsertTestimonial,
  InsertCompatibilityCheck
} from "../drizzle/schema";
import { desc, sql } from "drizzle-orm";

export async function logCompatibilityCheck(make: string, model: string, year: number) {
  const db = await getDb();
  if (!db) return;

  const result = year >= 2016 ? 'compatible' : 'not_compatible';
  
  try {
    await db.insert(compatibilityChecks).values({
      make,
      model,
      year,
      result,
    });
  } catch (error) {
    console.error("[Database] Failed to log compatibility check:", error);
  }
}

export async function getCompatibilityStats() {
  const db = await getDb();
  if (!db) return { totalChecks: 0, compatibleCount: 0, compatibilityRate: 0 };

  try {
    const result = await db
      .select({
        totalChecks: sql<number>`COUNT(*)`,
        compatibleCount: sql<number>`SUM(CASE WHEN result = 'compatible' THEN 1 ELSE 0 END)`,
      })
      .from(compatibilityChecks);

    const stats = result[0];
    const compatibilityRate = stats.totalChecks > 0 
      ? (stats.compatibleCount / stats.totalChecks) * 100 
      : 0;

    return {
      totalChecks: stats.totalChecks,
      compatibleCount: stats.compatibleCount,
      compatibilityRate: Math.round(compatibilityRate),
    };
  } catch (error) {
    console.error("[Database] Failed to get compatibility stats:", error);
    return { totalChecks: 0, compatibleCount: 0, compatibilityRate: 0 };
  }
}

export async function createTestimonial(data: Omit<InsertTestimonial, 'id' | 'createdAt'>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  try {
    const result = await db.insert(testimonials).values(data);
    return result[0].insertId;
  } catch (error) {
    console.error("[Database] Failed to create testimonial:", error);
    throw error;
  }
}

export async function getApprovedTestimonials(carFilter?: string, limit: number = 10) {
  const db = await getDb();
  if (!db) return [];

  try {
    let query = db
      .select()
      .from(testimonials)
      .where(eq(testimonials.isVerified, 1))
      .orderBy(desc(testimonials.createdAt))
      .limit(limit);

    const results = await query;
    return results;
  } catch (error) {
    console.error("[Database] Failed to get testimonials:", error);
    return [];
  }
}

export async function getTestimonialStats() {
  const db = await getDb();
  if (!db) return { totalCount: 0, averageRating: 0, recommendRate: 0 };

  try {
    const result = await db
      .select({
        totalCount: sql<number>`COUNT(*)`,
        averageRating: sql<number>`AVG(rating)`,
        highRatings: sql<number>`SUM(CASE WHEN rating >= 4 THEN 1 ELSE 0 END)`,
      })
      .from(testimonials)
      .where(eq(testimonials.isVerified, 1));

    const stats = result[0];
    const recommendRate = stats.totalCount > 0 
      ? (stats.highRatings / stats.totalCount) * 100 
      : 0;

    return {
      totalCount: stats.totalCount,
      averageRating: Math.round(stats.averageRating * 10) / 10,
      recommendRate: Math.round(recommendRate),
    };
  } catch (error) {
    console.error("[Database] Failed to get testimonial stats:", error);
    return { totalCount: 0, averageRating: 0, recommendRate: 0 };
  }
}
