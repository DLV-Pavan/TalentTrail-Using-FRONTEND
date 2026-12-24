
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './routes/ProtectedRoute';

import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

import JobList from './pages/candidate/JobList';
import JobDetails from './pages/candidate/JobDetails';
import MyApplications from './pages/candidate/MyApplications';

import HRDashboard from './pages/hr/HRDashboard';
import ManageJobs from './pages/hr/ManageJobs';
import JobForm from './pages/hr/JobForm';
import Applications from './pages/hr/Applications';
import InterviewerPortal from './pages/interviewer/InterviewerPortal';
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="d-flex flex-column min-vh-100">

          <Navbar />

          <main className="flex-grow-1">
            <Routes>

              <Route
                path="/"
                element={<Navigate to="/jobs" replace />}
              />

              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route path="/jobs" element={<JobList />} />
              <Route path="/jobs/:id" element={<JobDetails />} />

              {/* Candidate Applications */}
              <Route
                path="/my-applications"
                element={
                  <ProtectedRoute allowedRoles={['candidate', 'hr', 'admin']}>
                    <MyApplications />
                  </ProtectedRoute>
                }
              />

              {/* HR Dashboard */}
              <Route
                path="/hr/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['hr', 'admin']}>
                    <HRDashboard />
                  </ProtectedRoute>
                }
              />

              {/* Manage Jobs */}
              <Route
                path="/hr/jobs"
                element={
                  <ProtectedRoute allowedRoles={['hr', 'admin']}>
                    <ManageJobs />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/hr/jobs/new"
                element={
                  <ProtectedRoute allowedRoles={['hr', 'admin']}>
                    <JobForm />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/hr/jobs/edit/:id"
                element={
                  <ProtectedRoute allowedRoles={['hr', 'admin']}>
                    <JobForm />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/hr/applications"
                element={
                  <ProtectedRoute allowedRoles={['hr', 'admin']}>
                    <Applications />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/interviewer/interviews"
                element={
                  <ProtectedRoute allowedRoles={['interviewer', 'hr', 'admin']}>
                    <InterviewerPortal />
                  </ProtectedRoute>
                }
              />

              {/* Invalid Routes */}
              <Route
                path="*"
                element={<Navigate to="/jobs" replace />}
              />

            </Routes>
          </main>

          <footer
            className="bg-dark text-white-50 py-3 mt-auto border-top border-secondary border-opacity-25"
            style={{ backgroundColor: '#0F172A' }}
          >
            <div className="container text-center small">

              <span className="fw-semibold text-white">
                TalentTrail ATS
              </span>

              {' '}— Enterprise IT Recruitment &amp; Hiring Pipeline

              <span className="mx-2">•</span>

              <span>Frontend: React 19 + Bootstrap 5</span>

              <span className="mx-2">•</span>

              <span className="badge bg-success-subtle text-success border border-success-subtle">
                Frontend Demo Mode — local browser data
              </span>

            </div>
          </footer>

        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
