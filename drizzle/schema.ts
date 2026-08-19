import { boolean, int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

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

export const waitlistSignups = mysqlTable("waitlistSignups", {
  id: int("id").autoincrement().primaryKey(),
  firstName: varchar("firstName", { length: 120 }),
  email: varchar("email", { length: 320 }).notNull().unique(),
  size: varchar("size", { length: 16 }),
  colorPersona: varchar("colorPersona", { length: 80 }),
  firstPiece: varchar("firstPiece", { length: 64 }),
  emailConsent: boolean("emailConsent").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  lastConfirmationResentAt: timestamp("lastConfirmationResentAt"),
});

export type WaitlistSignup = typeof waitlistSignups.$inferSelect;
