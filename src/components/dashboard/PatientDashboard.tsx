import { useNavigate } from 'react-router-dom';
import { TrendingDown, Scale, Target, Pill, Calendar, ClipboardCheck, ArrowRight } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Card, CardTitle, CardDescription } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { ProgressBar } from '../ui/ProgressBar';
import { mockPatients } from '../../data/mockPatients';
import { getPatientWeightHistory, getLatestCheckIn } from '../../data/mockCheckins';

// Use Sarah Mitchell as the logged-in patient
const patient = mockPatients[0];
const weightHistory = getPatientWeightHistory(patient.id, patient.startingWeightKg, patient.enrolledDate);
const latestCheckIn = getLatestCheckIn(patient.id);

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

export function PatientDashboard() {
  const navigate = useNavigate();

  const totalLost = patient.startingWeightKg - patient.currentWeightKg;
  const totalToLose = patient.startingWeightKg - patient.goalWeightKg;
  const progressPercent = (totalLost / totalToLose) * 100;
  const bmi = patient.currentWeightKg / Math.pow(patient.heightCm / 100, 2);

  const chartData = weightHistory.map(e => ({
    date: formatDate(e.date),
    weight: e.weight,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Welcome back, {patient.fullName.split(' ')[0]}
          </h1>
          <p className="text-slate-500 mt-1">Here's an overview of your progress so far.</p>
        </div>
        <Button onClick={() => navigate('/check-in')} className="sm:w-auto">
          <ClipboardCheck className="w-4 h-4" />
          Submit weekly check-in
        </Button>
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-brand-50 rounded-lg">
              <Scale className="w-5 h-5 text-brand-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Current weight</p>
              <p className="text-xl font-semibold text-slate-900">{patient.currentWeightKg} kg</p>
              <p className="text-xs text-slate-400 mt-0.5">BMI {bmi.toFixed(1)}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-teal-50 rounded-lg">
              <TrendingDown className="w-5 h-5 text-teal-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total lost</p>
              <p className="text-xl font-semibold text-teal-700">-{totalLost.toFixed(1)} kg</p>
              <p className="text-xs text-slate-400 mt-0.5">since {formatDate(patient.enrolledDate)}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-amber-50 rounded-lg">
              <Target className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Goal</p>
              <p className="text-xl font-semibold text-slate-900">{patient.goalWeightKg} kg</p>
              <p className="text-xs text-slate-400 mt-0.5">{(patient.currentWeightKg - patient.goalWeightKg).toFixed(1)} kg to go</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-brand-50 rounded-lg">
              <Pill className="w-5 h-5 text-brand-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Medication</p>
              <p className="text-xl font-semibold text-slate-900">{patient.dose}</p>
              <p className="text-xs text-slate-400 mt-0.5">{patient.medicationName}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Progress bar */}
      <Card>
        <div className="flex items-center justify-between mb-2">
          <CardTitle>Goal progress</CardTitle>
          <Badge variant="success">{Math.round(progressPercent)}% complete</Badge>
        </div>
        <ProgressBar value={progressPercent} color="teal" />
        <div className="flex justify-between text-xs text-slate-400 mt-2">
          <span>{patient.startingWeightKg} kg (start)</span>
          <span>{patient.goalWeightKg} kg (goal)</span>
        </div>
      </Card>

      {/* Weight chart */}
      <Card>
        <CardTitle>Weight trend</CardTitle>
        <CardDescription>Your weight over the past weeks</CardDescription>
        <div className="h-64 mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <YAxis domain={['auto', 'auto']} tick={{ fontSize: 12 }} stroke="#94a3b8" tickFormatter={v => `${v}`} />
              <Tooltip
                contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 13 }}
                formatter={(value) => [`${value} kg`, 'Weight']}
              />
              <ReferenceLine y={patient.goalWeightKg} stroke="#14b8a6" strokeDasharray="4 4" label={{ value: 'Goal', position: 'right', fill: '#14b8a6', fontSize: 12 }} />
              <Line type="monotone" dataKey="weight" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3, fill: '#3b82f6' }} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Recent check-in & next steps */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardTitle>Latest check-in</CardTitle>
          {latestCheckIn ? (
            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Calendar className="w-4 h-4" />
                {new Date(latestCheckIn.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-slate-500">Weight:</span> <span className="font-medium">{latestCheckIn.currentWeightKg} kg</span></div>
                <div><span className="text-slate-500">Dose taken:</span> <span className="font-medium">{latestCheckIn.doseTakenThisWeek ? 'Yes' : 'No'}</span></div>
                <div><span className="text-slate-500">Mood:</span> <span className="font-medium">{latestCheckIn.mood}/5</span></div>
                <div><span className="text-slate-500">Energy:</span> <span className="font-medium">{latestCheckIn.energy}/5</span></div>
                <div><span className="text-slate-500">Exercise:</span> <span className="font-medium">{latestCheckIn.exerciseSessions} sessions</span></div>
                <div><span className="text-slate-500">Adherence:</span> <span className="font-medium">{latestCheckIn.adherence}/5</span></div>
              </div>
              {latestCheckIn.concernsOrQuestions && (
                <div className="bg-slate-50 rounded-lg p-3 text-sm text-slate-600">
                  <p className="font-medium text-slate-700 mb-1">Your note</p>
                  {latestCheckIn.concernsOrQuestions}
                </div>
              )}
            </div>
          ) : (
            <div className="mt-4 text-center py-8">
              <p className="text-sm text-slate-500">No check-ins yet. Submit your first one to get started.</p>
              <Button variant="secondary" size="sm" className="mt-3" onClick={() => navigate('/check-in')}>
                Submit check-in <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          )}
        </Card>

        <Card>
          <CardTitle>How you're doing</CardTitle>
          <div className="mt-4 space-y-4">
            <div className="bg-teal-50 rounded-lg p-4">
              <p className="text-sm font-medium text-teal-800">Strong progress</p>
              <p className="text-sm text-teal-700 mt-1">
                You've lost {totalLost.toFixed(1)} kg since starting — that's {((totalLost / patient.startingWeightKg) * 100).toFixed(1)}% of your starting weight. Well done.
              </p>
            </div>
            {latestCheckIn && latestCheckIn.adherence >= 4 && (
              <div className="bg-brand-50 rounded-lg p-4">
                <p className="text-sm font-medium text-brand-800">Great adherence</p>
                <p className="text-sm text-brand-700 mt-1">
                  Your consistency has been excellent. Keep following the plan — small daily actions compound into significant results.
                </p>
              </div>
            )}
            <div className="bg-slate-50 rounded-lg p-4">
              <p className="text-sm font-medium text-slate-700">Next check-in</p>
              <p className="text-sm text-slate-600 mt-1">
                Due in 7 days. Regular check-ins help your care team give you the best support.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
