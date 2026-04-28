
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import MainLayout from './components/layout/MainLayout';

// Pages
import Login from './pages/Login';
import Landing from './pages/Landing';
import AdminDashboard from './pages/AdminDashboard';
import InstructorDashboard from './pages/InstructorDashboard';
import StudentDashboard from './pages/StudentDashboard';
import CreatorDashboard from './pages/CreatorDashboard';
import Profile from './pages/Profile';

// Protected Route Wrapper
const ProtectedRoute = ({ children, allowedRole }) => {
  const { user } = useAuth();

  console.log('ProtectedRoute check - Current user role:', user?.role, 'Allowed role:', allowedRole);

  // If not logged in → go to login
  if (!user.role) return <Navigate to="/login" replace />;

  // If role not allowed → unauthorized page
  if (allowedRole && user.role !== allowedRole) {
    console.warn('Role mismatch! Current:', user.role, 'Expected:', allowedRole);
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

// Routes Component
const AppRoutes = () => {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Login */}
      <Route path="/login" element={user.role ? <Navigate to={`/${user.role.toLowerCase()}`} replace /> : <Login />} />

      {/* Landing page or redirect */}
      <Route
        path="/"
        element={
          user.role ? <Navigate to={`/${user.role.toLowerCase()}`} replace /> : <Landing />
        }
      />

      {/* Layout wrapper */}
      <Route element={<MainLayout />}>
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/instructor/*"
          element={
            <ProtectedRoute allowedRole="INSTRUCTOR">
              <InstructorDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student"
          element={
            <ProtectedRoute allowedRole="STUDENT">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/assignments"
          element={
            <ProtectedRoute allowedRole="STUDENT">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/progress"
          element={
            <ProtectedRoute allowedRole="STUDENT">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/course/:courseId"
          element={
            <ProtectedRoute allowedRole="STUDENT">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/content_creator/*"
          element={
            <ProtectedRoute allowedRole="CONTENT_CREATOR">
              <CreatorDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* Unauthorized */}
        <Route
          path="/unauthorized"
          element={
            <div
              className="glass-panel"
              style={{ margin: "2rem", padding: "2rem", textAlign: "center" }}
            >
              <h1>Unauthorized</h1>
              <p>You do not have access to this page.</p>
            </div>
          }
        />
      </Route>

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

// Main App
function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;

