import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Home from './pages/Home';
import AdminLogin from './pages/admin/Login';
import AdminDashboard from './pages/admin/Dashboard';
import AdminProjects from './pages/admin/ManageProjects';
import AdminSkills from './pages/admin/ManageSkills';
import AdminExperience from './pages/admin/ManageExperience';
import AdminEducation from './pages/admin/ManageEducation';
import AdminMessages from './pages/admin/ManageMessages';

const ProtectedRoute = ({ children }) => {
  const { auth } = useAuth();
  if (!auth?.token) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
};

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route path="/admin/projects" element={<ProtectedRoute><AdminProjects /></ProtectedRoute>} />
      <Route path="/admin/skills" element={<ProtectedRoute><AdminSkills /></ProtectedRoute>} />
      <Route path="/admin/experience" element={<ProtectedRoute><AdminExperience /></ProtectedRoute>} />
      <Route path="/admin/education" element={<ProtectedRoute><AdminEducation /></ProtectedRoute>} />
      <Route path="/admin/messages" element={<ProtectedRoute><AdminMessages /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
