import { useState } from 'react';
import { AlertTriangle, Heart } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { SeveritySelector } from '../ui/SeveritySelector';
import { RatingSelector } from '../ui/RatingSelector';
import type { CheckInData, Severity, Rating } from '../../types';

const initialData: CheckInData = {
  currentWeightKg: '',
  doseTakenThisWeek: null,
  appetiteControl: 3 as Rating,
  nausea: 'none',
  vomiting: 'none',
  constipation: 'none',
  diarrhoea: 'none',
  reflux: 'none',
  proteinIntake: 3 as Rating,
  fluidIntake: 3 as Rating,
  exerciseSessions: 0,
  mood: 3 as Rating,
  energy: 3 as Rating,
  adherence: 3 as Rating,
  concernsOrQuestions: '',
};

function hasSevereSideEffects(data: CheckInData): boolean {
  return (
    data.vomiting === 'severe' ||
    data.nausea === 'severe' ||
    data.diarrhoea === 'severe' ||
    data.constipation === 'severe' ||
    data.reflux === 'severe'
  );
}

function hasMultipleModerate(data: CheckInData): boolean {
  const moderateOrWorse = (s: Severity) => s === 'moderate' || s === 'severe';
  const count = [data.nausea, data.vomiting, data.constipation, data.diarrhoea, data.reflux].filter(moderateOrWorse).length;
  return count >= 2;
}

export function CheckInForm() {
  const [data, setData] = useState<CheckInData>(initialData);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ currentWeightKg?: string }>({});

  function update<K extends keyof CheckInData>(field: K, value: CheckInData[K]) {
    setData(prev => ({ ...prev, [field]: value }));
    if (field === 'currentWeightKg' && errors.currentWeightKg) {
      setErrors({});
    }
  }

  function handleSubmit() {
    if (!data.currentWeightKg || Number(data.currentWeightKg) < 30 || Number(data.currentWeightKg) > 350) {
      setErrors({ currentWeightKg: 'Please enter a valid weight (30-350 kg)' });
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    const showWarning = hasSevereSideEffects(data);
    return (
      <div className="max-w-lg mx-auto text-center py-16">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${showWarning ? 'bg-amber-100' : 'bg-teal-100'}`}>
          {showWarning ? <AlertTriangle className="w-8 h-8 text-amber-600" /> : <Heart className="w-8 h-8 text-teal-600" />}
        </div>
        <h2 className="text-2xl font-semibold text-slate-900 mb-3">Check-in submitted</h2>
        {showWarning ? (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6 text-left">
            <p className="text-sm font-medium text-amber-800 mb-1">Severe side effects reported</p>
            <p className="text-sm text-amber-700">
              Your care team has been notified about the side effects you're experiencing. If symptoms are causing significant distress, please contact your clinician directly.
            </p>
          </div>
        ) : (
          <p className="text-slate-600 mb-2">
            Great work staying on track. Your responses have been recorded and your care team can review them.
          </p>
        )}
        <p className="text-sm text-slate-500 mb-8">
          Your next check-in is due in 7 days. Keep going — consistency is what makes the difference.
        </p>
        <Button onClick={() => { setSubmitted(false); setData(initialData); setErrors({}); }} variant="secondary">
          Submit another check-in
        </Button>
      </div>
    );
  }

  const severeWarning = hasSevereSideEffects(data);
  const multipleModerate = hasMultipleModerate(data);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-900">Weekly check-in</h1>
        <p className="text-slate-500 mt-1">Take a minute to log how your week went. This helps your care team support you better.</p>
      </div>

      <div className="space-y-6">
        {/* Weight & dose */}
        <Card>
          <h2 className="text-lg font-semibold text-slate-900 mb-5">Weight and medication</h2>
          <div className="space-y-5">
            <Input
              label="Current weight"
              type="number"
              required
              value={data.currentWeightKg}
              onChange={e => update('currentWeightKg', e.target.value ? Number(e.target.value) : '')}
              error={errors.currentWeightKg}
              hint="kg"
              placeholder="e.g. 88.5"
              min={30}
              max={350}
              step="0.1"
            />
            <fieldset>
              <legend className="block text-sm font-medium text-slate-700 mb-2">
                Did you take your dose this week?
              </legend>
              <div className="flex gap-3">
                {[
                  { value: true, label: 'Yes' },
                  { value: false, label: 'No' },
                ].map(opt => (
                  <button
                    key={String(opt.value)}
                    type="button"
                    onClick={() => update('doseTakenThisWeek', opt.value)}
                    className={`flex-1 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                      data.doseTakenThisWeek === opt.value
                        ? 'bg-brand-600 text-white border-brand-600'
                        : 'border-slate-300 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        </Card>

        {/* Side effects */}
        <Card>
          <h2 className="text-lg font-semibold text-slate-900 mb-5">Side effects</h2>
          <div className="space-y-4">
            <SeveritySelector label="Nausea" value={data.nausea} onChange={v => update('nausea', v)} />
            <SeveritySelector label="Vomiting" value={data.vomiting} onChange={v => update('vomiting', v)} />
            <SeveritySelector label="Constipation" value={data.constipation} onChange={v => update('constipation', v)} />
            <SeveritySelector label="Diarrhoea" value={data.diarrhoea} onChange={v => update('diarrhoea', v)} />
            <SeveritySelector label="Reflux" value={data.reflux} onChange={v => update('reflux', v)} />
          </div>
          {severeWarning && (
            <div className="mt-4 bg-rose-50 border border-rose-200 rounded-lg p-4">
              <p className="text-sm font-medium text-rose-800">Severe side effects detected</p>
              <p className="text-sm text-rose-700 mt-1">
                Please contact your clinician if these symptoms are causing significant discomfort or affecting your ability to eat and drink.
              </p>
            </div>
          )}
          {!severeWarning && multipleModerate && (
            <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg p-4">
              <p className="text-sm font-medium text-amber-800">Multiple moderate side effects</p>
              <p className="text-sm text-amber-700 mt-1">
                Your care team will review these at your next appointment. Reach out sooner if they worsen.
              </p>
            </div>
          )}
        </Card>

        {/* Lifestyle */}
        <Card>
          <h2 className="text-lg font-semibold text-slate-900 mb-5">Lifestyle</h2>
          <div className="space-y-5">
            <RatingSelector label="Appetite control" value={data.appetiteControl} onChange={v => update('appetiteControl', v)} lowLabel="Very hungry" highLabel="Fully controlled" />
            <RatingSelector label="Protein intake" value={data.proteinIntake} onChange={v => update('proteinIntake', v)} lowLabel="Very low" highLabel="Meeting targets" />
            <RatingSelector label="Fluid intake" value={data.fluidIntake} onChange={v => update('fluidIntake', v)} lowLabel="Very low" highLabel="Well hydrated" />
            <div>
              <label htmlFor="exercise" className="block text-sm font-medium text-slate-700 mb-1.5">
                Exercise sessions this week
              </label>
              <input
                id="exercise"
                type="range"
                min={0}
                max={7}
                value={data.exerciseSessions}
                onChange={e => update('exerciseSessions', Number(e.target.value))}
                className="w-full accent-brand-600"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>0</span>
                <span className="text-sm font-medium text-slate-700">{data.exerciseSessions} sessions</span>
                <span>7</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Wellbeing */}
        <Card>
          <h2 className="text-lg font-semibold text-slate-900 mb-5">Wellbeing</h2>
          <div className="space-y-5">
            <RatingSelector label="Mood" value={data.mood} onChange={v => update('mood', v)} lowLabel="Very low" highLabel="Very positive" />
            <RatingSelector label="Energy" value={data.energy} onChange={v => update('energy', v)} lowLabel="Very low" highLabel="Very high" />
            <RatingSelector label="Overall adherence" value={data.adherence} onChange={v => update('adherence', v)} lowLabel="Not following plan" highLabel="Fully on track" />
          </div>
        </Card>

        {/* Questions */}
        <Card>
          <Textarea
            label="Concerns or questions"
            value={data.concernsOrQuestions}
            onChange={e => update('concernsOrQuestions', e.target.value)}
            placeholder="Anything you'd like to mention to your care team?"
            hint="Optional — your care team will read this at your next review."
          />
        </Card>

        <div className="flex justify-end pb-4">
          <Button size="lg" onClick={handleSubmit}>
            Submit check-in
          </Button>
        </div>
      </div>
    </div>
  );
}
