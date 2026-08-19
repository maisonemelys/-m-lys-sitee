import { desc, eq, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, waitlistSignups } from "../drizzle/schema";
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

export type PreReservationInput = {
  firstName: string;
  email: string;
  size: string;
  colorPersona: string;
};

export const CONFIRMATION_RESEND_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000;

export async function createWaitlistSignup(input: PreReservationInput) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");

  const normalizedEmail = input.email.trim().toLowerCase();
  const existing = await db
    .select({ id: waitlistSignups.id })
    .from(waitlistSignups)
    .where(eq(waitlistSignups.email, normalizedEmail))
    .limit(1);

  if (existing.length > 0) {
    await db
      .update(waitlistSignups)
      .set({ firstName: input.firstName, size: input.size, colorPersona: input.colorPersona, emailConsent: true })
      .where(eq(waitlistSignups.email, normalizedEmail));
    return { status: "updated" as const };
  }

  await db.insert(waitlistSignups).values({
    firstName: input.firstName,
    email: normalizedEmail,
    size: input.size,
    colorPersona: input.colorPersona,
    emailConsent: true,
  });
  return { status: "created" as const };
}

export async function prepareWaitlistConfirmationResend(email: string, now = new Date()) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");

  const normalizedEmail = email.trim().toLowerCase();
  const existing = await db
    .select({
      firstName: waitlistSignups.firstName,
      email: waitlistSignups.email,
      size: waitlistSignups.size,
      colorPersona: waitlistSignups.colorPersona,
      lastConfirmationResentAt: waitlistSignups.lastConfirmationResentAt,
    })
    .from(waitlistSignups)
    .where(eq(waitlistSignups.email, normalizedEmail))
    .limit(1);

  const signup = existing[0];
  if (!signup) return { status: "not-found" as const };

  const lastSentAt = signup.lastConfirmationResentAt?.getTime();
  if (lastSentAt && now.getTime() - lastSentAt < CONFIRMATION_RESEND_COOLDOWN_MS) {
    return { status: "cooldown" as const, retryAt: new Date(lastSentAt + CONFIRMATION_RESEND_COOLDOWN_MS) };
  }

  return {
    status: "ready" as const,
    input: {
      firstName: signup.firstName ?? "",
      email: signup.email,
      size: signup.size ?? "",
      colorPersona: signup.colorPersona ?? "",
    },
  };
}

export async function markWaitlistConfirmationResent(email: string, now = new Date()) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  await db
    .update(waitlistSignups)
    .set({ lastConfirmationResentAt: now })
    .where(eq(waitlistSignups.email, email.trim().toLowerCase()));
}

export async function listWaitlistSignups() {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");

  return db.select().from(waitlistSignups).orderBy(desc(waitlistSignups.createdAt));
}

export async function getWaitlistDemandSummary() {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");

  const [bySize, byColorPersona] = await Promise.all([
    db
      .select({ label: waitlistSignups.size, count: sql<number>`count(*)` })
      .from(waitlistSignups)
      .groupBy(waitlistSignups.size)
      .orderBy(desc(sql`count(*)`)),
    db
      .select({ label: waitlistSignups.colorPersona, count: sql<number>`count(*)` })
      .from(waitlistSignups)
      .groupBy(waitlistSignups.colorPersona)
      .orderBy(desc(sql`count(*)`)),
  ]);

  return { bySize, byColorPersona };
}
