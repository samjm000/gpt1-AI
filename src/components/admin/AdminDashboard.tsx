import { useState, useMemo } from 'react';
import { AlertTriangle, Search, Filter, X, Calendar, Pill, User, ChevronRight } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { mockPatients } from '../../data/mockPatients';
import { getPatientCheckIns, getLatestCheckIn } from '../../data/mockCheckins';
import type { Patient, MedicationName, Severity } from '../../types';

type FilterType = 'all' | 'flagged' | 'missed' | MedicationName;

function daysSince(dateStr: string | null): number | null {
  if (!dateStr) return null;
  return Math.floor((Date.now() - new Date(dateStr).getTime()) / (1000 * 60 * 60 * 24));
}

function PatientRow({ patient, onClick }: { patient: Patient; onClick: () => void }) {
  const weightChange = patient.currentWeightKg - patient.startingWeightKg;
  const daysSinceCheckIn = daysSince(patient.lastCheckIn);
  const missed = daysSinceCheckIn !== null && daysSinceCheckIn > 10;

  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-4 px-4 py-3.5 hover:bg-slate-50 transition-colors text-left border-b border-slate-100 last:border-0"
    >
      <div className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0">
        <User className="w-4 h-4 text-slate-500" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-900 truncate">{patient.fullName}</span>
          {patient.flagged && <Badge variant="danger">Flagged</Badge>}
          {missed && <Badge variant="warning">Missed</Badge>}
        </div>
        <div className="flex items-center gap-3 mt-0.5 text-xs text-slate-500">
          <span>{patient.medicationName} {patient.dose}</span>
          <span>{patient.currentWeightKg} kg</span>
          <span className={weightChange < 0 ? 'text-teal-600' : 'text-rose-600'}>
            {weightChange > 0 ? '+' : ''}{weightChange.toFixed(1)} kg
          </span>
        </div>
      </div>
      <div className="hidden sm:flex items-center gap-3 flex-shrink-0">
        <Badge variant={patient.adherenceStatus === 'good' ? 'success' : patient.adherenceStatus === 'partial' ? 'warning' : 'danger'}>
          {patient.adherenceStatus}
        </Badge>
        <span className="text-xs text-slate-400">
          {patient.lastCheckIn ? new Date(patient.lastCheckIn).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : 'No check-in'}
        </span>
      </div>
      <ChevronRight className="w-4 h-4 text-slate-400 flex-shrink-0" />
    </button>
  );
}

function PatientDetail({ patient, onClose }: { patient: Patient; onClose: () => void }) {
  const checkIns = getPatientCheckIns(patient.id);
  const latestCheckIn = getLatestCheckIn(patient.id);
  const weightChange = patient.currentWeightKg - patient.startingWeightKg;

  function severityBadge(s: Severity) {
    if (s === 'none') return null;
    const variant = s === 'severe' ? 'danger' : s === 'moderate' ? 'warning' : 'default';
    return <Badge variant={variant}>{s}</Badge>;
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white w-full max-w-lg overflow-y-auto shadow-xl">
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-lg font-semibold text-slate-900">{patient.fullName}</h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-slate-100 text-slate-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Flags */}
          {patient.flagged && (
            <div className="bg-rose-50 border border-rose-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                <span className="text-sm font-medium text-rose-800">Requires review</span>
              </div>
              <ul className="text-sm text-rose-700 space-y-1">
                {patient.flagReasons.map((r, i) => (
                  <li key={i}>- {r}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Profile summary */}
          <div>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Profile</h3>
            <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm">
              <div><span className="text-slate-500">Email:</span> <span className="text-slate-900">{patient.email}</span></div>
              <div><span className="text-slate-500">Phone:</span> <span className="text-slate-900">{patient.phoneNumber}</span></div>
              <div><span className="text-slate-500">DOB:</span> <span className="text-slate-900">{new Date(patient.dateOfBirth).toLocaleDateString('en-GB')}</span></div>
              <div><span className="text-slate-500">Sex:</span> <span className="text-slate-900">{patient.sex}</span></div>
              <div><span className="text-slate-500">Height:</span> <span className="text-slate-900">{patient.heightCm} cm</span></div>
              <div><span className="text-slate-500">Enrolled:</span> <span className="text-slate-900">{new Date(patient.enrolledDate).toLocaleDateString('en-GB')}</span></div>
            </div>
          </div>

          {/* Weight */}
          <div>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Weight</h3>
            <div className="flex gap-4">
              <div className="flex-1 bg-slate-50 rounded-lg p-3 text-center">
                <p className="text-xs text-slate-500">Start</p>
                <p className="text-lg font-semibold">{patient.startingWeightKg} kg</p>
              </div>
              <div className="flex-1 bg-slate-50 rounded-lg p-3 text-center">
                <p className="text-xs text-slate-500">Current</p>
                <p className="text-lg font-semibold">{patient.currentWeightKg} kg</p>
              </div>
              <div className={`flex-1 rounded-lg p-3 text-center ${weightChange < 0 ? 'bg-teal-50' : 'bg-rose-50'}`}>
                <p className="text-xs text-slate-500">Change</p>
                <p className={`text-lg font-semibold ${weightChange < 0 ? 'text-teal-700' : 'text-rose-700'}`}>
                  {weightChange > 0 ? '+' : ''}{weightChange.toFixed(1)} kg
                </p>
              </div>
            </div>
          </div>

          {/* Medication */}
          <div>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Medication</h3>
            <div className="flex items-center gap-3 text-sm">
              <Pill className="w-4 h-4 text-slate-400" />
              <span>{patient.medicationName} — {patient.dose}</span>
              {patient.hasPreviousGlp1Use && <Badge variant="info">Previous GLP-1 use</Badge>}
            </div>
            {patient.allergies && patient.allergies !== 'None' && (
              <p className="text-sm text-amber-700 mt-2">Allergies: {patient.allergies}</p>
            )}
          </div>

          {/* Medical history */}
          {patient.significantMedicalHistory && (
            <div>
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Medical history</h3>
              <p className="text-sm text-slate-700">{patient.significantMedicalHistory}</p>
            </div>
          )}

          {/* Recent check-ins */}
          <div>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
              Recent check-ins ({checkIns.length})
            </h3>
            {checkIns.length === 0 ? (
              <p className="text-sm text-slate-500">No check-ins recorded yet.</p>
            ) : (
              <div className="space-y-3">
                {checkIns.slice(-5).reverse().map(c => (
                  <div key={c.id} className="bg-slate-50 rounded-lg p-3 text-sm">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span className="text-slate-600">{new Date(c.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      </div>
                      <span className="font-medium">{c.currentWeightKg} kg</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {!c.doseTakenThisWeek && <Badge variant="warning">Dose skipped</Badge>}
                      {severityBadge(c.nausea) && <span>Nausea: {severityBadge(c.nausea)}</span>}
                      {severityBadge(c.vomiting) && <span>Vomiting: {severityBadge(c.vomiting)}</span>}
                      {severityBadge(c.constipation) && <span>Constipation: {severityBadge(c.constipation)}</span>}
                      {severityBadge(c.diarrhoea) && <span>Diarrhoea: {severityBadge(c.diarrhoea)}</span>}
                      {severityBadge(c.reflux) && <span>Reflux: {severityBadge(c.reflux)}</span>}
                    </div>
                    {c.concernsOrQuestions && (
                      <p className="text-slate-600 mt-2 italic">"{c.concernsOrQuestions}"</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Side effect history */}
          {latestCheckIn && (
            <div>
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Current side effects</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {(['nausea', 'vomiting', 'constipation', 'diarrhoea', 'reflux'] as const).map(s => (
                  <div key={s} className="flex items-center justify-between bg-slate-50 rounded-lg px-3 py-2">
                    <span className="capitalize text-slate-600">{s}</span>
                    <Badge variant={latestCheckIn[s] === 'severe' ? 'danger' : latestCheckIn[s] === 'moderate' ? 'warning' : latestCheckIn[s] === 'mild' ? 'default' : 'success'}>
                      {latestCheckIn[s]}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function AdminDashboard() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  const filteredPatients = useMemo(() => {
    let result = mockPatients;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(p => p.fullName.toLowerCase().includes(q) || p.email.toLowerCase().includes(q));
    }
    if (filter === 'flagged') result = result.filter(p => p.flagged);
    else if (filter === 'missed') result = result.filter(p => { const d = daysSince(p.lastCheckIn); return d === null || d > 10; });
    else if (filter !== 'all') result = result.filter(p => p.medicationName === filter);
    return result;
  }, [search, filter]);

  const flaggedCount = mockPatients.filter(p => p.flagged).length;
  const missedCount = mockPatients.filter(p => { const d = daysSince(p.lastCheckIn); return d === null || d > 10; }).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Patient overview</h1>
        <p className="text-slate-500 mt-1">Monitor patient progress, side effects, and adherence across your caseload.</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <p className="text-sm text-slate-500">Total patients</p>
          <p className="text-2xl font-semibold text-slate-900 mt-1">{mockPatients.length}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Flagged</p>
          <p className="text-2xl font-semibold text-rose-600 mt-1">{flaggedCount}</p>
          <p className="text-xs text-slate-400 mt-0.5">requires review</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Missed check-ins</p>
          <p className="text-2xl font-semibold text-amber-600 mt-1">{missedCount}</p>
          <p className="text-xs text-slate-400 mt-0.5">overdue &gt; 10 days</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Good adherence</p>
          <p className="text-2xl font-semibold text-teal-600 mt-1">{mockPatients.filter(p => p.adherenceStatus === 'good').length}</p>
          <p className="text-xs text-slate-400 mt-0.5">of {mockPatients.length} patients</p>
        </Card>
      </div>

      {/* Search and filters */}
      <Card padding="none">
        <div className="px-4 py-3 border-b border-slate-100 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search patients..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto">
            <Filter className="w-4 h-4 text-slate-400 flex-shrink-0" />
            {(['all', 'flagged', 'missed', 'Semaglutide', 'Tirzepatide', 'Liraglutide'] as FilterType[]).map(f => (
              <Button
                key={f}
                variant={filter === f ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => setFilter(f)}
                className="whitespace-nowrap"
              >
                {f === 'all' ? 'All' : f === 'flagged' ? `Flagged (${flaggedCount})` : f === 'missed' ? `Missed (${missedCount})` : f}
              </Button>
            ))}
          </div>
        </div>

        {/* Patient list */}
        {filteredPatients.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm text-slate-500">No patients match your filters.</p>
            <Button variant="ghost" size="sm" className="mt-2" onClick={() => { setSearch(''); setFilter('all'); }}>
              Clear filters
            </Button>
          </div>
        ) : (
          <div>
            {filteredPatients.map(p => (
              <PatientRow key={p.id} patient={p} onClick={() => setSelectedPatient(p)} />
            ))}
          </div>
        )}
      </Card>

      {/* Patient detail drawer */}
      {selectedPatient && (
        <PatientDetail patient={selectedPatient} onClose={() => setSelectedPatient(null)} />
      )}
    </div>
  );
}
