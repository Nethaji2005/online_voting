import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, requireVerified, requireAdmin }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" />;
  if (requireAdmin && user.role !== 'admin') return <Navigate to="/dashboard" />;
  if (requireVerified && !user.isVerified) return <Navigate to="/fingerprint" />;

  return children;
}
