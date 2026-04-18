import type { Severity } from '../../types';

interface SeveritySelectorProps {
  label: string;
  value: Severity;
  onChange: (value: Severity) => void;
}

const options: { value: Severity; label: string }[] = [
  { value: 'none', label: 'None' },
  { value: 'mild', label: 'Mild' },
  { value: 'moderate', label: 'Moderate' },
  { value: 'severe', label: 'Severe' },
];

const colorClasses: Record<Severity, string> = {
  none: 'bg-brand-600 text-white border-brand-600',
  mild: 'bg-amber-500 text-white border-amber-500',
  moderate: 'bg-amber-600 text-white border-amber-600',
  severe: 'bg-rose-600 text-white border-rose-600',
};

export function SeveritySelector({ label, value, onChange }: SeveritySelectorProps) {
  return (
    <fieldset>
      <legend className="block text-sm font-medium text-slate-700 mb-2">{label}</legend>
      <div className="flex gap-1.5">
        {options.map(opt => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`flex-1 px-2 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              value === opt.value
                ? colorClasses[opt.value]
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
