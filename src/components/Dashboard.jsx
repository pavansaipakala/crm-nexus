import React from 'react';

export default function Dashboard({ contacts, deals, activities, tasks, toggleTask }) {
  // Calculations
  const totalContacts = contacts.length;
  const activeDeals = deals.filter(d => d.stage !== 'won' && d.stage !== 'lost').length;
  
  const totalPipeline = deals
    .filter(d => d.stage !== 'lost')
    .reduce((sum, d) => sum + d.value, 0);

  const wonDeals = deals.filter(d => d.stage === 'won');
  const lostDeals = deals.filter(d => d.stage === 'lost');
  const totalClosed = wonDeals.length + lostDeals.length;
  const winRate = totalClosed > 0 ? Math.round((wonDeals.length / totalClosed) * 100) : 0;

  // Pipeline stage breakdown
  const stages = ['qualified', 'contacted', 'proposal', 'negotiating', 'won'];
  const stageStats = stages.map(stage => {
    const stageDeals = deals.filter(d => d.stage === stage);
    const count = stageDeals.length;
    const value = stageDeals.reduce((sum, d) => sum + d.value, 0);
    return { stage, count, value };
  });

  const maxStageValue = Math.max(...stageStats.map(s => s.value), 1);

  // Format currency
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  // Get active tasks (max 4)
  const activeTasks = tasks.filter(t => !t.done).slice(0, 4);

  return (
    <div>
      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card accent">
          <div className="stat-header">
            <span>Pipeline Value</span>
            <div className="stat-icon">💵</div>
          </div>
          <div className="stat-value">{formatCurrency(totalPipeline)}</div>
          <div className="stat-change up">
            <span>↑ 12.4%</span> vs last month
          </div>
        </div>

        <div className="stat-card success">
          <div className="stat-header">
            <span>Win Rate</span>
            <div className="stat-icon">🏆</div>
          </div>
          <div className="stat-value">{winRate}%</div>
          <div className="stat-change up">
            <span>↑ 4.2%</span> vs last month
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span>Active Deals</span>
            <div className="stat-icon">🤝</div>
          </div>
          <div className="stat-value">{activeDeals}</div>
          <div className="stat-change down">
            <span>↓ 2</span> vs last month
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span>Total Contacts</span>
            <div className="stat-icon">👥</div>
          </div>
          <div className="stat-value">{totalContacts}</div>
          <div className="stat-change up">
            <span>↑ {totalContacts > 4 ? '+3' : '+0'}</span> this week
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="dashboard-grid">
        {/* Left Side: Pipeline & Tasks */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Pipeline Visual */}
          <div className="dashboard-panel">
            <div className="panel-header">
              <h3 className="panel-title">📈 Pipeline Stage Value</h3>
              <span className="user-role">Interactive summary</span>
            </div>
            <div className="pipeline-visual">
              {stageStats.map(s => {
                const percentage = Math.round((s.value / maxStageValue) * 100);
                return (
                  <div className="pipeline-row" key={s.stage}>
                    <div className="pipeline-label">
                      <span style={{ textTransform: 'capitalize', fontWeight: '500' }}>
                        {s.stage} ({s.count} {s.count === 1 ? 'deal' : 'deals'})
                      </span>
                      <strong>{formatCurrency(s.value)}</strong>
                    </div>
                    <div className="pipeline-bar-wrapper">
                      <div 
                        className="pipeline-bar-fill" 
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pending Tasks */}
          <div className="dashboard-panel">
            <div className="panel-header">
              <h3 className="panel-title">📅 Due Tasks</h3>
              <span className="user-role">{tasks.filter(t => !t.done).length} remaining</span>
            </div>
            {activeTasks.length > 0 ? (
              <div className="task-list">
                {activeTasks.map(t => (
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
                    <span className={`task-due ${new Date(t.dueDate) <= new Date() ? 'overdue' : ''}`}>
                      {t.dueDate}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state" style={{ padding: '24px' }}>
                <div className="empty-title">All tasks completed!</div>
                <div className="empty-desc">You are completely caught up for today.</div>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Activity Feed */}
        <div className="dashboard-panel">
          <div className="panel-header">
            <h3 className="panel-title">⚡ Recent Activity</h3>
            <span className="user-role">Live updates</span>
          </div>
          <div className="activity-feed">
            {activities.length > 0 ? (
              activities.map(a => (
                <div className="activity-item" key={a.id}>
                  <div className={`activity-badge ${a.type}`}>
                    {a.type === 'note' && '📝'}
                    {a.type === 'deal' && '💼'}
                    {a.type === 'task' && '✅'}
                    {a.type === 'contact' && '👤'}
                  </div>
                  <div className="activity-details">
                    <span 
                      className="activity-text" 
                      dangerouslySetInnerHTML={{ __html: a.message }}
                    />
                    <span className="activity-meta">{a.timestamp}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <div className="empty-title">No recent activity</div>
                <div className="empty-desc">Activities will appear here as you update records.</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
