import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const animateItems = [
  {
    title: 'Fade and slide reveal',
    description: 'Content appears smoothly as it enters the viewport, creating a polished scroll experience without heavy animation libraries.',
  },
  {
    title: 'Performance-friendly',
    description: 'Intersection Observer only animates visible elements, so scrolling stays fast and responsive on desktop and mobile.',
  },
  {
    title: 'Modular sections',
    description: 'Each card and block is independently revealed, making it easy to reuse this pattern across pages and components.',
  },
  {
    title: 'Modern UX',
    description: 'Subtle motion improves readability and helps visitors focus on one section at a time.',
  },
];

const AnimateOnScroll = () => {
  useEffect(() => {
    const revealElements = document.querySelectorAll('[data-scroll-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0', 'translate-y-10');
            entry.target.classList.add('opacity-100', 'translate-y-0');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
      }
    );

    revealElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <main className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-16 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div data-scroll-reveal className="opacity-0 translate-y-10 transition duration-700 ease-out">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Animate on Scroll</p>
            <h1 className="mt-4 text-4xl font-semibold text-slate-950 dark:text-white">Scroll-triggered reveal effects</h1>
            <p className="mt-4 max-w-3xl leading-8 text-slate-600 dark:text-slate-300">
              This demo page shows how to bring page content alive during scroll using a lightweight reveal pattern. Each section fades in and lifts into place as it enters the viewport.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-900 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900"
            >
              Back to portfolio
            </Link>
          </div>
        </div>

        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {animateItems.map((item) => (
            <article
              key={item.title}
              data-scroll-reveal
              className="opacity-0 translate-y-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-soft transition duration-700 ease-out dark:border-slate-700 dark:bg-slate-950"
            >
              <h2 className="text-xl font-semibold text-slate-950 dark:text-white">{item.title}</h2>
              <p className="mt-3 text-slate-600 dark:text-slate-300">{item.description}</p>
            </article>
          ))}
        </section>

        <section className="mt-16 space-y-10">
          <div data-scroll-reveal className="opacity-0 translate-y-10 rounded-3xl border border-slate-200 bg-white p-10 shadow-soft transition duration-700 ease-out dark:border-slate-700 dark:bg-slate-950">
            <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Responsive reveal sections</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-300">
              Use this pattern for features, testimonials, case studies, or any content that should feel dynamic without overwhelming the user. Each block becomes visible exactly when it matters.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div data-scroll-reveal className="opacity-0 translate-y-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-soft transition duration-700 ease-out dark:border-slate-700 dark:bg-slate-950">
              <h3 className="text-xl font-semibold text-slate-950 dark:text-white">Smooth entry</h3>
              <p className="mt-3 text-slate-600 dark:text-slate-300">
                Elements animate from below with a subtle fade, making the page feel polished and guiding visitor attention naturally.
              </p>
            </div>
            <div data-scroll-reveal className="opacity-0 translate-y-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-soft transition duration-700 ease-out dark:border-slate-700 dark:bg-slate-950">
              <h3 className="text-xl font-semibold text-slate-950 dark:text-white">Easy extensibility</h3>
              <p className="mt-3 text-slate-600 dark:text-slate-300">
                Add the same reveal helper to new content sections across the portfolio, and the animation will stay consistent from page to page.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AnimateOnScroll;
