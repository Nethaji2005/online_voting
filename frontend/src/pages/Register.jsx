import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../services/api';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '', phone: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await registerUser(form);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="brand">
        <div className="brand-icon">🗳️</div>
        <h1>Create Account</h1>
        <p>Register to participate in the election</p>
      </div>

      {error && <div className="msg-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username</label>
          <input name="username" placeholder="Choose a username" required value={form.username} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input name="password" type="password" placeholder="Create a password" required minLength={4} value={form.password} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Phone Number</label>
          <input name="phone" type="tel" placeholder="+1234567890" required value={form.phone} onChange={handleChange} />
        </div>
        <button className={`btn btn-primary ${loading ? 'loading' : ''}`} disabled={loading}>
          {loading ? 'Creating...' : 'Create Account'}
        </button>
      </form>

      <div className="link-text">
        Already have an account? <Link to="/login">Sign in</Link>
      </div>
    </div>
  );
}
