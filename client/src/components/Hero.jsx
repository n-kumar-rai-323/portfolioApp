import { FaDownload, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-cyan-50 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-200 opacity-70 blur-3xl dark:bg-cyan-400/30" />
      <div className="mx-auto relative z-10 flex max-w-7xl flex-col gap-10 px-6 py-24 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-6">
          <span className="inline-flex rounded-full bg-cyan-600 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white shadow-sm shadow-cyan-500/20">
            Product-focused engineering
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
            Nishan Kumar Rai
          </h1>
          <p className="max-w-2xl leading-8 text-slate-600 dark:text-slate-300">
            I help startups and teams ship robust MERN applications and automated cloud infrastructure with clean architecture, production-grade deployments, and strong operational practices.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <a href="/resume.pdf" target="_blank" rel="noreferrer" download className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700">
              <FaDownload /> Resume
            </a>
            <a href="#projects" className="inline-flex items-center justify-center rounded-full border border-cyan-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:border-cyan-300 hover:bg-cyan-50 dark:border-cyan-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900">
              View Projects
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-slate-600 dark:text-slate-300">
            <a href="https://github.com/n-kumar-rai-323" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub size={20} /></a>
            <a href="https://www.linkedin.com/in/nishankumarrai/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin size={20} /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter"><FaTwitter size={20} /></a>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl bg-slate-100 p-4 text-center text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200 dark:shadow-white/5">
              <p className="text-3xl font-semibold">3+</p>
              <p className="text-sm">Production deployments</p>
            </div>
            <div className="rounded-3xl bg-slate-100 p-4 text-center text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200 dark:shadow-white/5">
              <p className="text-3xl font-semibold">4+</p>
              <p className="text-sm">Delivered projects</p>
            </div>
            <div className="rounded-3xl bg-slate-100 p-4 text-center text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200 dark:shadow-white/5">
              <p className="text-3xl font-semibold">AWS</p>
              <p className="text-sm">Cloud and CI/CD</p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center">
          <div className="rounded-[2rem] bg-white p-3 shadow-soft transition hover:shadow-xl dark:bg-slate-900">
            <div className="h-[400px] w-[320px] overflow-hidden rounded-[1.75rem] border border-slate-200/70 bg-slate-100 shadow-lg shadow-slate-200/40 dark:border-slate-700/80 dark:bg-slate-900 dark:shadow-none">
              <img
                src="/images/profile-photo.jpeg"
                alt="Profile photo of Nishan Kumar Rai"
                className="h-full w-full object-cover"
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = '/images/profile-photo.svg';
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
