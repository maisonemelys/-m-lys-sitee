import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const homeSource = readFileSync(new URL("./Home.tsx", import.meta.url), "utf8");

describe("ÉMÉLYS public invitation layout", () => {
  it("keeps the envelope invitation and form responsive from mobile to larger screens", () => {
    expect(homeSource).toContain('className="emelys-invitation relative mx-auto max-w-3xl');
    expect(homeSource).toContain('className="mx-auto grid max-w-xl gap-3 sm:grid-cols-2"');
    expect(homeSource).toContain('className="sm:col-span-2 min-h-12');
    expect(homeSource).toContain('className="relative overflow-hidden border-y');
  });
});
