import type { UserProfile } from "../types";
import {
  calculatePersonalDay,
  formatNumerologyNumber,
  type NumerologyNumber,
  getNumberMeaning
} from "./numerology";
import { decodeDateTime, getTimeInputFromDate } from "./timeDecoder";

type DayNightState = "day" | "night";

type NumberGuidance = {
  focus: string;
  reflection: string;
  action: string;
};

export type TodayDashboardReading = {
  greeting: string;
  dateLabel: string;
  timeLabel: string;
  dayNightState: DayNightState;
  dayNightLabel: string;
  dayNightDescription: string;
  timePatternLabel: string;
  timeDigitMeaning: string | null;
  personalDay: NumerologyNumber | null;
  personalDayLabel: string;
  personalDayMeaning: string;
  mainReading: string;
  reflection: string;
  action: string;
};

const dateFormatter = new Intl.DateTimeFormat(undefined, {
  weekday: "long",
  month: "long",
  day: "numeric"
});

const numberGuidance: Record<NumerologyNumber, NumberGuidance> = {
  1: {
    focus: "Personal day 1 favors a clean beginning.",
    reflection: "What single direction would make today feel simpler?",
    action: "Choose one task and do the first five minutes before checking anything else."
  },
  2: {
    focus: "Personal day 2 asks for patience and care.",
    reflection: "Where would listening soften the next step?",
    action: "Send one clear reply, confirmation, or thank-you that has been waiting."
  },
  3: {
    focus: "Personal day 3 gives expression a little room.",
    reflection: "What thought gets lighter when you name it plainly?",
    action: "Write one sentence, sketch one idea, or share one useful message."
  },
  4: {
    focus: "Personal day 4 supports steady structure.",
    reflection: "What small piece of order would make the day easier?",
    action: "Tidy one surface, list the next three steps, or finish one routine task."
  },
  5: {
    focus: "Personal day 5 needs flexible movement.",
    reflection: "Where can you leave enough space for the day to breathe?",
    action: "Take a short walk or adjust one plan that has become too rigid."
  },
  6: {
    focus: "Personal day 6 turns attention toward care.",
    reflection: "What close responsibility needs a kind, practical touch?",
    action: "Handle one home, health, or relationship task before it grows heavier."
  },
  7: {
    focus: "Personal day 7 favors quiet focus.",
    reflection: "What becomes clear when you stop trying to force the answer?",
    action: "Take ten quiet minutes before one important decision or response."
  },
  8: {
    focus: "Personal day 8 asks for purposeful effort.",
    reflection: "Which action has the clearest return for your energy?",
    action: "Pick the most useful task and give it one protected block of attention."
  },
  9: {
    focus: "Personal day 9 supports completion and release.",
    reflection: "What is ready to be finished, forgiven, or put down?",
    action: "Close one loop: archive, reply, finish, or remove something no longer needed."
  },
  11: {
    focus: "Personal day 11 heightens the signal beneath the noise.",
    reflection: "What quiet signal keeps returning?",
    action: "Turn one intuitive nudge into one grounded, ordinary next step."
  },
  22: {
    focus: "Personal day 22 favors patient building.",
    reflection: "What practical foundation would help the bigger idea hold?",
    action: "Improve one system, note, or plan that future-you will rely on."
  },
  33: {
    focus: "Personal day 33 asks for warm leadership without self-erasure.",
    reflection: "Where can you offer care while keeping your own rhythm intact?",
    action: "Do one generous thing with a clear boundary around your time."
  }
};

function getDayNightState(date: Date): DayNightState {
  const hour = date.getHours();
  return hour >= 6 && hour < 18 ? "day" : "night";
}

function getGreetingPeriod(date: Date): string {
  const hour = date.getHours();

  if (hour >= 5 && hour < 12) {
    return "morning";
  }

  if (hour >= 12 && hour < 17) {
    return "afternoon";
  }

  if (hour >= 17 && hour < 21) {
    return "evening";
  }

  return "night";
}

function getTimeCue(patternLabel: string, digitMeaning: string | null) {
  const meaning = digitMeaning ?? "a simple pause";

  if (patternLabel === "Mirror hour") {
    return `The mirrored time points to ${meaning}, so align your attention before you act.`;
  }

  if (patternLabel === "Reversed mirror") {
    return `The reversed time points to ${meaning}, so bring one inward cue into the practical world.`;
  }

  return `The current time is a quiet checkpoint for ${meaning}.`;
}

function getFallbackGuidance(): NumberGuidance {
  return {
    focus: "Today is ready for one small, steady step.",
    reflection: "What would make the next hour feel calmer and more honest?",
    action: "Choose one useful action you can complete in under ten minutes."
  };
}

export function getDailyReading(profile: UserProfile, date = new Date()) {
  const personalDay = calculatePersonalDay(profile.birthDate, date);
  const personalDayLabel = formatNumerologyNumber(personalDay);

  return {
    personalDay,
    personalDayLabel,
    reading: getNumberMeaning(personalDay),
    reflection: "What is the smallest aligned step available before the day gets loud?",
    action: "Take three quiet breaths, then write one sentence you can act on."
  };
}

export function getTodayDashboardReading(
  profile: UserProfile,
  date = new Date()
): TodayDashboardReading {
  const personalDay = calculatePersonalDay(profile.birthDate, date);
  const personalDayLabel = formatNumerologyNumber(personalDay);
  const guidance = personalDay ? numberGuidance[personalDay] : getFallbackGuidance();
  const timeReading = decodeDateTime(date);
  const dayNightState = getDayNightState(date);
  const displayName = profile.displayName.trim();
  const greetingPeriod = getGreetingPeriod(date);
  const greeting = displayName
    ? `Good ${greetingPeriod}, ${displayName}.`
    : `Good ${greetingPeriod}.`;

  return {
    greeting,
    dateLabel: dateFormatter.format(date),
    timeLabel: getTimeInputFromDate(date) ?? "--:--",
    dayNightState,
    dayNightLabel: dayNightState === "day" ? "Daylight mode" : "Night mode",
    dayNightDescription:
      dayNightState === "day"
        ? "A clear window for one grounded move."
        : "A quieter window for reflection and release.",
    timePatternLabel: timeReading.patternLabel,
    timeDigitMeaning: timeReading.digitMeaning,
    personalDay,
    personalDayLabel,
    personalDayMeaning: personalDay ? guidance.focus : getNumberMeaning(personalDay),
    mainReading: `${guidance.focus} ${getTimeCue(
      timeReading.patternLabel,
      timeReading.digitMeaning
    )}`,
    reflection: guidance.reflection,
    action: guidance.action
  };
}
