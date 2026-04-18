export type MedicationName = 'Semaglutide' | 'Tirzepatide' | 'Liraglutide' | 'Other';
export type Sex = 'Male' | 'Female' | 'Other' | 'Prefer not to say';
export type Rating = 1 | 2 | 3 | 4 | 5;
export type Severity = 'none' | 'mild' | 'moderate' | 'severe';
export type AdherenceStatus = 'good' | 'partial' | 'poor';

export interface RedFlagHistory {
  pancreatitis: boolean;
  gallstones: boolean;
  medullaryThyroidCancer: boolean;
  men2: boolean;
  severeGiDisease: boolean;
  pregnancyOrPlanning: boolean;
}

export interface OnboardingData {
  fullName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  sex: Sex | '';
  heightCm: number | '';
  startingWeightKg: number | '';
  currentWeightKg: number | '';
  goalWeightKg: number | '';
  medicationName: MedicationName | '';
  dose: string;
  hasPreviousGlp1Use: boolean | null;
  sideEffects: string;
  allergies: string;
  significantMedicalHistory: string;
  redFlagHistory: RedFlagHistory;
  consentToContact: boolean;
}

export interface CheckInData {
  currentWeightKg: number | '';
  doseTakenThisWeek: boolean | null;
  appetiteControl: Rating;
  nausea: Severity;
  vomiting: Severity;
  constipation: Severity;
  diarrhoea: Severity;
  reflux: Severity;
  proteinIntake: Rating;
  fluidIntake: Rating;
  exerciseSessions: number;
  mood: Rating;
  energy: Rating;
  adherence: Rating;
  concernsOrQuestions: string;
}

export interface Patient {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  sex: Sex;
  heightCm: number;
  startingWeightKg: number;
  currentWeightKg: number;
  goalWeightKg: number;
  medicationName: MedicationName;
  dose: string;
  hasPreviousGlp1Use: boolean;
  sideEffects: string;
  allergies: string;
  significantMedicalHistory: string;
  redFlagHistory: RedFlagHistory;
  enrolledDate: string;
  lastCheckIn: string | null;
  adherenceStatus: AdherenceStatus;
  flagged: boolean;
  flagReasons: string[];
}

export interface WeeklyCheckIn {
  id: string;
  patientId: string;
  date: string;
  currentWeightKg: number;
  doseTakenThisWeek: boolean;
  appetiteControl: Rating;
  nausea: Severity;
  vomiting: Severity;
  constipation: Severity;
  diarrhoea: Severity;
  reflux: Severity;
  proteinIntake: Rating;
  fluidIntake: Rating;
  exerciseSessions: number;
  mood: Rating;
  energy: Rating;
  adherence: Rating;
  concernsOrQuestions: string;
}

export interface WeightEntry {
  date: string;
  weight: number;
}
