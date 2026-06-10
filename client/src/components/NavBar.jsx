import { Link } from 'react-router-dom';
import { FaMoon, FaSun } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

const NavBar = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur dark:border-slate-700 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Portfolio
        </Link>
        <nav className="flex items-center gap-4 text-sm text-slate-700 dark:text-slate-300">
          <button type="button" onClick={toggleTheme} className="rounded-full p-2 text-slate-900 transition hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-800">
            {theme === 'dark' ? <FaSun className="text-slate-100" /> : <FaMoon className="text-slate-900" />}
          </button>
          <a href="#about" className="transition hover:text-slate-900 dark:hover:text-white">About</a>
          <a href="#skills" className="transition hover:text-slate-900 dark:hover:text-white">Skills</a>
          <a href="#projects" className="transition hover:text-slate-900 dark:hover:text-white">Projects</a>
          <a href="#experience" className="transition hover:text-slate-900 dark:hover:text-white">Experience</a>
          <a href="#education" className="transition hover:text-slate-900 dark:hover:text-white">Education</a>
          <a href="#contact" className="rounded-full bg-cyan-600 px-4 py-2 text-white transition hover:bg-cyan-700 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
