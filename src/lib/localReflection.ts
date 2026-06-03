export const reflectionStorageKey = "astral-clock:reflection-notes:v1";

const maxReflectionHistory = 5;

export type LocalReflectionEntry = {
  text: string;
  recordedAt: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function normalizeReflectionText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function normalizeReflectionDraft(
  draft: Partial<LocalReflectionEntry>
): LocalReflectionEntry {
  return {
    text: normalizeReflectionText(draft.text),
    recordedAt:
      typeof draft.recordedAt === "string" && draft.recordedAt.length > 0
        ? draft.recordedAt
        : new Date().toISOString()
  };
}

export function createEmptyReflectionDraft(): LocalReflectionEntry {
  return {
    text: "",
    recordedAt: new Date().toISOString()
  };
}

export function loadReflectionNotes(
  storage: Storage = window.localStorage
): LocalReflectionEntry[] {
  const raw = storage.getItem(reflectionStorageKey);
  if (!raw) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed
      .map((candidate) => {
        if (!isRecord(candidate)) {
          return null;
        }

        const normalized = normalizeReflectionDraft(candidate as Partial<LocalReflectionEntry>);
        if (!normalized.text) {
          return null;
        }

        return normalized;
      })
      .filter((candidate): candidate is LocalReflectionEntry => candidate !== null);
  } catch {
    return [];
  }
}

export function loadLatestReflection(
  storage: Storage = window.localStorage
): LocalReflectionEntry | null {
  return loadReflectionNotes(storage)[0] ?? null;
}

export function saveReflection(
  draft: Partial<LocalReflectionEntry>,
  storage: Storage = window.localStorage
): LocalReflectionEntry[] {
  const normalizedDraft = normalizeReflectionDraft(draft);
  if (!normalizedDraft.text) {
    return loadReflectionNotes(storage);
  }

  const existingReflections = loadReflectionNotes(storage);
  const nextReflections = [normalizedDraft, ...existingReflections].slice(
    0,
    maxReflectionHistory
  );

  storage.setItem(reflectionStorageKey, JSON.stringify(nextReflections));
  return nextReflections;
}

export function clearReflections(storage: Storage = window.localStorage): void {
  storage.removeItem(reflectionStorageKey);
}
