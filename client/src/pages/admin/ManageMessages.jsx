import { useEffect, useState } from 'react';
import AdminNav from '../../components/AdminNav';
import { fetchMessages, deleteMessage } from '../../services/portfolioService';

const ManageMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadMessages = async () => {
    setLoading(true);
    try {
      const response = await fetchMessages({ limit: 100 });
      setMessages(response.data.data.contacts || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadMessages(); }, []);

  const handleDelete = async (id) => {
    await deleteMessage(id);
    loadMessages();
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <AdminNav />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-900">
          <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Contact Messages</h2>
          {loading ? (
            <p className="mt-4 text-slate-600 dark:text-slate-300">Loading messages...</p>
          ) : (
            <div className="mt-6 space-y-4">
              {messages.length === 0 && <p className="text-slate-600 dark:text-slate-300">No messages yet.</p>}
              {messages.map((message) => (
                <div key={message._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-950">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold text-slate-950 dark:text-white">{message.name}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{message.email} — {message.subject}</p>
                    </div>
                    <button onClick={() => handleDelete(message._id)} className="rounded-full border border-rose-200 px-4 py-2 text-sm text-rose-600 transition hover:bg-rose-50 dark:border-rose-600/30 dark:text-rose-400 dark:hover:bg-rose-950">
                      Delete
                    </button>
                  </div>
                  <p className="mt-4 text-slate-600 dark:text-slate-300">{message.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageMessages;
