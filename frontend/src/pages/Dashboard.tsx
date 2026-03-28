import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Plus, Edit2, Trash2, LogOut, CheckCircle, Clock } from 'lucide-react';

interface Task {
  _id: string;
  title: string;
  description: string;
  status: string;
  user: { _id: string, name: string };
  createdAt: string;
}

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('pending');

  const fetchTasks = async () => {
    try {
      const response = await api.get('/tasks');
      setTasks(response.data);
    } catch (error) {
      console.error('Failed to fetch tasks', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleLogout = () => {
    logout();
  };

  const openModal = (task?: Task) => {
    if (task) {
      setCurrentTask(task);
      setTitle(task.title);
      setDescription(task.description);
      setStatus(task.status);
    } else {
      setCurrentTask(null);
      setTitle('');
      setDescription('');
      setStatus('pending');
    }
    setIsModalOpen(true);
  };

  const saveTask = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (currentTask) {
        await api.put(`/tasks/${currentTask._id}`, { title, description, status });
      } else {
        await api.post('/tasks', { title, description, status });
      }
      setIsModalOpen(false);
      fetchTasks();
    } catch (error) {
      console.error('Failed to save task', error);
    }
  };

  const deleteTask = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await api.delete(`/tasks/${id}`);
        fetchTasks();
      } catch (error) {
        console.error('Failed to delete task', error);
      }
    }
  };

  return (
    <div className="container">
      <div className="dashboard-header">
        <div>
          <h2>Task Dashboard</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Manage your workspace items efficiently</p>
        </div>
        <div className="user-info">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
            <span style={{ fontWeight: 600 }}>{user?.name}</span>
            <span className="role-badge">{user?.role}</span>
          </div>
          <button onClick={handleLogout} className="btn" style={{ padding: '0.5rem', background: 'rgba(239, 68, 68, 0.2)', color: '#fca5a5' }}>
            <LogOut size={20} />
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 500 }}>{user?.role === 'admin' ? 'All System Tasks' : 'Your Tasks'}</h3>
        <button onClick={() => openModal()} className="btn btn-primary" style={{ width: 'auto', padding: '0.5rem 1rem', display: 'flex', gap: '0.5rem' }}>
          <Plus size={18} /> New Task
        </button>
      </div>

      {loading ? (
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <div style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}><CheckCircle size={48} /></div>
          <h3>All caught up!</h3>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>You don't have any pending tasks. Take a rest or create a new one.</p>
        </div>
      ) : (
        <div className="task-grid">
          {tasks.map(task => (
            <div key={task._id} className="task-card glass-panel" onClick={() => openModal(task)}>
              <span className={`task-status status-${task.status}`}>{task.status.replace('-', ' ')}</span>
              <h4 className="task-title">{task.title}</h4>
              <p className="task-desc">{task.description}</p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <Clock size={14} /> {new Date(task.createdAt).toLocaleDateString()}
                </span>
                <div className="task-actions" style={{ marginTop: 0 }}>
                  <button className="btn" style={{ color: 'var(--accent)', background: 'transparent' }} onClick={(e) => { e.stopPropagation(); openModal(task); }}>
                    <Edit2 size={16} />
                  </button>
                  <button className="btn" style={{ color: 'var(--danger)', background: 'transparent' }} onClick={(e) => deleteTask(task._id, e)}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Form */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content glass-panel" style={{ background: '#0f172a' }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{currentTask ? 'Edit Task' : 'Create Task'}</h3>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>&times;</button>
            </div>
            <form onSubmit={saveTask}>
              <div className="form-group">
                <label className="form-label">Title</label>
                <input className="form-input" value={title} onChange={e => setTitle(e.target.value)} required placeholder="Task title..." />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-input" style={{ resize: 'vertical', minHeight: '100px' }} value={description} onChange={e => setDescription(e.target.value)} required placeholder="Task details..." />
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select className="form-input" value={status} onChange={e => setStatus(e.target.value)} style={{ appearance: 'none' }}>
                  <option value="pending" style={{ color: 'black' }}>Pending</option>
                  <option value="in-progress" style={{ color: 'black' }}>In Progress</option>
                  <option value="completed" style={{ color: 'black' }}>Completed</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Save Task</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
