import { useState, useEffect } from 'react';

const INITIAL_COMPANIES = [
  { id: 'comp-1', name: 'Acme Corp', domain: 'acme.com', industry: 'SaaS', employees: '150', type: 'Partner' },
  { id: 'comp-2', name: 'Globex Corp', domain: 'globex.io', industry: 'Industrial', employees: '1200', type: 'Customer' },
  { id: 'comp-3', name: 'Tesla Inc', domain: 'tesla.com', industry: 'Automotive', employees: '120000', type: 'Prospect' },
  { id: 'comp-4', name: 'Stark Industries', domain: 'stark.com', industry: 'Defense', employees: '5000', type: 'Prospect' }
];

const INITIAL_CONTACTS = [
  { id: 'cont-1', name: 'Gagan Manku', email: 'gagan@acme.com', phone: '+1 (555) 019-2834', companyId: 'comp-1', companyName: 'Acme Corp', status: 'customer', createdAt: '2026-07-09T10:00:00.000Z' },
  { id: 'cont-2', name: 'Sarah Connor', email: 'sarah@globex.io', phone: '+1 (555) 043-9821', companyId: 'comp-2', companyName: 'Globex Corp', status: 'prospect', createdAt: '2026-07-08T14:30:00.000Z' },
  { id: 'cont-3', name: 'Elon Musk', email: 'elon@tesla.com', phone: '+1 (555) 420-6969', companyId: 'comp-3', companyName: 'Tesla Inc', status: 'prospect', createdAt: '2026-07-07T09:15:00.000Z' },
  { id: 'cont-4', name: 'Pepper Potts', email: 'pepper@stark.com', phone: '+1 (555) 901-2093', companyId: 'comp-4', companyName: 'Stark Industries', status: 'partner', createdAt: '2026-07-09T12:00:00.000Z' }
];

const INITIAL_DEALS = [
  { id: 'deal-1', title: 'Enterprise License Sale', value: 120000, stage: 'won', contactId: 'cont-1', companyId: 'comp-1', closeDate: '2026-07-31' },
  { id: 'deal-2', title: 'API Integration Project', value: 45000, stage: 'negotiating', contactId: 'cont-4', companyId: 'comp-4', closeDate: '2026-08-15' },
  { id: 'deal-3', title: 'CRM Consulting Services', value: 15000, stage: 'proposal', contactId: 'cont-2', companyId: 'comp-2', closeDate: '2026-09-01' },
  { id: 'deal-4', title: 'Fleet Electrification Program', value: 350000, stage: 'qualified', contactId: 'cont-3', companyId: 'comp-3', closeDate: '2026-12-31' }
];

const INITIAL_TASKS = [
  { id: 'task-1', title: 'Call Gagan Manku to review contract', done: false, dueDate: '2026-07-12' },
  { id: 'task-2', title: 'Send project proposal to Sarah Connor', done: true, dueDate: '2026-07-09' },
  { id: 'task-3', title: 'Setup fleet demo with Elon Musk', done: false, dueDate: '2026-07-15' },
  { id: 'task-4', title: 'Prepare Q3 partnership slides', done: false, dueDate: '2026-07-20' }
];

const INITIAL_ACTIVITIES = [
  { id: 'act-1', type: 'deal', message: 'Deal <strong>Enterprise License Sale</strong> was created', timestamp: '2 hours ago' },
  { id: 'act-2', type: 'contact', message: 'New Contact <strong>Gagan Manku</strong> was added', timestamp: '4 hours ago' },
  { id: 'act-3', type: 'task', message: 'Completed Task: <strong>Send project proposal to Sarah Connor</strong>', timestamp: '1 day ago' },
  { id: 'act-4', type: 'note', message: 'Added a note: <em>Elon seems very interested in the custom API endpoints.</em>', timestamp: '2 days ago' }
];

export function useCRMData() {
  const [contacts, setContacts] = useState(() => {
    const local = localStorage.getItem('crm_contacts');
    return local ? JSON.parse(local) : INITIAL_CONTACTS;
  });

  const [companies, setCompanies] = useState(() => {
    const local = localStorage.getItem('crm_companies');
    return local ? JSON.parse(local) : INITIAL_COMPANIES;
  });

  const [deals, setDeals] = useState(() => {
    const local = localStorage.getItem('crm_deals');
    return local ? JSON.parse(local) : INITIAL_DEALS;
  });

  const [tasks, setTasks] = useState(() => {
    const local = localStorage.getItem('crm_tasks');
    return local ? JSON.parse(local) : INITIAL_TASKS;
  });

  const [activities, setActivities] = useState(() => {
    const local = localStorage.getItem('crm_activities');
    return local ? JSON.parse(local) : INITIAL_ACTIVITIES;
  });

  // Sync state to LocalStorage
  useEffect(() => {
    localStorage.setItem('crm_contacts', JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    localStorage.setItem('crm_companies', JSON.stringify(companies));
  }, [companies]);

  useEffect(() => {
    localStorage.setItem('crm_deals', JSON.stringify(deals));
  }, [deals]);

  useEffect(() => {
    localStorage.setItem('crm_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('crm_activities', JSON.stringify(activities));
  }, [activities]);

  // Log activity helper
  const logActivity = (type, message) => {
    const newActivity = {
      id: `act-${Date.now()}`,
      type,
      message,
      timestamp: 'Just now'
    };
    setActivities(prev => [newActivity, ...prev.slice(0, 19)]); // Keep last 20
  };

  // Contacts Actions
  const addContact = (contact) => {
    const newContact = {
      ...contact,
      id: `cont-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setContacts(prev => [newContact, ...prev]);
    logActivity('contact', `New Contact <strong>${contact.name}</strong> was added`);
  };

  const updateContact = (updatedContact) => {
    setContacts(prev => prev.map(c => c.id === updatedContact.id ? updatedContact : c));
    logActivity('contact', `Contact <strong>${updatedContact.name}</strong> details were updated`);
  };

  const deleteContact = (id) => {
    const contact = contacts.find(c => c.id === id);
    setContacts(prev => prev.filter(c => c.id !== id));
    if (contact) {
      logActivity('contact', `Contact <strong>${contact.name}</strong> was deleted`);
    }
  };

  // Companies Actions
  const addCompany = (company) => {
    const newCompany = {
      ...company,
      id: `comp-${Date.now()}`
    };
    setCompanies(prev => [newCompany, ...prev]);
    logActivity('contact', `New Company <strong>${company.name}</strong> was registered`);
  };

  const deleteCompany = (id) => {
    const company = companies.find(c => c.id === id);
    setCompanies(prev => prev.filter(c => c.id !== id));
    if (company) {
      logActivity('contact', `Company <strong>${company.name}</strong> was deleted`);
    }
  };

  // Deals Actions
  const addDeal = (deal) => {
    const newDeal = {
      ...deal,
      id: `deal-${Date.now()}`,
      value: parseFloat(deal.value) || 0
    };
    setDeals(prev => [newDeal, ...prev]);
    logActivity('deal', `Deal <strong>${deal.title}</strong> was created`);
  };

  const updateDealStage = (id, newStage) => {
    setDeals(prev => prev.map(d => {
      if (d.id === id) {
        if (d.stage !== newStage) {
          logActivity('deal', `Deal <strong>${d.title}</strong> moved to stage <strong>${newStage.toUpperCase()}</strong>`);
        }
        return { ...d, stage: newStage };
      }
      return d;
    }));
  };

  const deleteDeal = (id) => {
    const deal = deals.find(d => d.id === id);
    setDeals(prev => prev.filter(d => d.id !== id));
    if (deal) {
      logActivity('deal', `Deal <strong>${deal.title}</strong> was deleted`);
    }
  };

  // Tasks Actions
  const addTask = (task) => {
    const newTask = {
      ...task,
      id: `task-${Date.now()}`,
      done: false
    };
    setTasks(prev => [newTask, ...prev]);
    logActivity('task', `Task <strong>${task.title}</strong> was created`);
  };

  const toggleTask = (id) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const nextState = !t.done;
        logActivity('task', nextState ? `Completed Task: <strong>${t.title}</strong>` : `Reopened Task: <strong>${t.title}</strong>`);
        return { ...t, done: nextState };
      }
      return t;
    }));
  };

  const deleteTask = (id) => {
    const task = tasks.find(t => t.id === id);
    setTasks(prev => prev.filter(t => t.id !== id));
    if (task) {
      logActivity('task', `Task <strong>${task.title}</strong> was deleted`);
    }
  };

  return {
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
  };
}
