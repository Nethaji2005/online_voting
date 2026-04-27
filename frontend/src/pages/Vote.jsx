import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCandidates, castVote } from '../services/api';

export default function Vote() {
  const navigate = useNavigate();
  const [candidates, setCandidates] = useState([]);
  const [selected, setSelected] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getCandidates()
      .then(({ data }) => {
        if (data.hasVoted) {
          navigate('/success');
          return;
        }
        setCandidates(data.candidates);
      })
      .catch((err) => {
        setError(err.response?.data?.error || 'Failed to load candidates.');
      });
  }, [navigate]);

  const handleVote = async (e) => {
    e.preventDefault();
    if (!selected) return;
    setError('');
    setLoading(true);
    try {
      await castVote(selected);
      navigate('/success');
    } catch (err) {
      setError(err.response?.data?.error || 'Voting failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="brand">
        <div className="brand-icon">🗳️</div>
        <h1>Cast Your Vote</h1>
        <p>Select your preferred candidate below</p>
      </div>

      {error && <div className="msg-error">{error}</div>}

      <form onSubmit={handleVote}>
        <div className="candidates">
          {candidates.map((c, i) => (
            <div
              key={c.id}
              className={`candidate-card ${selected === c.name ? 'selected' : ''}`}
              onClick={() => setSelected(c.name)}
            >
              <div className={`candidate-avatar av-${i % 3}`}>
                {c.name.charAt(0)}
              </div>
              <div className="candidate-info">
                <h3>{c.name}</h3>
                <p>{c.party}</p>
              </div>
              <div className="radio-dot" />
            </div>
          ))}
        </div>

        <button
          className={`btn btn-primary ${loading ? 'loading' : ''}`}
          disabled={!selected || loading}
        >
          {loading ? 'Recording...' : 'Submit Vote'}
        </button>
      </form>
    </div>
  );
}
