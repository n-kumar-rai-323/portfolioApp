import { useEffect, useState } from 'react';
import AdminNav from '../../components/AdminNav';
import { fetchEducation, createEducation, updateEducation, deleteEducation } from '../../services/portfolioService';

const initialEducation = { degree: '', institute: '', year: '', summary: '' };

const ManageEducation = () => {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(initialEducation);
  const [editItem, setEditItem] = useState(null);
  const [status, setStatus] = useState(null);

  const loadItems = async () => {
    const response = await fetchEducation({ limit: 100 });
    setItems(response.data.data.educations || []);
  };

  useEffect(() => { loadItems(); }, []);

  const resetForm = () => { setEditItem(null); setForm(initialEducation); };
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('saving');
    try {
      if (editItem) {
        await updateEducation(editItem._id, form);
      } else {
        await createEducation(form);
      }
      setStatus('success');
      resetForm();
      loadItems();
    } catch (error) {
      setStatus('error');
    }
  };

  const beginEdit = (item) => {
    setEditItem(item);
    setForm({ degree: item.degree, institute: item.institute, year: item.year, summary: item.summary || '' });
  };

  const handleDelete = async (id) => {
    await deleteEducation(id);
    loadItems();
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <AdminNav />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-900">
            <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">{editItem ? 'Edit Education' : 'Add Education'}</h2>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <input name="degree" value={form.degree} onChange={handleChange} placeholder="Degree" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" required />
              <input name="institute" value={form.institute} onChange={handleChange} placeholder="Institute" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" required />
              <input name="year" value={form.year} onChange={handleChange} placeholder="Year" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" required />
              <textarea name="summary" value={form.summary} onChange={handleChange} rows="4" placeholder="Summary" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
              <div className="flex gap-4">
                <button className="rounded-3xl bg-slate-900 px-6 py-3 text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200">
                  {editItem ? 'Update Education' : 'Save Education'}
                </button>
                {editItem && <button type="button" onClick={resetForm} className="rounded-3xl border border-slate-300 px-6 py-3 text-slate-700 dark:border-slate-700 dark:text-slate-200">Cancel</button>}
              </div>
              {status === 'success' && <p className="text-sm text-emerald-600 dark:text-emerald-400">Saved successfully.</p>}
              {status === 'error' && <p className="text-sm text-rose-600 dark:text-rose-400">Unable to save education.</p>}
            </form>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-700 dark:bg-slate-900">
            <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Education list</h2>
            <div className="mt-4 space-y-4">
              {items.map((item) => (
                <div key={item._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-slate-950 dark:text-white">{item.degree}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{item.institute} • {item.year}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => beginEdit(item)} className="rounded-full border border-slate-200 px-3 py-2 text-sm dark:border-slate-700">Edit</button>
                      <button onClick={() => handleDelete(item._id)} className="rounded-full border border-rose-200 px-3 py-2 text-sm text-rose-600 dark:border-rose-600/30 dark:text-rose-400">Delete</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageEducation;
