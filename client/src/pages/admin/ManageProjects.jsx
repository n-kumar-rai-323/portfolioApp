import { useEffect, useState } from 'react';
import AdminNav from '../../components/AdminNav';
import { fetchProjects, createProject, updateProject, deleteProject } from '../../services/portfolioService';

const initialProject = { title: '', description: '', technologies: [], liveLink: '', repoLink: '', imageUrl: '' };

const ManageProjects = () => {
  const [projects, setProjects] = useState([]);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(initialProject);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState(null);

  const loadProjects = async () => {
    setLoading(true);
    try {
      const response = await fetchProjects({ limit: 50 });
      setProjects(response.data.data.projects || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const resetForm = () => {
    setEditItem(null);
    setForm(initialProject);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (name === 'technologies') {
      setForm((prev) => ({ ...prev, technologies: value.split(',').map((item) => item.trim()).filter(Boolean) }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('saving');
    try {
      if (editItem) {
        await updateProject(editItem._id, form);
      } else {
        await createProject(form);
      }
      setStatus('success');
      resetForm();
      loadProjects();
    } catch (error) {
      setStatus('error');
    }
  };

  const handleEdit = (project) => {
    setEditItem(project);
    setForm({
      title: project.title,
      description: project.description,
      technologies: project.technologies || [],
      liveLink: project.liveLink || '',
      repoLink: project.repoLink || '',
      imageUrl: project.imageUrl || '',
    });
  };

  const handleRemove = async (id) => {
    await deleteProject(id);
    loadProjects();
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <AdminNav />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-900">
            <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">{editItem ? 'Edit Project' : 'Create Project'}</h2>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" required />
              <textarea name="description" value={form.description} onChange={handleChange} rows="4" placeholder="Description" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" required />
              <input name="technologies" value={form.technologies.join(', ')} onChange={handleChange} placeholder="Technologies (comma separated)" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
              <input name="liveLink" value={form.liveLink} onChange={handleChange} placeholder="Live demo URL" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
              <input name="repoLink" value={form.repoLink} onChange={handleChange} placeholder="GitHub URL" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
              <input name="imageUrl" value={form.imageUrl} onChange={handleChange} placeholder="Image URL" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
              <div className="flex flex-wrap gap-4">
                <button type="submit" className="rounded-3xl bg-slate-900 px-6 py-3 text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200">
                  {status === 'saving' ? 'Saving...' : editItem ? 'Update' : 'Create'}
                </button>
                {editItem && (
                  <button type="button" onClick={resetForm} className="rounded-3xl border border-slate-300 px-6 py-3 text-slate-700 transition hover:border-slate-400 dark:border-slate-700 dark:text-slate-200">
                    Cancel
                  </button>
                )}
              </div>
              {status === 'success' && <p className="text-sm text-emerald-600 dark:text-emerald-400">Saved successfully.</p>}
              {status === 'error' && <p className="text-sm text-rose-600 dark:text-rose-400">Unable to save project.</p>}
            </form>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-700 dark:bg-slate-900">
              <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Projects</h2>
              {loading ? (
                <p className="mt-4 text-slate-600 dark:text-slate-300">Loading projects...</p>
              ) : (
                <div className="mt-4 space-y-4">
                  {projects.map((project) => (
                    <div key={project._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-semibold text-slate-950 dark:text-white">{project.title}</p>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{project.technologies?.join(', ')}</p>
                        </div>
                        <div className="flex gap-2">
                          <button type="button" onClick={() => handleEdit(project)} className="rounded-full border border-slate-200 px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
                            Edit
                          </button>
                          <button type="button" onClick={() => handleRemove(project._id)} className="rounded-full border border-rose-200 px-3 py-2 text-sm text-rose-600 transition hover:bg-rose-50 dark:border-rose-600/30 dark:text-rose-400 dark:hover:bg-rose-950">
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageProjects;
