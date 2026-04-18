import { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Textarea } from '../ui/Textarea';
import { Stepper } from '../ui/Stepper';
import type { OnboardingData, RedFlagHistory } from '../../types';

const STEPS = [
  { label: 'Personal details' },
  { label: 'Weight & goals' },
  { label: 'Medication' },
  { label: 'Medical background' },
  { label: 'Consent' },
];

const initialData: OnboardingData = {
  fullName: '', email: '', phoneNumber: '', dateOfBirth: '', sex: '',
  heightCm: '', startingWeightKg: '', currentWeightKg: '', goalWeightKg: '',
  medicationName: '', dose: '', hasPreviousGlp1Use: null,
  sideEffects: '', allergies: '', significantMedicalHistory: '',
  redFlagHistory: {
    pancreatitis: false, gallstones: false, medullaryThyroidCancer: false,
    men2: false, severeGiDisease: false, pregnancyOrPlanning: false,
  },
  consentToContact: false,
};

type Errors = Partial<Record<keyof OnboardingData, string>>;

function validateStep(step: number, data: OnboardingData): Errors {
  const errors: Errors = {};
  if (step === 0) {
    if (!data.fullName.trim()) errors.fullName = 'Full name is required';
    if (!data.email.trim()) errors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Enter a valid email';
    if (!data.phoneNumber.trim()) errors.phoneNumber = 'Phone number is required';
    if (!data.dateOfBirth) errors.dateOfBirth = 'Date of birth is required';
    else {
      const age = (Date.now() - new Date(data.dateOfBirth).getTime()) / (365.25 * 24 * 3600 * 1000);
      if (age < 18) errors.dateOfBirth = 'You must be at least 18 years old';
      if (age > 120) errors.dateOfBirth = 'Please enter a valid date of birth';
    }
    if (!data.sex) errors.sex = 'Please select an option';
  }
  if (step === 1) {
    if (!data.heightCm) errors.heightCm = 'Height is required';
    else if (Number(data.heightCm) < 100 || Number(data.heightCm) > 250)
      errors.heightCm = 'Enter a height between 100 and 250 cm';
    if (!data.startingWeightKg) errors.startingWeightKg = 'Starting weight is required';
    else if (Number(data.startingWeightKg) < 30 || Number(data.startingWeightKg) > 350)
      errors.startingWeightKg = 'Enter a weight between 30 and 350 kg';
    if (!data.currentWeightKg) errors.currentWeightKg = 'Current weight is required';
    else if (Number(data.currentWeightKg) < 30 || Number(data.currentWeightKg) > 350)
      errors.currentWeightKg = 'Enter a weight between 30 and 350 kg';
    if (!data.goalWeightKg) errors.goalWeightKg = 'Goal weight is required';
    else if (Number(data.goalWeightKg) < 30 || Number(data.goalWeightKg) > 350)
      errors.goalWeightKg = 'Enter a weight between 30 and 350 kg';
  }
  if (step === 2) {
    if (!data.medicationName) errors.medicationName = 'Please select a medication';
    if (!data.dose.trim()) errors.dose = 'Dose is required';
  }
  if (step === 4) {
    if (!data.consentToContact)
      errors.consentToContact = 'You must consent to continue';
  }
  return errors;
}

export function OnboardingForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<OnboardingData>(initialData);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function update<K extends keyof OnboardingData>(field: K, value: OnboardingData[K]) {
    setData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  }

  function updateRedFlag(field: keyof RedFlagHistory, value: boolean) {
    setData(prev => ({
      ...prev,
      redFlagHistory: { ...prev.redFlagHistory, [field]: value },
    }));
  }

  function handleNext() {
    const stepErrors = validateStep(step, data);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      setSubmitted(true);
    }
  }

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto text-center py-16">
        <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-teal-600" />
        </div>
        <h2 className="text-2xl font-semibold text-slate-900 mb-3">You're all set, {data.fullName.split(' ')[0]}!</h2>
        <p className="text-slate-600 mb-2">
          Your onboarding information has been submitted successfully.
        </p>
        <p className="text-sm text-slate-500 mb-8">
          A member of the care team will review your details and be in touch shortly. In the meantime, you can access your dashboard and submit your first weekly check-in.
        </p>
        <Button onClick={() => { setSubmitted(false); setStep(0); setData(initialData); }} variant="secondary">
          Start another enrolment
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-900">Patient onboarding</h1>
        <p className="text-slate-500 mt-1">Complete the form below to enrol in the GLP-1 weight management programme.</p>
      </div>

      <Stepper steps={STEPS} currentStep={step} />

      <Card>
        {step === 0 && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold text-slate-900">Personal details</h2>
            <Input label="Full name" required value={data.fullName} onChange={e => update('fullName', e.target.value)} error={errors.fullName} placeholder="e.g. Jane Smith" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input label="Email" type="email" required value={data.email} onChange={e => update('email', e.target.value)} error={errors.email} placeholder="jane@example.com" />
              <Input label="Phone number" type="tel" required value={data.phoneNumber} onChange={e => update('phoneNumber', e.target.value)} error={errors.phoneNumber} placeholder="07700 900000" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input label="Date of birth" type="date" required value={data.dateOfBirth} onChange={e => update('dateOfBirth', e.target.value)} error={errors.dateOfBirth} />
              <Select
                label="Sex"
                required
                value={data.sex}
                onChange={e => update('sex', e.target.value as OnboardingData['sex'])}
                error={errors.sex}
                options={[
                  { value: 'Male', label: 'Male' },
                  { value: 'Female', label: 'Female' },
                  { value: 'Other', label: 'Other' },
                  { value: 'Prefer not to say', label: 'Prefer not to say' },
                ]}
              />
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold text-slate-900">Weight and goals</h2>
            <Input label="Height" type="number" required value={data.heightCm} onChange={e => update('heightCm', e.target.value ? Number(e.target.value) : '')} error={errors.heightCm} hint="In centimetres" placeholder="170" min={100} max={250} />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <Input label="Starting weight" type="number" required value={data.startingWeightKg} onChange={e => update('startingWeightKg', e.target.value ? Number(e.target.value) : '')} error={errors.startingWeightKg} hint="kg" placeholder="95" min={30} max={350} step="0.1" />
              <Input label="Current weight" type="number" required value={data.currentWeightKg} onChange={e => update('currentWeightKg', e.target.value ? Number(e.target.value) : '')} error={errors.currentWeightKg} hint="kg" placeholder="92" min={30} max={350} step="0.1" />
              <Input label="Goal weight" type="number" required value={data.goalWeightKg} onChange={e => update('goalWeightKg', e.target.value ? Number(e.target.value) : '')} error={errors.goalWeightKg} hint="kg" placeholder="75" min={30} max={350} step="0.1" />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold text-slate-900">Medication</h2>
            <Select
              label="Medication"
              required
              value={data.medicationName}
              onChange={e => update('medicationName', e.target.value as OnboardingData['medicationName'])}
              error={errors.medicationName}
              options={[
                { value: 'Semaglutide', label: 'Semaglutide (e.g. Ozempic, Wegovy)' },
                { value: 'Tirzepatide', label: 'Tirzepatide (e.g. Mounjaro)' },
                { value: 'Liraglutide', label: 'Liraglutide (e.g. Saxenda)' },
                { value: 'Other', label: 'Other' },
              ]}
            />
            <Input label="Current dose" required value={data.dose} onChange={e => update('dose', e.target.value)} error={errors.dose} placeholder="e.g. 0.5mg" />
            <fieldset>
              <legend className="block text-sm font-medium text-slate-700 mb-2">
                Have you used a GLP-1 medication before?
              </legend>
              <div className="flex gap-3">
                {[
                  { value: true, label: 'Yes' },
                  { value: false, label: 'No' },
                ].map(opt => (
                  <button
                    key={String(opt.value)}
                    type="button"
                    onClick={() => update('hasPreviousGlp1Use', opt.value)}
                    className={`flex-1 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                      data.hasPreviousGlp1Use === opt.value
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
        )}

        {step === 3 && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold text-slate-900">Medical background</h2>
            <Textarea label="Known side effects" value={data.sideEffects} onChange={e => update('sideEffects', e.target.value)} placeholder="List any side effects you've experienced" />
            <Textarea label="Allergies" value={data.allergies} onChange={e => update('allergies', e.target.value)} placeholder="List any known allergies" />
            <Textarea label="Significant medical history" value={data.significantMedicalHistory} onChange={e => update('significantMedicalHistory', e.target.value)} placeholder="e.g. Type 2 diabetes, hypertension" />

            <fieldset>
              <legend className="block text-sm font-medium text-slate-700 mb-1">
                Red flag history
              </legend>
              <p className="text-sm text-slate-500 mb-3">
                Please indicate if you have a history of any of the following. This information helps the care team review your suitability.
              </p>
              <div className="space-y-2.5">
                {([
                  ['pancreatitis', 'Pancreatitis'],
                  ['gallstones', 'Gallstones'],
                  ['medullaryThyroidCancer', 'Medullary thyroid cancer (personal or family)'],
                  ['men2', 'MEN2 syndrome (personal or family)'],
                  ['severeGiDisease', 'Severe gastrointestinal disease'],
                  ['pregnancyOrPlanning', 'Currently pregnant or planning pregnancy'],
                ] as [keyof RedFlagHistory, string][]).map(([key, label]) => (
                  <label key={key} className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={data.redFlagHistory[key]}
                      onChange={e => updateRedFlag(key, e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                    />
                    <span className="text-sm text-slate-700">{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold text-slate-900">Consent</h2>
            <div className="bg-slate-50 rounded-lg p-4 text-sm text-slate-600 space-y-3">
              <p>
                By submitting this form, you confirm that the information provided is accurate to the best of your knowledge.
              </p>
              <p>
                You understand that this programme provides weight management support and coaching. It does not replace advice from your GP or specialist. All clinical decisions are made by qualified clinicians.
              </p>
              <p>
                Your data will be handled in accordance with our privacy policy and relevant data protection regulations.
              </p>
            </div>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={data.consentToContact}
                onChange={e => update('consentToContact', e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
              />
              <span className="text-sm text-slate-700">
                I consent to being contacted by the care team regarding my participation in this programme.
              </span>
            </label>
            {errors.consentToContact && (
              <p className="text-sm text-rose-600" role="alert">{errors.consentToContact}</p>
            )}
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-8 pt-6 border-t border-slate-100">
          <Button
            variant="ghost"
            onClick={() => { setErrors({}); setStep(step - 1); }}
            disabled={step === 0}
          >
            Back
          </Button>
          <Button onClick={handleNext}>
            {step === STEPS.length - 1 ? 'Submit enrolment' : 'Continue'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
