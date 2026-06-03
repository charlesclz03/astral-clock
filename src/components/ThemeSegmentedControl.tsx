import type { ThemePreference } from "../types";
import { useId } from "react";

const themeOptions: Array<{ value: ThemePreference; label: string }> = [
  { value: "auto", label: "Auto" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" }
];

type ThemeSegmentedControlProps = {
  value: ThemePreference;
  onChange: (value: ThemePreference) => void;
  legend?: string;
};

export function ThemeSegmentedControl({
  value,
  onChange,
  legend = "Theme"
}: ThemeSegmentedControlProps) {
  const baseId = useId();

  return (
    <fieldset className="segmented-field">
      <legend>{legend}</legend>
      <div className="segmented-control">
        {themeOptions.map((option) => (
          <label
            className={`theme-segment-option ${
              option.value === value ? "is-selected" : ""
            }`}
            htmlFor={`${baseId}-${option.value}`}
            key={option.value}
          >
            <input
              id={`${baseId}-${option.value}`}
              checked={option.value === value}
              name="theme"
              onChange={() => onChange(option.value)}
              aria-label={option.label}
              type="radio"
              value={option.value}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
