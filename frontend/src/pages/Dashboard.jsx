import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';

function Dashboard({ token, user, onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: '', description: '' });
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', description: '', status: 'pending' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchTasks = async () => {
    try {
      const res = await axios.get(`${API_BASE}/tasks`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(res.data);
    } catch (err) {
      if (err.response?.status === 401) onLogout();
      setError('Failed to fetch tasks');
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleEditChange = e => setEditForm({ ...editForm, [e.target.name]: e.target.value });

  const handleCreate = async e => {
    e.preventDefault();
    setError(''); setSuccess('');
    try {
      await axios.post(`${API_BASE}/tasks`, form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess('Task created');
      setForm({ title: '', description: '' });
      fetchTasks();
    } catch (err) {
      if (err.response?.status === 401) onLogout();
      setError('Failed to create task');
    }
  };

  const handleDelete = async id => {
    try {
      await axios.delete(`${API_BASE}/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess('Task deleted');
      fetchTasks();
    } catch (err) {
      if (err.response?.status === 401) onLogout();
      setError('Failed to delete task');
    }
  };

  const startEdit = task => {
    setEditingTaskId(task._id);
    setEditForm({
      title: task.title || '',
      description: task.description || '',
      status: task.status || 'pending'
    });
    setError('');
    setSuccess('');
  };

  const cancelEdit = () => {
    setEditingTaskId(null);
    setEditForm({ title: '', description: '', status: 'pending' });
  };

  const handleUpdate = async id => {
    setError(''); setSuccess('');
    try {
      await axios.put(`${API_BASE}/tasks/${id}`, editForm, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess('Task updated');
      cancelEdit();
      fetchTasks();
    } catch (err) {
      if (err.response?.status === 401) onLogout();
      setError(err.response?.data?.error || 'Failed to update task');
    }
  };

  return (
    <div className="dashboard-shell">
      <style>{`
        .dashboard-shell {
          --bg-1: #0f172a;
          --bg-2: #1e293b;
          --card: rgba(255, 255, 255, 0.08);
          --card-strong: rgba(255, 255, 255, 0.14);
          --text: #e2e8f0;
          --muted: #94a3b8;
          --accent: #22d3ee;
          --ok: #22c55e;
          --danger: #ef4444;
          min-height: 100vh;
          background: radial-gradient(circle at 20% 10%, #155e75 0%, transparent 35%),
                      radial-gradient(circle at 80% 90%, #1d4ed8 0%, transparent 35%),
                      linear-gradient(160deg, var(--bg-1), var(--bg-2));
          color: var(--text);
          padding: clamp(1rem, 3vw, 2.5rem);
          font-family: "Segoe UI", "Helvetica Neue", sans-serif;
        }
        .dashboard-card {
          max-width: 980px;
          margin: 0 auto;
          background: var(--card);
          border: 1px solid var(--card-strong);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          box-shadow: 0 20px 45px rgba(2, 6, 23, 0.45);
          padding: clamp(1rem, 2.6vw, 2rem);
          animation: fadeUp 450ms ease-out;
        }
        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }
        .dashboard-header h2 {
          margin: 0;
          font-size: clamp(1.25rem, 2vw, 1.8rem);
          letter-spacing: 0.3px;
        }
        .role-chip {
          display: inline-block;
          margin-left: 0.5rem;
          font-size: 0.8rem;
          color: #0f172a;
          background: linear-gradient(135deg, #67e8f9, #22d3ee);
          padding: 0.25rem 0.55rem;
          border-radius: 999px;
          text-transform: uppercase;
          font-weight: 700;
        }
        .task-form {
          display: grid;
          grid-template-columns: 1fr 1fr auto;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }
        .task-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: grid;
          gap: 0.75rem;
        }
        .task-item {
          background: rgba(15, 23, 42, 0.55);
          border: 1px solid rgba(148, 163, 184, 0.2);
          border-radius: 12px;
          padding: 0.85rem;
          transition: transform 180ms ease, border-color 180ms ease;
        }
        .task-item:hover {
          transform: translateY(-2px);
          border-color: rgba(34, 211, 238, 0.65);
        }
        .task-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }
        .task-title {
          font-weight: 600;
        }
        .status-badge {
          font-size: 0.75rem;
          text-transform: uppercase;
          border-radius: 999px;
          padding: 0.15rem 0.55rem;
          margin-left: 0.4rem;
          font-weight: 700;
        }
        .status-pending {
          color: #fef3c7;
          background: rgba(245, 158, 11, 0.2);
        }
        .status-completed {
          color: #dcfce7;
          background: rgba(34, 197, 94, 0.2);
        }
        .actions {
          display: flex;
          gap: 0.5rem;
        }
        .msg {
          border-radius: 10px;
          padding: 0.65rem 0.75rem;
          margin-bottom: 0.8rem;
          font-size: 0.92rem;
        }
        .msg-error {
          color: #fecaca;
          background: rgba(239, 68, 68, 0.15);
          border: 1px solid rgba(239, 68, 68, 0.4);
        }
        .msg-success {
          color: #bbf7d0;
          background: rgba(34, 197, 94, 0.14);
          border: 1px solid rgba(34, 197, 94, 0.4);
        }
        .dashboard-shell input,
        .dashboard-shell select,
        .dashboard-shell button {
          border-radius: 10px;
          border: 1px solid rgba(148, 163, 184, 0.4);
          padding: 0.6rem 0.7rem;
          font-size: 0.94rem;
          outline: none;
        }
        .dashboard-shell input,
        .dashboard-shell select {
          background: rgba(15, 23, 42, 0.7);
          color: var(--text);
        }
        .dashboard-shell input:focus,
        .dashboard-shell select:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px rgba(34, 211, 238, 0.2);
        }
        .dashboard-shell button {
          cursor: pointer;
          background: linear-gradient(135deg, #0ea5e9, #22d3ee);
          color: #06202a;
          border: none;
          font-weight: 700;
          transition: transform 150ms ease, filter 150ms ease;
        }
        .dashboard-shell button:hover {
          transform: translateY(-1px);
          filter: brightness(1.05);
        }
        .dashboard-shell button:active {
          transform: translateY(0);
        }
        .dashboard-shell button.secondary {
          background: rgba(148, 163, 184, 0.22);
          color: var(--text);
          border: 1px solid rgba(148, 163, 184, 0.45);
        }
        .dashboard-shell button.danger {
          background: rgba(239, 68, 68, 0.86);
          color: #fff;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 780px) {
          .task-form {
            grid-template-columns: 1fr;
          }
          .task-row {
            flex-direction: column;
            align-items: flex-start;
          }
          .actions {
            width: 100%;
          }
          .actions button {
            flex: 1;
          }
        }
      `}</style>

      <section className="dashboard-card">
        <header className="dashboard-header">
          <h2>
            Dashboard
            <span className="role-chip">{user?.role}</span>
          </h2>
          <button className="secondary" onClick={onLogout}>Logout</button>
        </header>
        <form className="task-form" onSubmit={handleCreate}>
          <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
          <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
          <button type="submit">Add Task</button>
        </form>
        {error && <div className="msg msg-error">{error}</div>}
        {success && <div className="msg msg-success">{success}</div>}
        <ul className="task-list">
        {tasks.map(task => (
          <li key={task._id} className="task-item">
            {editingTaskId === task._id ? (
              <div className="task-form">
                <input
                  name="title"
                  placeholder="Title"
                  value={editForm.title}
                  onChange={handleEditChange}
                />
                <input
                  name="description"
                  placeholder="Description"
                  value={editForm.description}
                  onChange={handleEditChange}
                />
                <select name="status" value={editForm.status} onChange={handleEditChange}>
                  <option value="pending">pending</option>
                  <option value="completed">completed</option>
                </select>
                <div className="actions">
                  <button type="button" onClick={() => handleUpdate(task._id)}>Save</button>
                  <button type="button" className="secondary" onClick={cancelEdit}>Cancel</button>
                </div>
              </div>
            ) : (
              <div className="task-row">
                <div>
                  <span className="task-title">{task.title}</span>
                  <span className={`status-badge ${task.status === 'completed' ? 'status-completed' : 'status-pending'}`}>
                    {task.status}
                  </span>
                </div>
                <div className="actions">
                  <button type="button" className="secondary" onClick={() => startEdit(task)}>Edit</button>
                  <button type="button" className="danger" onClick={() => handleDelete(task._id)}>Delete</button>
                </div>
              </div>
            )}
          </li>
        ))}
        </ul>
      </section>
    </div>
  );
}

export default Dashboard;
