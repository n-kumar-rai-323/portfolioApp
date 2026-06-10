import { useEffect, useState } from 'react';
import AdminNav from '../../components/AdminNav';
import api from '../../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({ projects: 0, skills: 0, experience: 0, education: 0, messages: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [projects, skills, experience, education, messages] = await Promise.all([
          api.get('/projects', { params: { limit: 1, page: 1 } }),
          api.get('/skills', { params: { limit: 1, page: 1 } }),
          api.get('/experience', { params: { limit: 1, page: 1 } }),
          api.get('/education', { params: { limit: 1, page: 1 } }),
          api.get('/contact', { params: { limit: 1, page: 1 } }),
        ]);

        setStats({
          projects: projects.data.data.total || 0,
          skills: skills.data.data.total || 0,
          experience: experience.data.data.total || 0,
          education: education.data.data.total || 0,
          messages: messages.data.data.total || 0,
        });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <AdminNav />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <h1 className="text-3xl font-semibold text-slate-950 dark:text-white">Admin Dashboard</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">Monitor totals and manage backend content from the admin interface.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {['projects', 'skills', 'experience', 'education', 'messages'].map((key) => (
            <div key={key} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-700 dark:bg-slate-900">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{key}</p>
              <p className="mt-4 text-4xl font-semibold text-slate-950 dark:text-white">{loading ? '...' : stats[key]}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
