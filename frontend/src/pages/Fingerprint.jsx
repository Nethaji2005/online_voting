import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { verifyFingerprint } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Fingerprint() {
  const { saveToken } = useAuth();
  const navigate = useNavigate();
  const [stage, setStage] = useState('idle'); // idle | scanning | verified
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleScan = () => {
    if (stage !== 'idle') return;
    setStage('scanning');
    setTimeout(() => setStage('verified'), 1500);
  };

  const handleProceed = async () => {
    setError('');
    setLoading(true);
    try {
      const { data } = await verifyFingerprint();
      saveToken(data.token); // new token with isVerified=true
      navigate('/vote');
    } catch (err) {
      setError(err.response?.data?.error || 'Verification failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="brand">
        <div className="brand-icon">🛡️</div>
        <h1>Identity Verification</h1>
        <p>Simulate fingerprint scan to proceed</p>
      </div>

      <div className="fp-area">
        <div
          className={`fp-icon ${stage === 'scanning' ? 'scanning' : ''} ${stage === 'verified' ? 'verified' : ''}`}
          onClick={handleScan}
          title="Click to scan"
        >
          {stage === 'verified' ? '✅' : '🖐️'}
        </div>

        <p className={`fp-status ${stage === 'verified' ? 'ok' : ''}`}>
          {stage === 'idle' && 'Tap the icon above to scan your fingerprint'}
          {stage === 'scanning' && 'Scanning fingerprint...'}
          {stage === 'verified' && '✓ Fingerprint verified successfully'}
        </p>

        {error && <div className="msg-error">{error}</div>}

        <button
          className={`btn btn-success ${loading ? 'loading' : ''}`}
          disabled={stage !== 'verified' || loading}
          onClick={handleProceed}
        >
          {loading ? 'Verifying...' : 'Proceed to Vote'}
        </button>
      </div>
    </div>
  );
}
