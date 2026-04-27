import { Link } from 'react-router-dom';

export default function Success() {
  return (
    <div className="card">
      <div className="success-area">
        <div className="success-icon">✓</div>
        <h2>Vote Recorded!</h2>
        <p>
          Your vote has been securely recorded.<br />
          An SMS confirmation has been sent to your registered phone number.
        </p>
        <Link to="/dashboard" className="btn btn-accent">
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
