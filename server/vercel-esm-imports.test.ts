import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const projectRoot = resolve(import.meta.dirname, "..");
const vercelRuntimeFiles = [
  "api/index.ts",
  "server/routers.ts",
  "server/db.ts",
  "server/_core/context.ts",
  "server/_core/sdk.ts",
  "server/_core/systemRouter.ts",
  "server/_core/notification.ts",
  "server/_core/trpc.ts",
];

describe("Vercel ESM runtime imports", () => {
  it("uses explicit .js specifiers for every local runtime dependency", () => {
    for (const relativePath of vercelRuntimeFiles) {
      const source = readFileSync(resolve(projectRoot, relativePath), "utf8");
      const relativeImports = Array.from(source.matchAll(/from\s+["'](\.{1,2}\/[^"']+)["']/g), match => match[1]);

      expect(relativeImports.find(specifier => !specifier.endsWith(".js")), relativePath).toBeUndefined();
    }
  });
});
