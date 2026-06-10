import { useEffect, useState } from 'react';
import AdminNav from '../../components/AdminNav';
import { fetchSkills, createSkill, updateSkill, deleteSkill } from '../../services/portfolioService';

const initialSkill = { name: '', category: '', level: 50 };

const ManageSkills = () => {
  const [skills, setSkills] = useState([]);
  const [form, setForm] = useState(initialSkill);
  const [editItem, setEditItem] = useState(null);
  const [status, setStatus] = useState(null);

  const loadSkills = async () => {
    const response = await fetchSkills({ limit: 100 });
    setSkills(response.data.data.skills || []);
  };

  useEffect(() => { loadSkills(); }, []);

  const resetForm = () => { setEditItem(null); setForm(initialSkill); };
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: name === 'level' ? Number(value) : value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('saving');
    try {
      if (editItem) {
        await updateSkill(editItem._id, form);
      } else {
        await createSkill(form);
      }
      setStatus('success');
      resetForm();
      loadSkills();
    } catch (error) {
      setStatus('error');
    }
  };

  const beginEdit = (skill) => {
    setEditItem(skill);
    setForm({ name: skill.name, category: skill.category, level: skill.level });
  };

  const handleDelete = async (id) => {
    await deleteSkill(id);
    loadSkills();
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <AdminNav />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-900">
            <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">{editItem ? 'Edit Skill' : 'Add Skill'}</h2>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <input name="name" value={form.name} onChange={handleChange} placeholder="Skill name" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" required />
              <input name="category" value={form.category} onChange={handleChange} placeholder="Category" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" required />
              <label className="block text-sm text-slate-600 dark:text-slate-300">Level: {form.level}%</label>
              <input name="level" value={form.level} onChange={handleChange} type="range" min="0" max="100" className="w-full" />
              <div className="flex gap-4">
                <button className="rounded-3xl bg-slate-900 px-6 py-3 text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200">
                  {editItem ? 'Update Skill' : 'Create Skill'}
                </button>
                {editItem && <button type="button" onClick={resetForm} className="rounded-3xl border border-slate-300 px-6 py-3 text-slate-700 dark:border-slate-700 dark:text-slate-200">Cancel</button>}
              </div>
              {status === 'success' && <p className="text-sm text-emerald-600 dark:text-emerald-400">Saved successfully.</p>}
              {status === 'error' && <p className="text-sm text-rose-600 dark:text-rose-400">Unable to save skill.</p>}
            </form>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-700 dark:bg-slate-900">
            <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Skills</h2>
            <div className="mt-4 space-y-3">
              {skills.map((skill) => (
                <div key={skill._id} className="flex items-center justify-between rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-950">
                  <div>
                    <p className="font-semibold text-slate-950 dark:text-white">{skill.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{skill.category} • {skill.level}%</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => beginEdit(skill)} className="rounded-full border border-slate-200 px-3 py-2 text-sm dark:border-slate-700">Edit</button>
                    <button onClick={() => handleDelete(skill._id)} className="rounded-full border border-rose-200 px-3 py-2 text-sm text-rose-600 dark:border-rose-600/30 dark:text-rose-400">Delete</button>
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

export default ManageSkills;
