import React, { useState } from 'react';

export default function Tasks({ tasks, addTask, toggleTask, deleteTask }) {
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [filter, setFilter] = useState('all'); // all, pending, completed

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;

    addTask({
      title,
      dueDate: dueDate || new Date().toISOString().split('T')[0]
    });

    setTitle('');
    setDueDate('');
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'pending') return !t.done;
    if (filter === 'completed') return t.done;
    return true;
  });

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', alignItems: 'start' }}>
      {/* Left: Tasks List */}
      <div className="dashboard-panel">
        <div className="panel-header" style={{ flexWrap: 'wrap', gap: '12px' }}>
          <h3 className="panel-title">📋 Task Checklist ({filteredTasks.length})</h3>
          
          <div className="filters-wrapper">
            <button 
              className={`btn btn-secondary ${filter === 'all' ? 'btn-primary' : ''}`} 
              style={{ padding: '6px 12px', fontSize: '0.8rem' }}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button 
              className={`btn btn-secondary ${filter === 'pending' ? 'btn-primary' : ''}`} 
              style={{ padding: '6px 12px', fontSize: '0.8rem' }}
              onClick={() => setFilter('pending')}
            >
              Pending
            </button>
            <button 
              className={`btn btn-secondary ${filter === 'completed' ? 'btn-primary' : ''}`} 
              style={{ padding: '6px 12px', fontSize: '0.8rem' }}
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>
          </div>
        </div>

        {filteredTasks.length > 0 ? (
          <div className="task-list">
            {filteredTasks.map(t => (
              <div className="task-item" key={t.id}>
                <div className="task-checkbox-wrapper">
                  <input 
                    type="checkbox" 
                    className="task-checkbox" 
                    checked={t.done} 
                    onChange={() => toggleTask(t.id)} 
                  />
                </div>
                <span className="task-text">{t.title}</span>
                <span className={`task-due ${!t.done && new Date(t.dueDate) <= new Date() ? 'overdue' : ''}`}>
                  📅 {t.dueDate}
                </span>
                <button className="btn-icon delete" onClick={() => deleteTask(t.id)} title="Delete Task">
                  🗑️
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">✅</div>
            <div className="empty-title">No tasks in this list</div>
            <div className="empty-desc">Create tasks on the right panel to populate this view.</div>
          </div>
        )}
      </div>

      {/* Right: Add Task Form */}
      <div className="dashboard-panel">
        <div className="panel-header">
          <h3 className="panel-title">➕ Create Task</h3>
        </div>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Task Description *</label>
            <input 
              type="text" 
              className="form-control" 
              required
              placeholder="e.g. Call client for feedback"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Due Date</label>
            <input 
              type="date" 
              className="form-control"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '8px' }}>
            Add Task
          </button>
        </form>
      </div>
    </div>
  );
}
