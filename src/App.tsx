import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LandingPage } from './pages/LandingPage'
import { LoginPage, SignUpPage, ForgotPasswordPage } from './pages/AuthPages'
import { DashboardLayout } from './components/dashboard/DashboardLayout'
import { DashboardPage, TemplatesPage } from './pages/DashboardPage'
import { UploadPage } from './pages/UploadPage'
import { AnalysisLoadingPage } from './pages/AnalysisLoadingPage'
import { ResultsPage } from './pages/ResultsPage'
import { ATSBreakdownPage } from './pages/ATSBreakdownPage'
import { HistoryPage } from './pages/HistoryPage'
import { SettingsPage } from './pages/SettingsPage'
import { ProtectedRoute, PublicOnlyRoute } from './components/auth/ProtectedRoute'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/login"
          element={
            <PublicOnlyRoute>
              <LoginPage />
            </PublicOnlyRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <PublicOnlyRoute>
              <SignUpPage />
            </PublicOnlyRoute>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <PublicOnlyRoute>
              <ForgotPasswordPage />
            </PublicOnlyRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="upload" element={<UploadPage />} />
          <Route path="analyzing/:analysisId" element={<AnalysisLoadingPage />} />
          <Route path="results/:analysisId" element={<ResultsPage />} />
          <Route path="results/:analysisId/ats-breakdown" element={<ATSBreakdownPage />} />
          <Route path="history" element={<HistoryPage />} />
          <Route path="templates" element={<TemplatesPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
