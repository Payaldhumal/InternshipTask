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
    <div>
      <h2>Dashboard ({user?.role})</h2>
      <button onClick={onLogout}>Logout</button>
      <form onSubmit={handleCreate}>
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
        <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
        <button type="submit">Add Task</button>
      </form>
      {error && <div style={{color:'red'}}>{error}</div>}
      {success && <div style={{color:'green'}}>{success}</div>}
      <ul>
        {tasks.map(task => (
          <li key={task._id}>
            {editingTaskId === task._id ? (
              <>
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
                <button onClick={() => handleUpdate(task._id)}>Save</button>
                <button onClick={cancelEdit}>Cancel</button>
              </>
            ) : (
              <>
                <b>{task.title}</b> - {task.status}
                <button onClick={() => startEdit(task)}>Edit</button>
                <button onClick={() => handleDelete(task._id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
