export type TimePattern = "mirror" | "reversed-mirror" | "steady" | "invalid";

export type TimeDigitRoot = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type ParsedTime = {
  hour: number;
  minute: number;
  hourText: string;
  minuteText: string;
  normalized: string;
};

export type TimeInterpretation = {
  title: string;
  pattern: TimePattern;
  patternLabel: string;
  message: string;
  normalizedTime: string | null;
  digitRoot: TimeDigitRoot | null;
  digitMeaning: string | null;
  error: string | null;
};

const timePattern = /^\s*(\d{1,2}):(\d{2})\s*$/;

const digitRootMeanings: Record<TimeDigitRoot, string> = {
  0: "stillness",
  1: "a clean beginning",
  2: "balance and listening",
  3: "expression and lightness",
  4: "structure and steadiness",
  5: "movement and flexibility",
  6: "care and repair",
  7: "reflection and focus",
  8: "purposeful effort",
  9: "completion and release"
};

function padTimePart(value: number): string {
  return String(value).padStart(2, "0");
}

function sumDigits(value: string): number {
  return value
    .replace(/\D/g, "")
    .split("")
    .reduce((sum, digit) => sum + Number(digit), 0);
}

function reduceToDigitRoot(value: number): TimeDigitRoot {
  let result = Math.abs(Math.trunc(value));

  while (result > 9) {
    result = sumDigits(String(result));
  }

  return result as TimeDigitRoot;
}

export function parseTimeInput(value: string): ParsedTime | null {
  const match = timePattern.exec(value);

  if (!match) {
    return null;
  }

  const [, hourValue, minuteValue] = match;
  const hour = Number(hourValue);
  const minute = Number(minuteValue);

  if (
    !Number.isInteger(hour) ||
    !Number.isInteger(minute) ||
    hour < 0 ||
    hour > 23 ||
    minute < 0 ||
    minute > 59
  ) {
    return null;
  }

  const hourText = padTimePart(hour);
  const minuteText = padTimePart(minute);

  return {
    hour,
    minute,
    hourText,
    minuteText,
    normalized: `${hourText}:${minuteText}`
  };
}

export function normalizeTimeInput(value: string): string | null {
  return parseTimeInput(value)?.normalized ?? null;
}

export function isValidTimeInput(value: string): boolean {
  return parseTimeInput(value) !== null;
}

export function reduceTimeDigits(value: string | ParsedTime): TimeDigitRoot | null {
  const parsedTime = typeof value === "string" ? parseTimeInput(value) : value;

  if (!parsedTime) {
    return null;
  }

  return reduceToDigitRoot(sumDigits(parsedTime.normalized));
}

export function isMirrorHour(value: string | ParsedTime): boolean {
  const parsedTime = typeof value === "string" ? parseTimeInput(value) : value;

  if (!parsedTime) {
    return false;
  }

  return parsedTime.hourText === parsedTime.minuteText;
}

export function isReversedMirrorHour(value: string | ParsedTime): boolean {
  const parsedTime = typeof value === "string" ? parseTimeInput(value) : value;

  if (!parsedTime || isMirrorHour(parsedTime)) {
    return false;
  }

  return parsedTime.hourText.split("").reverse().join("") === parsedTime.minuteText;
}

export function getTimeInputFromDate(date: Date): string | null {
  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return `${padTimePart(date.getHours())}:${padTimePart(date.getMinutes())}`;
}

function buildMessage(pattern: TimePattern, digitRoot: TimeDigitRoot): string {
  const digitMeaning = digitRootMeanings[digitRoot];

  if (pattern === "mirror") {
    return `A mirror hour invites a pause: notice whether your attention and intention are facing the same way. The digit root points to ${digitMeaning}.`;
  }

  if (pattern === "reversed-mirror") {
    return `A reversed mirror suggests integration: bring an inward signal into one practical action. The digit root points to ${digitMeaning}.`;
  }

  return `No strong mirror pattern appears here. Treat this as a quiet checkpoint, with the digit root pointing to ${digitMeaning}.`;
}

export function decodeTime(value: string): TimeInterpretation {
  const parsedTime = parseTimeInput(value);

  if (!parsedTime) {
    const isEmpty = value.trim().length === 0;

    return {
      title: isEmpty ? "Enter a time to begin" : "That time is not quite clear",
      pattern: "invalid",
      patternLabel: isEmpty ? "Ready" : "Check the time",
      message: isEmpty
        ? "Use HH:MM format, such as 11:11 or 12:21."
        : "Enter a 24-hour time between 00:00 and 23:59.",
      normalizedTime: null,
      digitRoot: null,
      digitMeaning: null,
      error: isEmpty ? null : "Enter a time between 00:00 and 23:59."
    };
  }

  const digitRoot = reduceTimeDigits(parsedTime) ?? 0;
  const digitMeaning = digitRootMeanings[digitRoot];

  if (isMirrorHour(parsedTime)) {
    return {
      title: `${parsedTime.normalized} is a mirror hour`,
      pattern: "mirror",
      patternLabel: "Mirror hour",
      message: buildMessage("mirror", digitRoot),
      normalizedTime: parsedTime.normalized,
      digitRoot,
      digitMeaning,
      error: null
    };
  }

  if (isReversedMirrorHour(parsedTime)) {
    return {
      title: `${parsedTime.normalized} is a reversed mirror`,
      pattern: "reversed-mirror",
      patternLabel: "Reversed mirror",
      message: buildMessage("reversed-mirror", digitRoot),
      normalizedTime: parsedTime.normalized,
      digitRoot,
      digitMeaning,
      error: null
    };
  }

  return {
    title: `${parsedTime.normalized} is a steady time`,
    pattern: "steady",
    patternLabel: "Steady time",
    message: buildMessage("steady", digitRoot),
    normalizedTime: parsedTime.normalized,
    digitRoot,
    digitMeaning,
    error: null
  };
}

export function decodeDateTime(date: Date): TimeInterpretation {
  return decodeTime(getTimeInputFromDate(date) ?? "");
}
