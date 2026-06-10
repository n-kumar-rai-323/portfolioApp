import { useEffect, useState } from 'react';
import AdminNav from '../../components/AdminNav';
import { fetchExperience, createExperience, updateExperience, deleteExperience } from '../../services/portfolioService';

const initialExperience = { company: '', position: '', duration: '', responsibilities: [''] };

const ManageExperience = () => {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(initialExperience);
  const [editItem, setEditItem] = useState(null);
  const [status, setStatus] = useState(null);

  const loadItems = async () => {
    const response = await fetchExperience({ limit: 100 });
    setItems(response.data.data.experiences || []);
  };

  useEffect(() => { loadItems(); }, []);

  const resetForm = () => { setEditItem(null); setForm(initialExperience); };
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleResponsibility = (index, value) => {
    const newList = [...form.responsibilities];
    newList[index] = value;
    setForm((prev) => ({ ...prev, responsibilities: newList }));
  };

  const addResponsibility = () => {
    setForm((prev) => ({ ...prev, responsibilities: [...prev.responsibilities, ''] }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('saving');
    try {
      if (editItem) {
        await updateExperience(editItem._id, form);
      } else {
        await createExperience(form);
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
    setForm({ company: item.company, position: item.position, duration: item.duration, responsibilities: item.responsibilities || [''] });
  };

  const handleDelete = async (id) => {
    await deleteExperience(id);
    loadItems();
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <AdminNav />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-900">
            <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">{editItem ? 'Edit Experience' : 'Add Experience'}</h2>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <input name="company" value={form.company} onChange={handleChange} placeholder="Company" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" required />
              <input name="position" value={form.position} onChange={handleChange} placeholder="Position" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" required />
              <input name="duration" value={form.duration} onChange={handleChange} placeholder="Duration" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" required />
              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Responsibilities</label>
                {form.responsibilities.map((item, index) => (
                  <input key={index} value={item} onChange={(e) => handleResponsibility(index, e.target.value)} placeholder={`Responsibility ${index + 1}`} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" required />
                ))}
                <button type="button" onClick={addResponsibility} className="rounded-full border border-slate-300 px-4 py-2 text-sm text-slate-700 dark:border-slate-700 dark:text-slate-200">
                  Add responsibility
                </button>
              </div>
              <div className="flex gap-4">
                <button className="rounded-3xl bg-slate-900 px-6 py-3 text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200">
                  {editItem ? 'Update Experience' : 'Save Experience'}
                </button>
                {editItem && <button type="button" onClick={resetForm} className="rounded-3xl border border-slate-300 px-6 py-3 text-slate-700 dark:border-slate-700 dark:text-slate-200">Cancel</button>}
              </div>
              {status === 'success' && <p className="text-sm text-emerald-600 dark:text-emerald-400">Saved successfully.</p>}
              {status === 'error' && <p className="text-sm text-rose-600 dark:text-rose-400">Unable to save experience.</p>}
            </form>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-700 dark:bg-slate-900">
            <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Current entries</h2>
            <div className="mt-4 space-y-4">
              {items.map((item) => (
                <div key={item._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-slate-950 dark:text-white">{item.position}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{item.company} • {item.duration}</p>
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

export default ManageExperience;
