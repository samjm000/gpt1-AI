import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { PatientDashboard } from './components/dashboard/PatientDashboard';
import { OnboardingForm } from './components/onboarding/OnboardingForm';
import { CheckInForm } from './components/checkin/CheckInForm';
import { AdminDashboard } from './components/admin/AdminDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<PatientDashboard />} />
          <Route path="/onboarding" element={<OnboardingForm />} />
          <Route path="/check-in" element={<CheckInForm />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
