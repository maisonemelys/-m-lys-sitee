-- ÉMÉLYS — schéma Postgres pour la liste privée Vercel/Neon.
-- Ce schéma est distinct de la base MySQL/TiDB Manus, qui reste inchangée.

CREATE TABLE IF NOT EXISTS "waitlistSignups" (
  "id" SERIAL PRIMARY KEY,
  "firstName" VARCHAR(120),
  "email" VARCHAR(320) NOT NULL UNIQUE,
  "size" VARCHAR(16),
  "colorPersona" VARCHAR(80),
  "firstPiece" VARCHAR(64),
  "emailConsent" BOOLEAN NOT NULL DEFAULT FALSE,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "lastConfirmationResentAt" TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS "waitlistSignups_createdAt_idx"
  ON "waitlistSignups" ("createdAt" DESC);
