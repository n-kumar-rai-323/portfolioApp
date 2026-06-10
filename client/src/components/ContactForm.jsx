import { useState } from 'react';
import { submitContact } from '../services/portfolioService';

const ContactForm = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('loading');
    try {
      await submitContact(form);
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-900">
      <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Send a message</h2>
      <p className="mt-2 text-slate-600 dark:text-slate-300">Feel free to ask about availability, projects, or potential collaborations.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-900 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" required />
          <input name="email" value={form.email} onChange={handleChange} placeholder="Email" type="email" className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-900 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" required />
        </div>
        <input name="subject" value={form.subject} onChange={handleChange} placeholder="Subject" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-900 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" required />
        <textarea name="message" value={form.message} onChange={handleChange} rows="5" placeholder="Message" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-900 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" required />
        <button type="submit" className="inline-flex w-full items-center justify-center rounded-3xl bg-slate-900 px-6 py-3 text-white transition hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200">
          {status === 'loading' ? 'Sending...' : 'Send Message'}
        </button>
        {status === 'success' && <p className="text-sm text-emerald-600 dark:text-emerald-400">Message sent successfully.</p>}
        {status === 'error' && <p className="text-sm text-rose-600 dark:text-rose-400">Unable to send message, please try again.</p>}
      </form>
    </div>
  );
};

export default ContactForm;
