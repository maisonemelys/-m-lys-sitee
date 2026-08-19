import { desc, eq, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { neon } from "@neondatabase/serverless";
import { InsertUser, WaitlistSignup, users, waitlistSignups } from "../drizzle/schema.js";
import { ENV } from "./_core/env.js";

let _db: ReturnType<typeof drizzle> | null = null;

function getVercelNeonSql() {
  const databaseUrl = process.env.DATABASE_URL;
  if (process.env.VERCEL && databaseUrl?.startsWith("postgres")) {
    return neon(databaseUrl);
  }
  return null;
}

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
  if (getVercelNeonSql()) {
    // Manus OAuth is intentionally disabled in the Vercel build until a standalone
    // authentication solution is configured. The public waitlist does not need users.
    return;
  }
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
  if (getVercelNeonSql()) return undefined;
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
  const neonSql = getVercelNeonSql();
  const normalizedEmail = input.email.trim().toLowerCase();

  if (neonSql) {
    const existing = await neonSql`
      SELECT "id" FROM "waitlistSignups" WHERE "email" = ${normalizedEmail} LIMIT 1
    `;

    if (existing.length > 0) {
      await neonSql`
        UPDATE "waitlistSignups"
        SET "firstName" = ${input.firstName}, "size" = ${input.size},
            "colorPersona" = ${input.colorPersona}, "emailConsent" = true
        WHERE "email" = ${normalizedEmail}
      `;
      return { status: "updated" as const };
    }

    await neonSql`
      INSERT INTO "waitlistSignups" ("firstName", "email", "size", "colorPersona", "emailConsent")
      VALUES (${input.firstName}, ${normalizedEmail}, ${input.size}, ${input.colorPersona}, true)
    `;
    return { status: "created" as const };
  }

  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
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
  const neonSql = getVercelNeonSql();
  const normalizedEmail = email.trim().toLowerCase();

  if (neonSql) {
    const existing = await neonSql`
      SELECT "firstName", "email", "size", "colorPersona", "lastConfirmationResentAt"
      FROM "waitlistSignups" WHERE "email" = ${normalizedEmail} LIMIT 1
    `;
    const signup = existing[0];
    if (!signup) return { status: "not-found" as const };

    const lastSentAt = signup.lastConfirmationResentAt
      ? new Date(String(signup.lastConfirmationResentAt)).getTime()
      : undefined;
    if (lastSentAt && now.getTime() - lastSentAt < CONFIRMATION_RESEND_COOLDOWN_MS) {
      return { status: "cooldown" as const, retryAt: new Date(lastSentAt + CONFIRMATION_RESEND_COOLDOWN_MS) };
    }

    return {
      status: "ready" as const,
      input: {
        firstName: String(signup.firstName ?? ""),
        email: String(signup.email),
        size: String(signup.size ?? ""),
        colorPersona: String(signup.colorPersona ?? ""),
      },
    };
  }

  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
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
  const neonSql = getVercelNeonSql();
  const normalizedEmail = email.trim().toLowerCase();
  if (neonSql) {
    await neonSql`
      UPDATE "waitlistSignups" SET "lastConfirmationResentAt" = ${now}
      WHERE "email" = ${normalizedEmail}
    `;
    return;
  }

  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  await db
    .update(waitlistSignups)
    .set({ lastConfirmationResentAt: now })
    .where(eq(waitlistSignups.email, normalizedEmail));
}

export async function listWaitlistSignups(): Promise<WaitlistSignup[]> {
  const neonSql = getVercelNeonSql();
  if (neonSql) {
    const rows = await neonSql`
      SELECT "id", "firstName", "email", "size", "colorPersona", "firstPiece", "emailConsent", "createdAt", "lastConfirmationResentAt"
      FROM "waitlistSignups" ORDER BY "createdAt" DESC
    `;
    return rows as unknown as WaitlistSignup[];
  }

  const db = await getDb();
  if (!db) throw new Error("Database unavailable");

  return db.select().from(waitlistSignups).orderBy(desc(waitlistSignups.createdAt));
}

export async function getWaitlistDemandSummary() {
  const neonSql = getVercelNeonSql();
  if (neonSql) {
    const [bySize, byColorPersona] = await Promise.all([
      neonSql`SELECT "size" AS "label", COUNT(*)::int AS "count" FROM "waitlistSignups" GROUP BY "size" ORDER BY "count" DESC`,
      neonSql`SELECT "colorPersona" AS "label", COUNT(*)::int AS "count" FROM "waitlistSignups" GROUP BY "colorPersona" ORDER BY "count" DESC`,
    ]);
    return { bySize, byColorPersona };
  }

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
