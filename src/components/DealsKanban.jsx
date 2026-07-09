import React, { useState } from 'react';

export default function DealsKanban({ deals, contacts, companies, addDeal, updateDealStage, deleteDeal }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // New Deal form states
  const [title, setTitle] = useState('');
  const [value, setValue] = useState('');
  const [stage, setStage] = useState('qualified');
  const [contactId, setContactId] = useState('');
  const [companyId, setCompanyId] = useState('');
  const [closeDate, setCloseDate] = useState('');

  const STAGES = [
    { key: 'qualified', label: 'Qualified', color: '#0ea5e9' },
    { key: 'contacted', label: 'Contacted', color: '#a855f7' },
    { key: 'proposal', label: 'Proposal', color: '#f59e0b' },
    { key: 'negotiating', label: 'Negotiating', color: '#6366f1' },
    { key: 'won', label: 'Won', color: '#10b981' },
    { key: 'lost', label: 'Lost', color: '#ef4444' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !value) return;

    addDeal({
      title,
      value: parseFloat(value) || 0,
      stage,
      contactId,
      companyId,
      closeDate: closeDate || new Date().toISOString().split('T')[0]
    });

    setIsModalOpen(false);
    // Reset Form
    setTitle('');
    setValue('');
    setStage('qualified');
    setContactId('');
    setCompanyId('');
    setCloseDate('');
  };

  const getContactName = (cid) => {
    const contact = contacts.find(c => c.id === cid);
    return contact ? contact.name : '';
  };

  const getCompanyName = (compid) => {
    const company = companies.find(c => c.id === compid);
    return company ? company.name : '';
  };

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      {/* Toolbar */}
      <div className="table-toolbar">
        <div>
          <h3 className="panel-title" style={{ fontSize: '1.2rem' }}>💰 Sales Pipeline Deals</h3>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <span>+</span> Create Deal
        </button>
      </div>

      {/* Kanban Scroll Board */}
      <div className="kanban-board">
        {STAGES.map(s => {
          const stageDeals = deals.filter(d => d.stage === s.key);
          const totalVal = stageDeals.reduce((sum, d) => sum + d.value, 0);

          return (
            <div className="kanban-column" key={s.key}>
              {/* Header */}
              <div className="column-header">
                <div className="column-title">
                  <span style={{ color: s.color, fontSize: '0.65rem' }}>●</span>
                  <span>{s.label}</span>
                  <span className="column-count">{stageDeals.length}</span>
                </div>
                <span className="column-value">{formatCurrency(totalVal)}</span>
              </div>

              {/* Cards List */}
              <div className="kanban-cards">
                {stageDeals.length > 0 ? (
                  stageDeals.map(d => (
                    <div className="kanban-card" key={d.id}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div className="card-title">{d.title}</div>
                        <button 
                          className="btn-icon delete" 
                          style={{ width: '20px', height: '20px', fontSize: '0.75rem' }} 
                          onClick={() => deleteDeal(d.id)}
                          title="Delete Deal"
                        >
                          ✕
                        </button>
                      </div>

                      <div className="card-value">{formatCurrency(d.value)}</div>
                      
                      <div className="card-meta">
                        <div>
                          {getCompanyName(d.companyId) && (
                            <span style={{ display: 'block', color: 'var(--text-secondary)' }}>
                              🏢 {getCompanyName(d.companyId)}
                            </span>
                          )}
                          {getContactName(d.contactId) && (
                            <span style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.7rem' }}>
                              👤 {getContactName(d.contactId)}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="card-footer">
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                          📅 {d.closeDate}
                        </span>
                        
                        {/* Stage Selector */}
                        <select 
                          className="kanban-stage-selector" 
                          value={d.stage} 
                          onChange={(e) => updateDealStage(d.id, e.target.value)}
                        >
                          {STAGES.map(st => (
                            <option key={st.key} value={st.key}>{st.label}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))
                ) : (
                  <div 
                    className="empty-state" 
                    style={{ 
                      padding: '16px', 
                      fontSize: '0.8rem', 
                      borderStyle: 'dashed',
                      minHeight: '120px',
                      justifyContent: 'center' 
                    }}
                  >
                    <span style={{ fontSize: '1.2rem', opacity: 0.3 }}>💼</span>
                    <span style={{ color: 'var(--text-muted)' }}>Empty Stage</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Deal Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">New Deal</h3>
              <button className="btn-icon" onClick={() => setIsModalOpen(false)}>✕</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Deal Title *</label>
                <input 
                  type="text" 
                  className="form-control" 
                  required
                  placeholder="e.g. Enterprise License Expansion"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Deal Value (USD) *</label>
                <input 
                  type="number" 
                  className="form-control" 
                  required
                  placeholder="e.g. 50000"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Associated Company</label>
                <select 
                  className="form-control"
                  value={companyId}
                  onChange={(e) => setCompanyId(e.target.value)}
                >
                  <option value="">No Company</option>
                  {companies.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Associated Contact</label>
                <select 
                  className="form-control"
                  value={contactId}
                  onChange={(e) => setContactId(e.target.value)}
                >
                  <option value="">No Contact</option>
                  {contacts.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Stage</label>
                <select 
                  className="form-control"
                  value={stage}
                  onChange={(e) => setStage(e.target.value)}
                >
                  {STAGES.map(st => (
                    <option key={st.key} value={st.key}>{st.label}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Target Close Date</label>
                <input 
                  type="date" 
                  className="form-control"
                  value={closeDate}
                  onChange={(e) => setCloseDate(e.target.value)}
                />
              </div>

              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Create Deal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
