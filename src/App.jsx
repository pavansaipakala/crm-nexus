import React, { useState } from 'react';
import { useCRMData } from './hooks/useCRMData';
import Dashboard from './components/Dashboard';
import Contacts from './components/Contacts';
import Companies from './components/Companies';
import DealsKanban from './components/DealsKanban';
import Tasks from './components/Tasks';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const {
    contacts,
    companies,
    deals,
    tasks,
    activities,
    addContact,
    updateContact,
    deleteContact,
    addCompany,
    deleteCompany,
    addDeal,
    updateDealStage,
    deleteDeal,
    addTask,
    toggleTask,
    deleteTask
  } = useCRMData();

  // Get current date string
  const currentDateString = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  return (
    <div className="app-container">
      {/* Sidebar Nav */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-icon">T</div>
          <span className="logo-text">Twenty CRM</span>
        </div>

        <nav className="sidebar-nav">
          <div 
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <span className="nav-icon">📊</span>
            <span>Dashboard</span>
          </div>

          <div 
            className={`nav-item ${activeTab === 'contacts' ? 'active' : ''}`}
            onClick={() => setActiveTab('contacts')}
          >
            <span className="nav-icon">👥</span>
            <span>Contacts</span>
          </div>

          <div 
            className={`nav-item ${activeTab === 'companies' ? 'active' : ''}`}
            onClick={() => setActiveTab('companies')}
          >
            <span className="nav-icon">🏢</span>
            <span>Companies</span>
          </div>

          <div 
            className={`nav-item ${activeTab === 'deals' ? 'active' : ''}`}
            onClick={() => setActiveTab('deals')}
          >
            <span className="nav-icon">💼</span>
            <span>Deals Pipeline</span>
          </div>

          <div 
            className={`nav-item ${activeTab === 'tasks' ? 'active' : ''}`}
            onClick={() => setActiveTab('tasks')}
          >
            <span className="nav-icon">📋</span>
            <span>Tasks</span>
          </div>
        </nav>

        <div className="sidebar-footer">
          <div className="avatar">PS</div>
          <div className="user-info">
            <span className="user-name">Pavan Sai</span>
            <span className="user-role">Administrator</span>
          </div>
        </div>
      </aside>

      {/* Main Wrapper */}
      <div className="main-wrapper">
        {/* Header */}
        <header className="header">
          <div className="header-title-section">
            <h1 style={{ textTransform: 'capitalize' }}>
              {activeTab === 'deals' ? 'Sales Pipeline' : activeTab}
            </h1>
          </div>
          <div className="header-actions">
            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              📅 {currentDateString}
            </span>
            <div 
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontSize: '1.1rem'
              }}
              title="Notifications"
            >
              🔔
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="content-body">
          {activeTab === 'dashboard' && (
            <Dashboard 
              contacts={contacts}
              deals={deals}
              activities={activities}
              tasks={tasks}
              toggleTask={toggleTask}
            />
          )}

          {activeTab === 'contacts' && (
            <Contacts 
              contacts={contacts}
              companies={companies}
              addContact={addContact}
              updateContact={updateContact}
              deleteContact={deleteContact}
            />
          )}

          {activeTab === 'companies' && (
            <Companies 
              companies={companies}
              addCompany={addCompany}
              deleteCompany={deleteCompany}
            />
          )}

          {activeTab === 'deals' && (
            <DealsKanban 
              deals={deals}
              contacts={contacts}
              companies={companies}
              addDeal={addDeal}
              updateDealStage={updateDealStage}
              deleteDeal={deleteDeal}
            />
          )}

          {activeTab === 'tasks' && (
            <Tasks 
              tasks={tasks}
              addTask={addTask}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
            />
          )}
        </main>
      </div>
    </div>
  );
}
