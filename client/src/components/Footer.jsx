const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-white py-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400">
      <div className="mx-auto max-w-7xl px-6">
        <p>Built with React, Express, MongoDB, and Tailwind CSS.</p>
        <p className="mt-2">© {new Date().getFullYear()} Portfolio App. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
