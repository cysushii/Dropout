import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Onboarding from './pages/Onboarding';
import DashboardCounseling from './pages/DashboardCounseling';
import DashboardJob from './pages/DashboardJob';
import DashboardTransfer from './pages/DashboardTransfer';
import AidCalculator from './pages/AidCalculator';
import BridgeCourses from './pages/BridgeCourses';
import TransferAdvocate from './pages/TransferAdvocate';
import Layout from './Layout';
import ResumeBuilder from './pages/ResumeBuilder';
import InterviewMock from './pages/InterviewMock';
import JobBoard from './pages/JobBoard';
import ReentryOptions from './pages/ReentryOptions';

import AdminDataView from './pages/AdminDataView';
import AiMentorChat from './pages/AiMentorChat';
import WellnessCommunity from './pages/WellnessCommunity';
import FinancialGrants from './pages/FinancialGrants';
import CollegeTransferProcess from './pages/CollegeTransferProcess';
import PlaceholderPage from './pages/PlaceholderPage';

// New Phase 3 Component Imports
import MentorshipScheduler from './pages/MentorshipScheduler';
import MotivationGoals from './pages/MotivationGoals';
import StudyResources from './pages/StudyResources';
import EmergencyRouting from './pages/EmergencyRouting';
import MicroCertifications from './pages/MicroCertifications';

function App() {
  return (
    <Router>
      <div className="app-container">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/onboarding" element={<Onboarding />} />
            
            {/* Wrapped Dashboards */}
            <Route element={<Layout />}>
              <Route path="/dashboard-counseling" element={<DashboardCounseling />} />
              <Route path="/dashboard-job" element={<DashboardJob />} />
              <Route path="/dashboard-transfer" element={<DashboardTransfer />} />
              <Route path="/aid-calculator" element={<AidCalculator />} />
              <Route path="/bridge-courses" element={<BridgeCourses />} />
              <Route path="/transfer-advocate" element={<TransferAdvocate />} />
              <Route path="/resume-builder" element={<ResumeBuilder />} />
              <Route path="/interview-mock" element={<InterviewMock />} />
              <Route path="/job-board" element={<JobBoard />} />
              <Route path="/reentry-options" element={<ReentryOptions />} />
              
              <Route path="/admin-data-view" element={<AdminDataView />} />
              <Route path="/ai-mentor-chat" element={<AiMentorChat />} />
              <Route path="/wellness-community" element={<WellnessCommunity />} />
              <Route path="/financial-grants" element={<FinancialGrants />} />
              <Route path="/college-transfer-process" element={<CollegeTransferProcess />} />
              
              {/* Actual Phase 3 Routes properly mapped */}
              <Route path="/emergency-routing" element={<EmergencyRouting />} />
              <Route path="/study-resources" element={<StudyResources />} />
              <Route path="/motivation-goals" element={<MotivationGoals />} />
              <Route path="/mentorship-scheduler" element={<MentorshipScheduler />} />
              <Route path="/micro-certifications" element={<MicroCertifications />} />
              
              <Route path="/peer-support" element={<PlaceholderPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </div>
    </Router>
  );
}

export default App;
