import { describe, expect, it } from "vitest";
import { resolveTheme } from "./theme";

describe("theme helpers", () => {
  it("respects explicit light and dark preferences", () => {
    expect(resolveTheme("light", new Date("2026-06-02T23:00:00"))).toBe("light");
    expect(resolveTheme("dark", new Date("2026-06-02T12:00:00"))).toBe("dark");
  });

  it("resolves Auto from local device time without external data", () => {
    expect(resolveTheme("auto", new Date("2026-06-02T05:59:00"))).toBe("dark");
    expect(resolveTheme("auto", new Date("2026-06-02T06:00:00"))).toBe("light");
    expect(resolveTheme("auto", new Date("2026-06-02T17:59:00"))).toBe("light");
    expect(resolveTheme("auto", new Date("2026-06-02T18:00:00"))).toBe("dark");
  });
});
