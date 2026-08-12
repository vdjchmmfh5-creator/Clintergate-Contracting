import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, listings, reviews, InsertListing, InsertReview, termsAndConditions, InsertTermsAndConditions } from "../drizzle/schema";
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

// Listings queries
export async function getAllListings() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(listings).orderBy(listings.createdAt);
}

export async function getListingById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(listings).where(eq(listings.id, id)).limit(1);
  return result[0];
}

export async function createListing(data: InsertListing) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  await db.insert(listings).values(data);
}

export async function updateListing(id: number, data: Partial<InsertListing>) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  await db.update(listings).set(data).where(eq(listings.id, id));
}

export async function deleteListing(id: number) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  await db.delete(listings).where(eq(listings.id, id));
}

// Reviews queries
export async function getAllReviews() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(reviews).orderBy(reviews.createdAt);
}

export async function createReview(data: InsertReview) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  await db.insert(reviews).values(data);
}

export async function deleteReview(id: number) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  await db.delete(reviews).where(eq(reviews.id, id));
}

export async function getApprovedReviews() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(reviews).where(eq(reviews.approved, true)).orderBy(reviews.createdAt);
}

export async function approveReview(id: number) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  await db.update(reviews).set({ approved: true }).where(eq(reviews.id, id));
}

export async function rejectReview(id: number) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  await db.update(reviews).set({ approved: false }).where(eq(reviews.id, id));
}

// Terms & Conditions queries
export async function getTermsAndConditions() {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(termsAndConditions).limit(1);
  return result[0];
}

export async function updateTermsAndConditions(content: string, updatedBy?: number) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  const existing = await getTermsAndConditions();
  
  if (existing) {
    await db.update(termsAndConditions).set({ content, updatedBy }).where(eq(termsAndConditions.id, existing.id));
  } else {
    await db.insert(termsAndConditions).values({ content, updatedBy });
  }
}
