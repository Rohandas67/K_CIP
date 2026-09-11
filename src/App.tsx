import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { initialOfficers } from './data/mockData';
import { OfficerProfile, PracticalTask, TaskEvaluation } from './types';
import { AppShell } from './components/layout/AppShell';

// Core & Authentication Pages
import { LoginPage } from './pages/LoginPage';
import { PassportPage } from './pages/PassportPage';

// Employee Portal Pages
import { DashboardPage } from './pages/employee/DashboardPage';
import { CompetenciesPage } from './pages/employee/CompetenciesPage';
import { SkillGapsPage } from './pages/employee/SkillGapsPage';
import { RecommendationsPage } from './pages/employee/RecommendationsPage';
import { CoursesPage } from './pages/employee/CoursesPage';
import { CourseDetailPage } from './pages/employee/CourseDetailPage';
import { UploadMaterialPage } from './pages/employee/UploadMaterialPage';
import { QuizGeneratorPage } from './pages/employee/QuizGeneratorPage';
import { QuizAttemptPage } from './pages/employee/QuizAttemptPage';
import { QuizResultPage } from './pages/employee/QuizResultPage';
import { PracticalTaskPage } from './pages/employee/PracticalTaskPage';
import { PracticalEvaluationPage } from './pages/employee/PracticalEvaluationPage';
import { CompetencyUpdatedPage } from './pages/employee/CompetencyUpdatedPage';
import { SkillHealthPage } from './pages/employee/SkillHealthPage';
import { AssessmentPage } from './pages/employee/AssessmentPage';
import { DecayTrackerPage } from './pages/employee/DecayTrackerPage';
import { FutureSkillsPage } from './pages/employee/FutureSkillsPage';

// Admin Directorate Pages
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminCompetenciesPage } from './pages/admin/AdminCompetenciesPage';
import { AdminSkillGapsPage } from './pages/admin/AdminSkillGapsPage';
import { AdminTrainingEffectivenessPage } from './pages/admin/AdminTrainingEffectivenessPage';
import { AdminFutureSkillsPage } from './pages/admin/AdminFutureSkillsPage';
import { CadreHeatmapPage } from './pages/admin/CadreHeatmapPage';
import { ApprovalsQueuePage } from './pages/admin/ApprovalsQueuePage';
import { TnaReportPage } from './pages/admin/TnaReportPage';

import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { apiService } from './services/api';

export default function App() {
  const [officers, setOfficers] = useState<OfficerProfile[]>(() => {
    const saved = localStorage.getItem('kcip_officers');
    return saved ? JSON.parse(saved) : initialOfficers;
  });

  const [currentOfficerId, setCurrentOfficerId] = useState<string>(() => {
    return localStorage.getItem('kcip_current_officer_id') || initialOfficers[0].id;
  });

  const [geminiConfigured, setGeminiConfigured] = useState<boolean>(false);

  useEffect(() => {
    // Check backend health
    apiService.checkHealth().then((res) => {
      setGeminiConfigured(res.geminiConfigured);
    });
  }, []);

  useEffect(() => {
    localStorage.setItem('kcip_officers', JSON.stringify(officers));
  }, [officers]);

  useEffect(() => {
    localStorage.setItem('kcip_current_officer_id', currentOfficerId);
  }, [currentOfficerId]);

  const currentOfficer = officers.find((o) => o.id === currentOfficerId) || officers[0];

  const handleSelectOfficer = (officer: OfficerProfile) => {
    setCurrentOfficerId(officer.id);
  };

  const handleUpdateOfficer = (updated: OfficerProfile) => {
    setOfficers((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
  };

  const handleTaskVerified = (task: PracticalTask, evaluation: TaskEvaluation) => {
    setOfficers((prev) =>
      prev.map((off) => {
        if (off.id !== currentOfficer.id) return off;

        const updatedCompetencies = off.competencies.map((comp) => {
          if (comp.id === task.competencyId) {
            return {
              ...comp,
              isVerified: true,
              currentLevel: Math.max(
                comp.currentLevel,
                evaluation.competencyLevelNumeric
              ) as any,
              verifiedAt: new Date().toISOString().split('T')[0],
              badgeCode:
                evaluation.badgeAwarded?.code ||
                `KCIP-VER-${Math.floor(1000 + Math.random() * 9000)}`,
              decayRisk: 'Safe' as const,
              lastPracticedDaysAgo: 0,
            };
          }
          return comp;
        });

        return {
          ...off,
          verifiedBadgesCount: off.verifiedBadgesCount + 1,
          competencyScore: Math.min(100, off.competencyScore + 6),
          competencies: updatedCompetencies,
        };
      })
    );
  };

  return (
    <AuthProvider>
      <BrowserRouter>
        <AppShell
          currentOfficer={currentOfficer}
          officers={officers}
          onSelectOfficer={handleSelectOfficer}
          geminiConfigured={geminiConfigured}
        >
          <Routes>
            {/* Auth Route */}
            <Route
              path="/login"
              element={
                <LoginPage
                  currentOfficer={currentOfficer}
                  onSelectOfficer={handleSelectOfficer}
                />
              }
            />

            {/* Employee Routes - Protected for Employee & Admin */}
            <Route
              path="/"
              element={<Navigate to="/dashboard" replace />}
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute allowedRoles={['employee', 'admin']}>
                  <DashboardPage
                    currentOfficer={currentOfficer}
                    onOpenPassport={() => {
                      window.location.pathname = '/passport';
                    }}
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/competencies"
              element={
                <ProtectedRoute allowedRoles={['employee', 'admin']}>
                  <CompetenciesPage
                    currentOfficer={currentOfficer}
                    onUpdateOfficer={handleUpdateOfficer}
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/skill-gaps"
              element={
                <ProtectedRoute allowedRoles={['employee', 'admin']}>
                  <SkillGapsPage currentOfficer={currentOfficer} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/recommendations"
              element={
                <ProtectedRoute allowedRoles={['employee', 'admin']}>
                  <RecommendationsPage currentOfficer={currentOfficer} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/courses"
              element={
                <ProtectedRoute allowedRoles={['employee', 'admin']}>
                  <CoursesPage currentOfficer={currentOfficer} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/courses/:courseId"
              element={
                <ProtectedRoute allowedRoles={['employee', 'admin']}>
                  <CourseDetailPage currentOfficer={currentOfficer} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/upload-material"
              element={
                <ProtectedRoute allowedRoles={['employee', 'admin']}>
                  <UploadMaterialPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/quiz-generator"
              element={
                <ProtectedRoute allowedRoles={['employee', 'admin']}>
                  <QuizGeneratorPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/quiz-attempt"
              element={
                <ProtectedRoute allowedRoles={['employee', 'admin']}>
                  <QuizAttemptPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/quiz-result"
              element={
                <ProtectedRoute allowedRoles={['employee', 'admin']}>
                  <QuizResultPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/practical-task"
              element={
                <ProtectedRoute allowedRoles={['employee', 'admin']}>
                  <PracticalTaskPage
                    currentOfficer={currentOfficer}
                    onTaskVerified={handleTaskVerified}
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/practical-evaluation"
              element={
                <ProtectedRoute allowedRoles={['employee', 'admin']}>
                  <PracticalEvaluationPage
                    currentOfficer={currentOfficer}
                    onTaskVerified={handleTaskVerified}
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/competency-updated"
              element={
                <ProtectedRoute allowedRoles={['employee', 'admin']}>
                  <CompetencyUpdatedPage currentOfficer={currentOfficer} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/skill-health"
              element={
                <ProtectedRoute allowedRoles={['employee', 'admin']}>
                  <SkillHealthPage currentOfficer={currentOfficer} />
                </ProtectedRoute>
              }
            />

            {/* Compatibility & Alias Routes */}
            <Route
              path="/tasks"
              element={
                <ProtectedRoute allowedRoles={['employee', 'admin']}>
                  <PracticalTaskPage
                    currentOfficer={currentOfficer}
                    onTaskVerified={handleTaskVerified}
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/assessments"
              element={
                <ProtectedRoute allowedRoles={['employee', 'admin']}>
                  <AssessmentPage
                    currentOfficer={currentOfficer}
                    onUpdateOfficer={handleUpdateOfficer}
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/decay-tracker"
              element={
                <ProtectedRoute allowedRoles={['employee', 'admin']}>
                  <DecayTrackerPage currentOfficer={currentOfficer} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/future-skills"
              element={
                <ProtectedRoute allowedRoles={['employee', 'admin']}>
                  <FutureSkillsPage currentOfficer={currentOfficer} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/passport"
              element={
                <ProtectedRoute allowedRoles={['employee', 'admin']}>
                  <PassportPage currentOfficer={currentOfficer} />
                </ProtectedRoute>
              }
            />

            {/* Cadre Directorate / Admin Routes - Strict Admin Access */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/competencies"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminCompetenciesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/skill-gaps"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminSkillGapsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/training-effectiveness"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminTrainingEffectivenessPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/future-skills"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminFutureSkillsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/heatmap"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <CadreHeatmapPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/approvals"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <ApprovalsQueuePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/tna"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <TnaReportPage />
                </ProtectedRoute>
              }
            />

            {/* Catch-all Fallback */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </AppShell>
      </BrowserRouter>
    </AuthProvider>
  );
}
