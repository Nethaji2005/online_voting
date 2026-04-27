import { useState } from 'react';
import { Link } from 'react-router-dom';
import { loginUser } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { saveToken } = useAuth();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await loginUser(form);
      saveToken(data.token);
      // Navigation handled by App.jsx route guards
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="brand">
        <div className="brand-icon">🔐</div>
        <h1>Welcome Back</h1>
        <p>Sign in to continue to voting portal</p>
      </div>

      {error && <div className="msg-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username</label>
          <input name="username" placeholder="Enter your username" required value={form.username} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input name="password" type="password" placeholder="Enter your password" required value={form.password} onChange={handleChange} />
        </div>
        <button className={`btn btn-primary ${loading ? 'loading' : ''}`} disabled={loading}>
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      <div className="link-text">
        Don't have an account? <Link to="/register">Register</Link>
      </div>
    </div>
  );
}
