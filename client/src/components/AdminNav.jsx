import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminNav = () => {
  const { logout } = useAuth();

  return (
    <div className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur dark:border-slate-700 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4 text-sm font-semibold text-slate-900 dark:text-slate-100">
          <NavLink to="/admin/dashboard" className="hover:text-slate-600 dark:hover:text-slate-300">Dashboard</NavLink>
          <NavLink to="/admin/projects" className="hover:text-slate-600 dark:hover:text-slate-300">Projects</NavLink>
          <NavLink to="/admin/skills" className="hover:text-slate-600 dark:hover:text-slate-300">Skills</NavLink>
          <NavLink to="/admin/experience" className="hover:text-slate-600 dark:hover:text-slate-300">Experience</NavLink>
          <NavLink to="/admin/education" className="hover:text-slate-600 dark:hover:text-slate-300">Education</NavLink>
          <NavLink to="/admin/messages" className="hover:text-slate-600 dark:hover:text-slate-300">Messages</NavLink>
        </div>
        <button onClick={logout} className="rounded-full bg-slate-900 px-4 py-2 text-sm text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200">
          Logout
        </button>
      </div>
    </div>
  );
};

export default AdminNav;
