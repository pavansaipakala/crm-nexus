import React, { useState } from 'react';

export default function Companies({ companies, addCompany, deleteCompany }) {
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [domain, setDomain] = useState('');
  const [industry, setIndustry] = useState('SaaS');
  const [employees, setEmployees] = useState('');
  const [type, setType] = useState('Prospect');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) return;

    addCompany({
      name,
      domain,
      industry,
      employees: employees || '—',
      type
    });

    setIsModalOpen(false);
    // Reset Form
    setName('');
    setDomain('');
    setIndustry('SaaS');
    setEmployees('');
    setType('Prospect');
  };

  const filteredCompanies = companies.filter(comp => {
    return comp.name.toLowerCase().includes(search.toLowerCase()) || 
           (comp.domain && comp.domain.toLowerCase().includes(search.toLowerCase())) ||
           comp.industry.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div>
      {/* Table Toolbar */}
      <div className="table-toolbar">
        <div className="search-input-wrapper">
          <svg className="search-icon-svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input 
            type="text" 
            className="search-input" 
            placeholder="Search companies..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <span>+</span> Add Company
        </button>
      </div>

      {/* Companies Table */}
      <div className="table-card">
        {filteredCompanies.length > 0 ? (
          <table className="crm-table">
            <thead>
              <tr>
                <th>Company Name</th>
                <th>Domain</th>
                <th>Industry</th>
                <th>Employees</th>
                <th>Type</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCompanies.map(c => (
                <tr key={c.id}>
                  <td className="col-primary">{c.name}</td>
                  <td>
                    {c.domain ? (
                      <a 
                        href={`https://${c.domain}`} 
                        target="_blank" 
                        rel="noreferrer"
                        style={{ color: 'var(--accent-light)', textDecoration: 'none' }}
                      >
                        {c.domain} ↗
                      </a>
                    ) : '—'}
                  </td>
                  <td>{c.industry}</td>
                  <td>{c.employees}</td>
                  <td>
                    <span className={`badge ${c.type.toLowerCase()}`}>
                      {c.type}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="btn-icon delete" 
                        onClick={() => deleteCompany(c.id)} 
                        title="Delete Company"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">🏢</div>
            <div className="empty-title">No companies found</div>
            <div className="empty-desc">Create organizations to link with your contacts.</div>
          </div>
        )}
      </div>

      {/* Add Company Modal Overlay */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">New Company</h3>
              <button className="btn-icon" onClick={() => setIsModalOpen(false)}>✕</button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Company Name *</label>
                <input 
                  type="text" 
                  className="form-control" 
                  required
                  placeholder="e.g. Stripe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Domain Website</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="e.g. stripe.com"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Industry Sector</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="e.g. SaaS, Fintech, Retail"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Employees Count</label>
                <input 
                  type="number" 
                  className="form-control" 
                  placeholder="e.g. 500"
                  value={employees}
                  onChange={(e) => setEmployees(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Company Type</label>
                <select 
                  className="form-control"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option value="Prospect">Prospect</option>
                  <option value="Customer">Customer</option>
                  <option value="Partner">Partner</option>
                  <option value="Vendor">Vendor</option>
                </select>
              </div>

              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Register Company
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
