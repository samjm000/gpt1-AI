import type { WeeklyCheckIn, WeightEntry } from '../types';

export const mockCheckIns: WeeklyCheckIn[] = [
  // Sarah Mitchell - consistent progress
  {
    id: 'c1-1', patientId: 'p1', date: '2026-01-17',
    currentWeightKg: 97.8, doseTakenThisWeek: true,
    appetiteControl: 3, nausea: 'mild', vomiting: 'none', constipation: 'none',
    diarrhoea: 'none', reflux: 'none', proteinIntake: 3, fluidIntake: 3,
    exerciseSessions: 2, mood: 4, energy: 3, adherence: 4,
    concernsOrQuestions: '',
  },
  {
    id: 'c1-2', patientId: 'p1', date: '2026-01-24',
    currentWeightKg: 97.0, doseTakenThisWeek: true,
    appetiteControl: 3, nausea: 'mild', vomiting: 'none', constipation: 'none',
    diarrhoea: 'none', reflux: 'none', proteinIntake: 3, fluidIntake: 4,
    exerciseSessions: 3, mood: 4, energy: 4, adherence: 5,
    concernsOrQuestions: '',
  },
  {
    id: 'c1-3', patientId: 'p1', date: '2026-01-31',
    currentWeightKg: 96.1, doseTakenThisWeek: true,
    appetiteControl: 4, nausea: 'none', vomiting: 'none', constipation: 'none',
    diarrhoea: 'none', reflux: 'none', proteinIntake: 4, fluidIntake: 4,
    exerciseSessions: 3, mood: 4, energy: 4, adherence: 5,
    concernsOrQuestions: '',
  },
  {
    id: 'c1-4', patientId: 'p1', date: '2026-02-07',
    currentWeightKg: 95.3, doseTakenThisWeek: true,
    appetiteControl: 4, nausea: 'none', vomiting: 'none', constipation: 'mild',
    diarrhoea: 'none', reflux: 'none', proteinIntake: 4, fluidIntake: 4,
    exerciseSessions: 4, mood: 5, energy: 4, adherence: 5,
    concernsOrQuestions: '',
  },
  {
    id: 'c1-5', patientId: 'p1', date: '2026-02-14',
    currentWeightKg: 94.5, doseTakenThisWeek: true,
    appetiteControl: 4, nausea: 'none', vomiting: 'none', constipation: 'none',
    diarrhoea: 'none', reflux: 'none', proteinIntake: 4, fluidIntake: 5,
    exerciseSessions: 3, mood: 5, energy: 5, adherence: 5,
    concernsOrQuestions: '',
  },
  {
    id: 'c1-6', patientId: 'p1', date: '2026-02-21',
    currentWeightKg: 93.8, doseTakenThisWeek: true,
    appetiteControl: 5, nausea: 'none', vomiting: 'none', constipation: 'none',
    diarrhoea: 'none', reflux: 'none', proteinIntake: 4, fluidIntake: 5,
    exerciseSessions: 4, mood: 5, energy: 5, adherence: 5,
    concernsOrQuestions: '',
  },
  {
    id: 'c1-7', patientId: 'p1', date: '2026-02-28',
    currentWeightKg: 93.0, doseTakenThisWeek: true,
    appetiteControl: 4, nausea: 'none', vomiting: 'none', constipation: 'none',
    diarrhoea: 'none', reflux: 'none', proteinIntake: 4, fluidIntake: 4,
    exerciseSessions: 3, mood: 4, energy: 4, adherence: 5,
    concernsOrQuestions: '',
  },
  {
    id: 'c1-8', patientId: 'p1', date: '2026-03-07',
    currentWeightKg: 92.3, doseTakenThisWeek: true,
    appetiteControl: 4, nausea: 'none', vomiting: 'none', constipation: 'none',
    diarrhoea: 'none', reflux: 'none', proteinIntake: 5, fluidIntake: 4,
    exerciseSessions: 4, mood: 5, energy: 5, adherence: 5,
    concernsOrQuestions: '',
  },
  {
    id: 'c1-9', patientId: 'p1', date: '2026-03-14',
    currentWeightKg: 91.5, doseTakenThisWeek: true,
    appetiteControl: 5, nausea: 'none', vomiting: 'none', constipation: 'none',
    diarrhoea: 'none', reflux: 'none', proteinIntake: 5, fluidIntake: 5,
    exerciseSessions: 4, mood: 5, energy: 5, adherence: 5,
    concernsOrQuestions: '',
  },
  {
    id: 'c1-10', patientId: 'p1', date: '2026-03-21',
    currentWeightKg: 90.8, doseTakenThisWeek: true,
    appetiteControl: 5, nausea: 'none', vomiting: 'none', constipation: 'none',
    diarrhoea: 'none', reflux: 'none', proteinIntake: 5, fluidIntake: 5,
    exerciseSessions: 5, mood: 5, energy: 5, adherence: 5,
    concernsOrQuestions: '',
  },
  {
    id: 'c1-11', patientId: 'p1', date: '2026-03-28',
    currentWeightKg: 90.1, doseTakenThisWeek: true,
    appetiteControl: 5, nausea: 'none', vomiting: 'none', constipation: 'none',
    diarrhoea: 'none', reflux: 'none', proteinIntake: 5, fluidIntake: 5,
    exerciseSessions: 4, mood: 5, energy: 5, adherence: 5,
    concernsOrQuestions: '',
  },
  {
    id: 'c1-12', patientId: 'p1', date: '2026-04-04',
    currentWeightKg: 89.6, doseTakenThisWeek: true,
    appetiteControl: 5, nausea: 'none', vomiting: 'none', constipation: 'none',
    diarrhoea: 'none', reflux: 'none', proteinIntake: 5, fluidIntake: 5,
    exerciseSessions: 4, mood: 5, energy: 5, adherence: 5,
    concernsOrQuestions: 'Feeling great, wondering when dose review is.',
  },
  {
    id: 'c1-13', patientId: 'p1', date: '2026-04-14',
    currentWeightKg: 89.2, doseTakenThisWeek: true,
    appetiteControl: 5, nausea: 'none', vomiting: 'none', constipation: 'none',
    diarrhoea: 'none', reflux: 'none', proteinIntake: 5, fluidIntake: 5,
    exerciseSessions: 5, mood: 5, energy: 5, adherence: 5,
    concernsOrQuestions: '',
  },

  // David Okonkwo - struggling
  {
    id: 'c4-1', patientId: 'p4', date: '2026-03-08',
    currentWeightKg: 104.8, doseTakenThisWeek: true,
    appetiteControl: 2, nausea: 'severe', vomiting: 'moderate', constipation: 'none',
    diarrhoea: 'mild', reflux: 'moderate', proteinIntake: 2, fluidIntake: 2,
    exerciseSessions: 0, mood: 2, energy: 2, adherence: 3,
    concernsOrQuestions: 'Nausea is really bad. Struggling to eat enough.',
  },
  {
    id: 'c4-2', patientId: 'p4', date: '2026-03-15',
    currentWeightKg: 104.2, doseTakenThisWeek: true,
    appetiteControl: 2, nausea: 'severe', vomiting: 'severe', constipation: 'none',
    diarrhoea: 'moderate', reflux: 'moderate', proteinIntake: 1, fluidIntake: 2,
    exerciseSessions: 0, mood: 2, energy: 1, adherence: 2,
    concernsOrQuestions: 'Vomiting most days. Very tired. Not sure I can continue.',
  },
  {
    id: 'c4-3', patientId: 'p4', date: '2026-03-22',
    currentWeightKg: 103.8, doseTakenThisWeek: false,
    appetiteControl: 3, nausea: 'moderate', vomiting: 'mild', constipation: 'none',
    diarrhoea: 'mild', reflux: 'mild', proteinIntake: 2, fluidIntake: 3,
    exerciseSessions: 1, mood: 3, energy: 2, adherence: 2,
    concernsOrQuestions: 'Skipped dose this week as was too unwell. Side effects improving slightly.',
  },
  {
    id: 'c4-4', patientId: 'p4', date: '2026-04-01',
    currentWeightKg: 103.5, doseTakenThisWeek: false,
    appetiteControl: 3, nausea: 'moderate', vomiting: 'mild', constipation: 'none',
    diarrhoea: 'none', reflux: 'mild', proteinIntake: 3, fluidIntake: 3,
    exerciseSessions: 1, mood: 3, energy: 2, adherence: 2,
    concernsOrQuestions: 'Still not taking medication. Would like to discuss options.',
  },

  // Priya Sharma - good progress
  {
    id: 'c3-1', patientId: 'p3', date: '2026-03-01',
    currentWeightKg: 81.2, doseTakenThisWeek: true,
    appetiteControl: 4, nausea: 'none', vomiting: 'none', constipation: 'none',
    diarrhoea: 'none', reflux: 'none', proteinIntake: 4, fluidIntake: 4,
    exerciseSessions: 3, mood: 4, energy: 4, adherence: 5,
    concernsOrQuestions: '',
  },
  {
    id: 'c3-2', patientId: 'p3', date: '2026-03-08',
    currentWeightKg: 80.4, doseTakenThisWeek: true,
    appetiteControl: 4, nausea: 'none', vomiting: 'none', constipation: 'mild',
    diarrhoea: 'none', reflux: 'none', proteinIntake: 4, fluidIntake: 4,
    exerciseSessions: 4, mood: 5, energy: 4, adherence: 5,
    concernsOrQuestions: '',
  },
  {
    id: 'c3-3', patientId: 'p3', date: '2026-03-15',
    currentWeightKg: 79.6, doseTakenThisWeek: true,
    appetiteControl: 4, nausea: 'none', vomiting: 'none', constipation: 'none',
    diarrhoea: 'none', reflux: 'none', proteinIntake: 5, fluidIntake: 5,
    exerciseSessions: 4, mood: 5, energy: 5, adherence: 5,
    concernsOrQuestions: '',
  },
  {
    id: 'c3-4', patientId: 'p3', date: '2026-03-22',
    currentWeightKg: 78.9, doseTakenThisWeek: true,
    appetiteControl: 5, nausea: 'none', vomiting: 'none', constipation: 'none',
    diarrhoea: 'none', reflux: 'none', proteinIntake: 5, fluidIntake: 5,
    exerciseSessions: 5, mood: 5, energy: 5, adherence: 5,
    concernsOrQuestions: '',
  },
  {
    id: 'c3-5', patientId: 'p3', date: '2026-03-29',
    currentWeightKg: 78.1, doseTakenThisWeek: true,
    appetiteControl: 5, nausea: 'none', vomiting: 'none', constipation: 'none',
    diarrhoea: 'none', reflux: 'none', proteinIntake: 5, fluidIntake: 5,
    exerciseSessions: 4, mood: 5, energy: 5, adherence: 5,
    concernsOrQuestions: '',
  },
  {
    id: 'c3-6', patientId: 'p3', date: '2026-04-05',
    currentWeightKg: 77.5, doseTakenThisWeek: true,
    appetiteControl: 5, nausea: 'none', vomiting: 'none', constipation: 'none',
    diarrhoea: 'none', reflux: 'none', proteinIntake: 5, fluidIntake: 5,
    exerciseSessions: 5, mood: 5, energy: 5, adherence: 5,
    concernsOrQuestions: '',
  },
  {
    id: 'c3-7', patientId: 'p3', date: '2026-04-15',
    currentWeightKg: 76.8, doseTakenThisWeek: true,
    appetiteControl: 5, nausea: 'none', vomiting: 'none', constipation: 'none',
    diarrhoea: 'none', reflux: 'none', proteinIntake: 5, fluidIntake: 5,
    exerciseSessions: 5, mood: 5, energy: 5, adherence: 5,
    concernsOrQuestions: 'Feeling confident. Can we discuss next steps?',
  },
];

export function getPatientCheckIns(patientId: string): WeeklyCheckIn[] {
  return mockCheckIns
    .filter(c => c.patientId === patientId)
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function getPatientWeightHistory(patientId: string, startingWeight: number, enrolledDate: string): WeightEntry[] {
  const entries: WeightEntry[] = [{ date: enrolledDate, weight: startingWeight }];
  const checkIns = getPatientCheckIns(patientId);
  for (const c of checkIns) {
    entries.push({ date: c.date, weight: c.currentWeightKg });
  }
  return entries;
}

export function getLatestCheckIn(patientId: string): WeeklyCheckIn | undefined {
  const checkIns = getPatientCheckIns(patientId);
  return checkIns[checkIns.length - 1];
}
