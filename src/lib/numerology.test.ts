import { describe, expect, it } from "vitest";
import {
  calculateLifePath,
  calculatePersonalDay,
  calculatePersonalYear,
  formatNumerologyNumber,
  getNumberMeaning,
  getNumerologySnapshot,
  parseBirthDate,
  reduceToNumerologyNumber
} from "./numerology";

describe("numerology utilities", () => {
  it("reduces values while preserving master numbers and rejecting zero", () => {
    expect(reduceToNumerologyNumber(38)).toBe(11);
    expect(reduceToNumerologyNumber(22)).toBe(22);
    expect(reduceToNumerologyNumber(1234)).toBe(1);
    expect(reduceToNumerologyNumber(-987)).toBe(6);
    expect(reduceToNumerologyNumber(0)).toBeNull();
    expect(reduceToNumerologyNumber(Number.NaN)).toBeNull();
  });

  it("validates ISO birth dates without relying on timezone parsing", () => {
    expect(parseBirthDate("2000-02-29")).toEqual({
      year: 2000,
      month: 2,
      day: 29
    });
    expect(parseBirthDate("1900-02-29")).toBeNull();
    expect(parseBirthDate("2026-04-31")).toBeNull();
    expect(parseBirthDate("06/02/2026")).toBeNull();
  });

  it("calculates deterministic life path values from birth dates", () => {
    expect(calculateLifePath("1990-01-15")).toBe(8);
    expect(calculateLifePath("2000-02-29")).toBe(6);
  });

  it("calculates personal year and personal day from a fixed current date", () => {
    const date = new Date("2026-06-02T12:00:00");

    expect(calculatePersonalYear("1990-01-15", date)).toBe(8);
    expect(calculatePersonalDay("1990-01-15", date)).toBe(7);
  });

  it("returns null instead of fabricating values for invalid inputs", () => {
    const date = new Date("2026-06-02T12:00:00");

    expect(calculateLifePath("not-a-date")).toBeNull();
    expect(calculatePersonalYear("2026-02-29", date)).toBeNull();
    expect(calculatePersonalDay("1990-01-15", new Date("invalid"))).toBeNull();
  });

  it("builds a reusable snapshot and safe display helpers", () => {
    const date = new Date("2026-06-02T12:00:00");

    expect(getNumerologySnapshot("1990-01-15", date)).toEqual({
      lifePath: 8,
      personalYear: 8,
      personalDay: 7
    });
    expect(formatNumerologyNumber(11)).toBe("11");
    expect(formatNumerologyNumber(null)).toBe("Not available");
    expect(getNumberMeaning(7)).toMatch(/quiet focus/i);
    expect(getNumberMeaning(null)).toMatch(/valid birth date/i);
  });
});
