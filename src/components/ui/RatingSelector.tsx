import type { Rating } from '../../types';

interface RatingSelectorProps {
  label: string;
  value: Rating;
  onChange: (value: Rating) => void;
  lowLabel?: string;
  highLabel?: string;
}

export function RatingSelector({ label, value, onChange, lowLabel = 'Poor', highLabel = 'Excellent' }: RatingSelectorProps) {
  return (
    <fieldset>
      <legend className="block text-sm font-medium text-slate-700 mb-2">{label}</legend>
      <div className="flex gap-1.5">
        {([1, 2, 3, 4, 5] as Rating[]).map(r => (
          <button
            key={r}
            type="button"
            onClick={() => onChange(r)}
            className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors ${
              value === r
                ? 'bg-brand-600 text-white border-brand-600'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {r}
          </button>
        ))}
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-xs text-slate-400">{lowLabel}</span>
        <span className="text-xs text-slate-400">{highLabel}</span>
      </div>
    </fieldset>
  );
}
