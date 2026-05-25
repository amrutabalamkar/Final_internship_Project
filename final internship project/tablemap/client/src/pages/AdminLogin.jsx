import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UtensilsCrossed, Loader2 } from 'lucide-react';
import API from '../api/axios';

function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await API.post('/api/auth/login', form);
      localStorage.setItem('token', res.data.token);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-[380px]">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-3">
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
              <UtensilsCrossed className="w-7 h-7 text-primary" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-text-primary mb-1">TableMap</h1>
          <p className="text-text-muted text-sm">Restaurant Management</p>
        </div>

        <div className="bg-surface border border-border rounded-xl p-6 sm:p-8">
          <div className="text-center mb-6">
            <h2 className="text-lg font-semibold text-text-primary">Admin Access</h2>
            <p className="text-text-muted text-sm mt-1">Sign in to manage your restaurant</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-text-primary mb-1.5">
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={form.username}
                onChange={handleChange}
                required
                placeholder="Enter username"
                className="w-full h-10 px-3 border border-border rounded-lg text-sm text-text-primary
                           bg-surface placeholder:text-text-muted/60 focus:outline-none focus:ring-2
                           focus:ring-primary/30 focus:border-primary transition-all duration-200"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-text-primary mb-1.5">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                placeholder="Enter password"
                className="w-full h-10 px-3 border border-border rounded-lg text-sm text-text-primary
                           bg-surface placeholder:text-text-muted/60 focus:outline-none focus:ring-2
                           focus:ring-primary/30 focus:border-primary transition-all duration-200"
              />
            </div>

            {error && (
              <div className="p-3 bg-danger/5 border border-danger/20 rounded-lg">
                <p className="text-sm text-danger">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              id="login-button"
              className="w-full h-10 bg-primary text-white text-sm font-medium rounded-lg
                         hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed
                         transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
