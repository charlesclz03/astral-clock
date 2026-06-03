export type NumerologyNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 11 | 22 | 33;

type DateParts = {
  year: number;
  month: number;
  day: number;
};

export type NumerologySnapshot = {
  lifePath: NumerologyNumber | null;
  personalYear: NumerologyNumber | null;
  personalDay: NumerologyNumber | null;
};

const masterNumbers = new Set([11, 22, 33]);

const numberMeanings: Record<NumerologyNumber, string> = {
  1: "Begin simply. Choose one clear direction and take the first step.",
  2: "Move with care. Cooperation and patience can make the day easier.",
  3: "Give expression a little room. A message, idea, or small creative act may help.",
  4: "Ground the day in structure. One steady routine can carry more than a rush.",
  5: "Leave space for movement. A flexible plan will serve you better than a rigid one.",
  6: "Tend what matters close to home. Care, repair, and responsibility are the theme.",
  7: "Make room for quiet focus. Reflection can clarify what effort alone cannot.",
  8: "Use your energy with purpose. Choose the action with the clearest return.",
  9: "Complete what is ready to close. Let the day make a little more space.",
  11: "Notice the signal beneath the noise, then turn it into one grounded action.",
  22: "Build patiently. A large idea becomes useful through one practical next step.",
  33: "Lead with warmth while keeping your own energy steady."
};

export function reduceToNumerologyNumber(value: number): NumerologyNumber | null {
  if (!Number.isFinite(value)) {
    return null;
  }

  let result = Math.abs(Math.trunc(value));

  if (result === 0) {
    return null;
  }

  while (result > 9 && !masterNumbers.has(result)) {
    result = String(result)
      .split("")
      .reduce((sum, digit) => sum + Number(digit), 0);
  }

  return result as NumerologyNumber;
}

function sumDigits(value: number | string): number {
  return String(value)
    .replace(/\D/g, "")
    .split("")
    .reduce((sum, digit) => sum + Number(digit), 0);
}

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

export function parseBirthDate(value: string): DateParts | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  if (!match) {
    return null;
  }

  const [, yearValue, monthValue, dayValue] = match;
  const year = Number(yearValue);
  const month = Number(monthValue);
  const day = Number(dayValue);

  if (
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day) ||
    year < 1 ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > getDaysInMonth(year, month)
  ) {
    return null;
  }

  return { year, month, day };
}

function getDateParts(date: Date): DateParts | null {
  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate()
  };
}

export function calculateLifePath(birthDate: string): NumerologyNumber | null {
  const parsedBirthDate = parseBirthDate(birthDate);

  if (!parsedBirthDate) {
    return null;
  }

  const total =
    sumDigits(parsedBirthDate.year) +
    sumDigits(parsedBirthDate.month) +
    sumDigits(parsedBirthDate.day);

  return reduceToNumerologyNumber(total);
}

export function calculatePersonalYear(
  birthDate: string,
  date = new Date()
): NumerologyNumber | null {
  const parsedBirthDate = parseBirthDate(birthDate);
  const currentDate = getDateParts(date);

  if (!parsedBirthDate || !currentDate) {
    return null;
  }

  const birthMonthDayTotal =
    sumDigits(parsedBirthDate.month) + sumDigits(parsedBirthDate.day);
  const currentYearTotal = sumDigits(currentDate.year);

  return reduceToNumerologyNumber(birthMonthDayTotal + currentYearTotal);
}

export function calculatePersonalDay(
  birthDate: string,
  date = new Date()
): NumerologyNumber | null {
  const personalYear = calculatePersonalYear(birthDate, date);
  const currentDate = getDateParts(date);

  if (!personalYear || !currentDate) {
    return null;
  }

  return reduceToNumerologyNumber(
    personalYear + sumDigits(currentDate.month) + sumDigits(currentDate.day)
  );
}

export function getNumerologySnapshot(
  birthDate: string,
  date = new Date()
): NumerologySnapshot {
  return {
    lifePath: calculateLifePath(birthDate),
    personalYear: calculatePersonalYear(birthDate, date),
    personalDay: calculatePersonalDay(birthDate, date)
  };
}

export function formatNumerologyNumber(value: NumerologyNumber | null): string {
  return value ? String(value) : "Not available";
}

export function getNumberMeaning(value: NumerologyNumber | null): string {
  if (!value) {
    return "This number needs a valid birth date before Astral Clock can calculate it.";
  }

  return numberMeanings[value];
}
