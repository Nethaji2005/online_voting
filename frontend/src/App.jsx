import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Fingerprint from './pages/Fingerprint';
import Vote from './pages/Vote';
import Success from './pages/Success';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  const { user } = useAuth();

  return (
    <>
      {user && <Navbar />}
      <div className="container">
        <Routes>
          {/* Public routes */}
          <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" />} />
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />

          {/* Protected routes */}
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/fingerprint" element={<ProtectedRoute><Fingerprint /></ProtectedRoute>} />
          <Route path="/vote" element={<ProtectedRoute requireVerified><Vote /></ProtectedRoute>} />
          <Route path="/success" element={<ProtectedRoute><Success /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute requireAdmin><AdminDashboard /></ProtectedRoute>} />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to={user ? '/dashboard' : '/login'} />} />
        </Routes>
      </div>
    </>
  );
}
