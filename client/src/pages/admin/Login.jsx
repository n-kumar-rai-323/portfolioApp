import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginAdmin } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const response = await loginAdmin(form);
      login(response.data.data);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-20 dark:bg-slate-950">
      <div className="mx-auto w-full max-w-md rounded-3xl border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-700 dark:bg-slate-900">
        <h1 className="text-3xl font-semibold text-slate-950 dark:text-white">Admin Login</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">Authenticate to manage content, projects, skills, and contact messages.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="Email" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-900 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" required />
          <input name="password" value={form.password} onChange={handleChange} type="password" placeholder="Password" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-900 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" required />
          <button type="submit" disabled={loading} className="inline-flex w-full items-center justify-center rounded-3xl bg-slate-900 px-6 py-3 text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200">
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
          {error && <p className="text-sm text-rose-600 dark:text-rose-400">{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default Login;
