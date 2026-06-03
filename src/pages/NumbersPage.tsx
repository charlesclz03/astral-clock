import { Hash } from "lucide-react";
import {
  formatNumerologyNumber,
  getNumberMeaning,
  getNumerologySnapshot,
  type NumerologyNumber
} from "../lib/numerology";
import type { UserProfile } from "../types";

type NumbersPageProps = {
  now: Date;
  profile: UserProfile;
};

type NumberCardProps = {
  label: string;
  value: NumerologyNumber | null;
  description: string;
};

function NumberCard({ label, value, description }: NumberCardProps) {
  return (
    <section className="number-card">
      <span>{label}</span>
      <strong>{formatNumerologyNumber(value)}</strong>
      <p>{description}</p>
      <p className="number-card__meaning">{getNumberMeaning(value)}</p>
    </section>
  );
}

export function NumbersPage({ now, profile }: NumbersPageProps) {
  const { lifePath, personalYear, personalDay } = getNumerologySnapshot(
    profile.birthDate,
    now
  );

  return (
    <div className="page-stack">
      <section className="reading-panel">
        <div className="section-heading">
          <Hash aria-hidden="true" size={19} />
          <h2>Your number map</h2>
        </div>
        <p>
          These values are calculated from your birth date and today&apos;s
          date. They are meant as simple reflection cues, not predictions.
        </p>
      </section>

      <NumberCard
        description="Your life path comes from the digits in your birth date, so it stays the same over time."
        label="Life path"
        value={lifePath}
      />

      <NumberCard
        description="Your personal year combines your birth month and day with the current year."
        label="Personal year"
        value={personalYear}
      />

      <NumberCard
        description="Your personal day combines your personal year with the current month and day."
        label="Personal day"
        value={personalDay}
      />
    </div>
  );
}
