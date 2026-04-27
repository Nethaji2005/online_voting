import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();

  return (
    <nav className="navbar">
      <Link to="/dashboard" className="navbar-brand">
        <span>🗳️</span> SmartVote
      </Link>
      <div className="navbar-links">
        <Link to="/dashboard" className={pathname === '/dashboard' ? 'active' : ''}>
          Dashboard
        </Link>
        {user?.role === 'admin' && (
          <Link to="/admin" className={pathname === '/admin' ? 'active' : ''}>
            Admin
          </Link>
        )}
        <button className="nav-btn-logout" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}
