import { PERIOD_LABELS } from "../../utils/constants";

export default function PeriodPicker({ value, onChange }) {
  return (
    <fieldset>
      <legend className="mb-1 block text-sm font-semibold text-gray-700">
        الفترة
      </legend>
      <div className="grid grid-cols-2 gap-3">
        {Object.entries(PERIOD_LABELS).map(([key, label]) => {
          const id = Number(key);
          const selected = value === id;

          return (
            <label
              key={id}
              className={`cursor-pointer rounded-lg border px-4 py-2.5 text-center text-sm font-semibold transition-colors focus-within:ring-2 focus-within:ring-primary-300 ${
                selected
                  ? "border-primary-500 bg-primary-50 text-primary-700"
                  : "border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
            >
              <input
                type="radio"
                name="period"
                value={id}
                checked={selected}
                onChange={() => onChange(id)}
                className="sr-only"
              />
              {label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
