import { beforeEach, describe, expect, it } from "vitest";
import {
  clearReflections,
  loadLatestReflection,
  loadReflectionNotes,
  reflectionStorageKey,
  saveReflection
} from "./localReflection";

describe("local reflection storage", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("stores trimmed reflections in local history with a cap", () => {
    const first = saveReflection({ text: "  Morning cue  " });
    const second = saveReflection({ text: "Evening cue" });

    expect(first).toHaveLength(1);
    expect(first[0].text).toBe("Morning cue");
    expect(second).toHaveLength(2);
    expect(second[0].text).toBe("Evening cue");
  });

  it("keeps only the latest local reflections", () => {
    let history: ReturnType<typeof saveReflection> = [];

    for (let index = 1; index <= 6; index += 1) {
      history = saveReflection({ text: `Reflection ${index}` });
    }

    expect(history).toHaveLength(5);
    expect(history[0].text).toBe("Reflection 6");
    expect(loadLatestReflection()?.text).toBe("Reflection 6");
  });

  it("ignores malformed stored values and clears invalid entries", () => {
    window.localStorage.setItem(
      reflectionStorageKey,
      JSON.stringify([{ recordedAt: 123, text: 123 }, "bad entry"])
    );

    expect(loadReflectionNotes()).toEqual([]);
    expect(loadLatestReflection()).toBeNull();
  });

  it("clears local reflection notes", () => {
    saveReflection({ text: "For a fresh morning." });
    clearReflections();
    expect(window.localStorage.getItem(reflectionStorageKey)).toBeNull();
  });
});
