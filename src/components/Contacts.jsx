import React, { useState } from 'react';

export default function Contacts({ contacts, companies, addContact, updateContact, deleteContact }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [companyFilter, setCompanyFilter] = useState('all');
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyId, setCompanyId] = useState('');
  const [status, setStatus] = useState('prospect');

  const openAddModal = () => {
    setEditId(null);
    setName('');
    setEmail('');
    setPhone('');
    setCompanyId(companies[0]?.id || '');
    setStatus('prospect');
    setIsModalOpen(true);
  };

  const openEditModal = (contact) => {
    setEditId(contact.id);
    setName(contact.name);
    setEmail(contact.email);
    setPhone(contact.phone);
    setCompanyId(contact.companyId || '');
    setStatus(contact.status || 'prospect');
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) return;

    const selectedComp = companies.find(c => c.id === companyId);
    const companyName = selectedComp ? selectedComp.name : '';

    const contactData = {
      name,
      email,
      phone,
      companyId,
      companyName,
      status
    };

    if (editId) {
      updateContact({ ...contactData, id: editId, createdAt: contacts.find(c => c.id === editId).createdAt });
    } else {
      addContact(contactData);
    }
    setIsModalOpen(false);
  };

  // Filter logic
  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = contact.name.toLowerCase().includes(search.toLowerCase()) || 
                          contact.email.toLowerCase().includes(search.toLowerCase()) || 
                          (contact.phone && contact.phone.includes(search));
    
    const matchesStatus = statusFilter === 'all' || contact.status === statusFilter;
    const matchesCompany = companyFilter === 'all' || contact.companyId === companyFilter;
    
    return matchesSearch && matchesStatus && matchesCompany;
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
            placeholder="Search contacts..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filters-wrapper">
          {/* Status Filter */}
          <select 
            className="select-filter" 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Statuses</option>
            <option value="prospect">Prospect</option>
            <option value="contacted">Contacted</option>
            <option value="customer">Customer</option>
            <option value="partner">Partner</option>
          </select>

          {/* Company Filter */}
          <select 
            className="select-filter" 
            value={companyFilter}
            onChange={(e) => setCompanyFilter(e.target.value)}
          >
            <option value="all">All Companies</option>
            {companies.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>

          <button className="btn btn-primary" onClick={openAddModal}>
            <span>+</span> Add Contact
          </button>
        </div>
      </div>

      {/* Contacts Table */}
      <div className="table-card">
        {filteredContacts.length > 0 ? (
          <table className="crm-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Company</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredContacts.map(c => (
                <tr key={c.id}>
                  <td className="col-primary">{c.name}</td>
                  <td>{c.email}</td>
                  <td>{c.phone || '—'}</td>
                  <td>{c.companyName || '—'}</td>
                  <td>
                    <span className={`badge ${c.status}`}>
                      {c.status}
                    </span>
                  </td>
                  <td>{new Date(c.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon" onClick={() => openEditModal(c)} title="Edit Contact">
                        ✏️
                      </button>
                      <button className="btn-icon delete" onClick={() => deleteContact(c.id)} title="Delete Contact">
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
            <div className="empty-icon">👥</div>
            <div className="empty-title">No contacts found</div>
            <div className="empty-desc">Try clearing filters or search query to find your leads.</div>
          </div>
        )}
      </div>

      {/* Add / Edit Contact Modal Overlay */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">{editId ? 'Edit Contact' : 'New Contact'}</h3>
              <button className="btn-icon" onClick={() => setIsModalOpen(false)}>✕</button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input 
                  type="text" 
                  className="form-control" 
                  required
                  placeholder="e.g. Jane Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input 
                  type="email" 
                  className="form-control" 
                  required
                  placeholder="e.g. jane@doe.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input 
                  type="tel" 
                  className="form-control" 
                  placeholder="e.g. +1 (555) 000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Company</label>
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
                <label className="form-label">Relationship Status</label>
                <select 
                  className="form-control"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="prospect">Prospect</option>
                  <option value="contacted">Contacted</option>
                  <option value="customer">Customer</option>
                  <option value="partner">Partner</option>
                </select>
              </div>

              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editId ? 'Save Changes' : 'Create Contact'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
