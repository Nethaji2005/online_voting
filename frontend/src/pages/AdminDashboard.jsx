import { useEffect, useState } from 'react';
import { getAdminResults } from '../services/api';

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getAdminResults()
      .then(({ data }) => setData(data))
      .catch((err) => setError(err.response?.data?.error || 'Failed to load results.'));
  }, []);

  if (error) return <div className="card"><div className="msg-error">{error}</div></div>;
  if (!data) return <div className="card"><div className="brand"><p>Loading results...</p></div></div>;

  const maxVotes = Math.max(...data.results.map(r => r.votes), 1);

  return (
    <div className="card admin-container">
      <div className="brand">
        <div className="brand-icon">📊</div>
        <h1>Election Results</h1>
        <p>Live voting statistics</p>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-num">{data.totalUsers}</div>
          <div className="stat-label">Registered Voters</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{data.totalVotes}</div>
          <div className="stat-label">Total Votes</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">
            {data.totalUsers > 0
              ? Math.round((data.totalVotes / data.totalUsers) * 100)
              : 0}%
          </div>
          <div className="stat-label">Turnout</div>
        </div>
      </div>

      {data.results.length === 0 ? (
        <div className="msg-success">No votes cast yet.</div>
      ) : (
        <table className="results-table">
          <thead>
            <tr>
              <th>Candidate</th>
              <th>Votes</th>
              <th>Share</th>
            </tr>
          </thead>
          <tbody>
            {data.results.map((r) => (
              <tr key={r.candidate}>
                <td>
                  <strong>{r.candidate}</strong>
                  <div className="vote-bar">
                    <div
                      className="vote-bar-fill"
                      style={{ width: `${(r.votes / maxVotes) * 100}%` }}
                    />
                  </div>
                </td>
                <td><strong>{r.votes}</strong></td>
                <td>
                  {data.totalVotes > 0
                    ? Math.round((r.votes / data.totalVotes) * 100)
                    : 0}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
