import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getMe } from '../services/api';

export default function Dashboard() {
  const { user } = useAuth();
  const [info, setInfo] = useState(null);

  useEffect(() => {
    getMe().then(({ data }) => setInfo(data.user)).catch(() => {});
  }, []);

  const isVerified = user?.isVerified || info?.isVerified;
  const hasVoted = info?.hasVoted;

  return (
    <div className="card">
      <div className="brand">
        <div className="brand-icon">👋</div>
        <h1>Hello, {user?.username}</h1>
        <p>Your voting dashboard</p>
      </div>

      <div className="dash-grid">
        {/* Status badges */}
        <div className="dash-card" style={{ cursor: 'default' }}>
          <div className="dash-icon purple">🛡️</div>
          <div>
            <h3>Identity</h3>
            <p>{isVerified
              ? <span className="badge badge-green">Verified</span>
              : <span className="badge badge-yellow">Not Verified</span>
            }</p>
          </div>
        </div>

        <div className="dash-card" style={{ cursor: 'default' }}>
          <div className="dash-icon teal">🗳️</div>
          <div>
            <h3>Vote Status</h3>
            <p>{hasVoted
              ? <span className="badge badge-green">Voted</span>
              : <span className="badge badge-yellow">Pending</span>
            }</p>
          </div>
        </div>

        {/* Action cards */}
        {!isVerified && (
          <Link to="/fingerprint" className="dash-card">
            <div className="dash-icon gold">🖐️</div>
            <div>
              <h3>Verify Fingerprint</h3>
              <p>Complete identity verification to vote</p>
            </div>
          </Link>
        )}

        {isVerified && !hasVoted && (
          <Link to="/vote" className="dash-card">
            <div className="dash-icon teal">✓</div>
            <div>
              <h3>Cast Your Vote</h3>
              <p>You are verified — proceed to voting</p>
            </div>
          </Link>
        )}

        {hasVoted && (
          <Link to="/success" className="dash-card">
            <div className="dash-icon purple">🎉</div>
            <div>
              <h3>View Confirmation</h3>
              <p>Your vote has been recorded</p>
            </div>
          </Link>
        )}

        {user?.role === 'admin' && (
          <Link to="/admin" className="dash-card">
            <div className="dash-icon red">📊</div>
            <div>
              <h3>Admin Dashboard</h3>
              <p>View all election results</p>
            </div>
          </Link>
        )}
      </div>
    </div>
  );
}
