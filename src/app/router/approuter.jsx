import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AssignmentDetailPage from '../../pages/AssignmentDetailPage';
import MainLayout from '../../components/layout/MainLayout';
import ProtectedRoute from '../../components/common/ProtectedRoute';
import PublicOnlyRoute from '../../components/common/PublicOnlyRoute';

import AuthPage from '../../pages/AuthPage';
import DashboardPage from '../../pages/DashboardPage';
import CoursesPage from '../../pages/CoursesPage';
import AssignmentsPage from '../../pages/AssignmentsPage';
import PlaceholderPage from '../../pages/PlaceholderPage';

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public page: visible only before sign-in */}
        <Route element={<PublicOnlyRoute />}>
          <Route path="/login" element={<AuthPage />} />
        </Route>

        {/* Protected portal pages: sign-in required */}
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/assignments" element={<AssignmentsPage />} />
            <Route
              path="/assignments/:assignmentId"
              element={<AssignmentDetailPage />}
            />

            <Route
              path="/attendance"
              element={<PlaceholderPage title="Attendance" />}
            />
            <Route
              path="/grades"
              element={<PlaceholderPage title="Grades" />}
            />
            <Route
              path="/schedule"
              element={<PlaceholderPage title="Schedule" />}
            />
            <Route
              path="/profile"
              element={<PlaceholderPage title="My Profile" />}
            />
          </Route>
        </Route>

        {/* Unknown URLs return to the dashboard */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;