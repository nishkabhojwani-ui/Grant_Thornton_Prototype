import React, { createContext, useState, useCallback } from 'react'

export const AppContext = createContext()

const TRAINERS = [
  {
    id: 1,
    name: 'Ananya Sharma',
    specialisation: 'Leadership & Strategy',
    expertise: ['Executive Coaching', 'Organizational Strategy', 'Change Management'],
    yearsOfExperience: 12,
    certifications: ['PCC Coach', 'Certified Facilitator'],
    bio: 'Expert in leadership development and strategic transformations with proven track record in Fortune 500 companies',
  },
  {
    id: 2,
    name: 'Rohit Mehra',
    specialisation: 'Finance & Taxation',
    expertise: ['Financial Analysis', 'Tax Planning', 'Audit'],
    yearsOfExperience: 15,
    certifications: ['CA', 'CFA Level III'],
    bio: 'Seasoned finance professional with deep taxation expertise and international experience',
  },
  {
    id: 3,
    name: 'Priya Nair',
    specialisation: 'ESG & Sustainability',
    expertise: ['Sustainability Reporting', 'ESG Strategy', 'Climate Action'],
    yearsOfExperience: 10,
    certifications: ['ISO 14001 Lead Auditor', 'GRI Certified'],
    bio: 'Leading expert in environmental, social, and governance matters across industries',
  },
  {
    id: 4,
    name: 'Karan Bose',
    specialisation: 'Digital Transformation',
    expertise: ['AI & ML', 'Cloud Architecture', 'Process Automation'],
    yearsOfExperience: 9,
    certifications: ['AWS Solutions Architect', 'Google Cloud Professional'],
    bio: 'Digital transformation pioneer with hands-on tech expertise in enterprise systems',
  },
  {
    id: 5,
    name: 'Sunita Joshi',
    specialisation: 'Audit & Compliance',
    expertise: ['Internal Audit', 'Risk Management', 'Regulatory Compliance'],
    yearsOfExperience: 13,
    certifications: ['CIA', 'CISA'],
    bio: 'Compliance specialist with extensive audit background and regulatory expertise',
  },
  {
    id: 6,
    name: 'Vikram Patel',
    specialisation: 'Risk & Governance',
    expertise: ['Enterprise Risk', 'Board Governance', 'Cybersecurity'],
    yearsOfExperience: 14,
    certifications: ['CRISC', 'CDPSE'],
    bio: 'Risk and governance strategist with C-suite experience in major corporations',
  },
]

const CLIENTS = [
  { id: 1, name: 'Tata Consultancy Services' },
  { id: 2, name: 'HDFC Bank' },
  { id: 3, name: 'Infosys Limited' },
  { id: 4, name: 'Reliance Industries' },
  { id: 5, name: 'Mahindra Group' },
]

const PROJECTS = [
  {
    id: 1,
    name: 'Leadership Excellence Program',
    clientId: 1,
    trainerId: 1,
    status: 'In Delivery',
    startDate: '2025-04-01',
    endDate: '2025-04-20',
    revenue: 18,
    format: 'Workshop',
    topic: 'Leadership & Strategy',
    modules: [
      { id: 1, name: 'Vision & Strategy', sessions: 3, description: 'Strategic thinking and vision alignment' },
      { id: 2, name: 'Communication', sessions: 2, description: 'Effective communication skills' },
      { id: 3, name: 'Decision Making', sessions: 2, description: 'Strategic decision-making frameworks' },
    ],
    phases: [
      { name: 'Scoping', start: '2025-04-01', end: '2025-04-03', complete: 100 },
      { name: 'Content Prep', start: '2025-04-04', end: '2025-04-06', complete: 100 },
      { name: 'Delivery', start: '2025-04-07', end: '2025-04-17', complete: 60 },
      { name: 'Feedback', start: '2025-04-18', end: '2025-04-19', complete: 0 },
      { name: 'Closure', start: '2025-04-20', end: '2025-04-20', complete: 0 },
    ],
    milestones: ['Kickoff meeting completed', 'Content finalized', 'Trainer onboarded'],
    lifecycleStatus: 'In Delivery',
  },
  {
    id: 2,
    name: 'Finance for Non-Finance Managers',
    clientId: 2,
    trainerId: 2,
    status: 'In Delivery',
    startDate: '2025-04-05',
    endDate: '2025-04-18',
    revenue: 14,
    format: 'Lecture',
    topic: 'Finance & Taxation',
    modules: [
      { id: 1, name: 'Financial Statements', sessions: 2, description: 'Understanding financial statements' },
      { id: 2, name: 'Budgeting', sessions: 2, description: 'Budgeting and forecasting' },
      { id: 3, name: 'Tax Basics', sessions: 1, description: 'Tax fundamentals' },
    ],
    phases: [
      { name: 'Scoping', start: '2025-04-05', end: '2025-04-06', complete: 100 },
      { name: 'Content Prep', start: '2025-04-07', end: '2025-04-08', complete: 100 },
      { name: 'Delivery', start: '2025-04-09', end: '2025-04-16', complete: 70 },
      { name: 'Feedback', start: '2025-04-17', end: '2025-04-17', complete: 0 },
      { name: 'Closure', start: '2025-04-18', end: '2025-04-18', complete: 0 },
    ],
    milestones: ['Client kickoff', 'Agenda approved', 'Trainer ready'],
    lifecycleStatus: 'In Delivery',
  },
  {
    id: 3,
    name: 'ESG Reporting Framework',
    clientId: 3,
    trainerId: 3,
    status: 'Planning',
    startDate: '2025-04-10',
    endDate: '2025-04-25',
    revenue: 12,
    format: 'Hybrid',
    topic: 'ESG & Sustainability',
    modules: [
      { id: 1, name: 'ESG Basics', sessions: 2, description: 'ESG fundamentals' },
      { id: 2, name: 'Reporting Standards', sessions: 3, description: 'Global reporting standards' },
    ],
    phases: [
      { name: 'Scoping', start: '2025-04-10', end: '2025-04-12', complete: 30 },
      { name: 'Content Prep', start: '2025-04-13', end: '2025-04-15', complete: 0 },
      { name: 'Delivery', start: '2025-04-16', end: '2025-04-23', complete: 0 },
      { name: 'Feedback', start: '2025-04-24', end: '2025-04-24', complete: 0 },
      { name: 'Closure', start: '2025-04-25', end: '2025-04-25', complete: 0 },
    ],
    milestones: ['Scope defined', 'Content drafted'],
    lifecycleStatus: 'Scoped',
  },
  {
    id: 4,
    name: 'Digital Risk Management',
    clientId: 4,
    trainerId: 4,
    status: 'In Delivery',
    startDate: '2025-04-08',
    endDate: '2025-04-22',
    revenue: 16,
    format: 'Workshop',
    topic: 'Digital Transformation',
    modules: [
      { id: 1, name: 'Cyber Risk', sessions: 3, description: 'Cyber risk management' },
      { id: 2, name: 'Data Governance', sessions: 2, description: 'Data governance frameworks' },
    ],
    phases: [
      { name: 'Scoping', start: '2025-04-08', end: '2025-04-09', complete: 100 },
      { name: 'Content Prep', start: '2025-04-10', end: '2025-04-11', complete: 100 },
      { name: 'Delivery', start: '2025-04-12', end: '2025-04-20', complete: 50 },
      { name: 'Feedback', start: '2025-04-21', end: '2025-04-21', complete: 0 },
      { name: 'Closure', start: '2025-04-22', end: '2025-04-22', complete: 0 },
    ],
    milestones: ['Delivery plan finalized', 'Materials prepared'],
    lifecycleStatus: 'In Delivery',
  },
  {
    id: 5,
    name: 'Audit Readiness Workshop',
    clientId: 5,
    trainerId: 5,
    status: 'Completed',
    startDate: '2025-04-02',
    endDate: '2025-04-12',
    revenue: 10,
    format: 'Workshop',
    topic: 'Audit & Compliance',
    modules: [
      { id: 1, name: 'Audit Framework', sessions: 2, description: 'Audit framework overview' },
      { id: 2, name: 'Documentation', sessions: 2, description: 'Audit documentation' },
    ],
    phases: [
      { name: 'Scoping', start: '2025-04-02', end: '2025-04-03', complete: 100 },
      { name: 'Content Prep', start: '2025-04-04', end: '2025-04-05', complete: 100 },
      { name: 'Delivery', start: '2025-04-06', end: '2025-04-10', complete: 100 },
      { name: 'Feedback', start: '2025-04-11', end: '2025-04-11', complete: 100 },
      { name: 'Closure', start: '2025-04-12', end: '2025-04-12', complete: 100 },
    ],
    milestones: ['Training completed', 'Feedback collected', 'Invoiced'],
    lifecycleStatus: 'Completed',
  },
]

const SESSIONS = [
  // Project 1 - Leadership Excellence
  { id: 1, projectId: 1, date: '2025-04-02', title: 'Module 1 - Leadership Vision Day 1', trainer: 'Ananya Sharma', client: 'Tata Consultancy Services', duration: 3 },
  { id: 2, projectId: 1, date: '2025-04-04', title: 'Module 1 - Leadership Vision Day 2', trainer: 'Ananya Sharma', client: 'Tata Consultancy Services', duration: 3 },
  { id: 3, projectId: 1, date: '2025-04-09', title: 'Module 2 - Communication Skills Day 1', trainer: 'Ananya Sharma', client: 'Tata Consultancy Services', duration: 3 },
  { id: 4, projectId: 1, date: '2025-04-11', title: 'Module 2 - Communication Skills Day 2', trainer: 'Ananya Sharma', client: 'Tata Consultancy Services', duration: 3 },
  { id: 5, projectId: 1, date: '2025-04-15', title: 'Module 3 - Strategic Decision Making', trainer: 'Ananya Sharma', client: 'Tata Consultancy Services', duration: 2 },

  // Project 2 - Finance for Non-Finance Managers
  { id: 6, projectId: 2, date: '2025-04-05', title: 'Module 1 - Financial Statements Day 1', trainer: 'Rohit Mehra', client: 'HDFC Bank', duration: 3 },
  { id: 7, projectId: 2, date: '2025-04-08', title: 'Module 1 - Financial Statements Day 2', trainer: 'Rohit Mehra', client: 'HDFC Bank', duration: 3 },
  { id: 8, projectId: 2, date: '2025-04-12', title: 'Module 2 - Budgeting & Forecasting', trainer: 'Rohit Mehra', client: 'HDFC Bank', duration: 3 },
  { id: 9, projectId: 2, date: '2025-04-14', title: 'Module 3 - Tax Fundamentals', trainer: 'Rohit Mehra', client: 'HDFC Bank', duration: 2 },

  // Project 3 - ESG Reporting
  { id: 10, projectId: 3, date: '2025-04-10', title: 'Module 1 - ESG Basics Day 1', trainer: 'Priya Nair', client: 'Infosys Limited', duration: 4 },
  { id: 11, projectId: 3, date: '2025-04-13', title: 'Module 1 - ESG Basics Day 2', trainer: 'Priya Nair', client: 'Infosys Limited', duration: 4 },
  { id: 12, projectId: 3, date: '2025-04-17', title: 'Module 2 - Reporting Standards Part 1', trainer: 'Priya Nair', client: 'Infosys Limited', duration: 4 },

  // Project 4 - Digital Risk Management
  { id: 13, projectId: 4, date: '2025-04-07', title: 'Module 1 - Cyber Risk Intro', trainer: 'Karan Bose', client: 'Reliance Industries', duration: 3 },
  { id: 14, projectId: 4, date: '2025-04-09', title: 'Module 1 - Cyber Risk Advanced', trainer: 'Karan Bose', client: 'Reliance Industries', duration: 3 },
  { id: 15, projectId: 4, date: '2025-04-12', title: 'Module 1 - Cyber Risk Case Studies', trainer: 'Karan Bose', client: 'Reliance Industries', duration: 3 },
  { id: 16, projectId: 4, date: '2025-04-15', title: 'Module 2 - Data Governance Framework', trainer: 'Karan Bose', client: 'Reliance Industries', duration: 3 },
  { id: 17, projectId: 4, date: '2025-04-18', title: 'Module 2 - Data Privacy & Compliance', trainer: 'Karan Bose', client: 'Reliance Industries', duration: 3 },

  // Project 5 - Audit Readiness
  { id: 18, projectId: 5, date: '2025-04-02', title: 'Module 1 - Audit Framework Overview', trainer: 'Sunita Joshi', client: 'Mahindra Group', duration: 3 },
  { id: 19, projectId: 5, date: '2025-04-04', title: 'Module 1 - Internal Controls', trainer: 'Sunita Joshi', client: 'Mahindra Group', duration: 4 },
  { id: 20, projectId: 5, date: '2025-04-07', title: 'Module 2 - Audit Documentation Day 1', trainer: 'Sunita Joshi', client: 'Mahindra Group', duration: 4 },
  { id: 21, projectId: 5, date: '2025-04-10', title: 'Module 2 - Audit Documentation Day 2', trainer: 'Sunita Joshi', client: 'Mahindra Group', duration: 4 },
]

const LEADS = [
  { id: 1, clientName: 'Wipro', courseInterest: 'Digital Transformation', stage: 'Hot Lead', estValue: 22, trainerId: 4, source: 'Referral', dateAdded: '2025-04-15', notes: '' },
  { id: 2, clientName: 'Bajaj Finance', courseInterest: 'Risk Management', stage: 'Normal Lead', estValue: 8, trainerId: 6, source: 'Cold', dateAdded: '2025-04-18', notes: '' },
  { id: 3, clientName: 'HCL Technologies', courseInterest: 'Leadership', stage: 'Hot Lead', estValue: 15, trainerId: 1, source: 'Inbound', dateAdded: '2025-04-16', notes: '' },
  { id: 4, clientName: 'ICICI Bank', courseInterest: 'Compliance Training', stage: 'Normal Lead', estValue: 11, trainerId: 5, source: 'Event', dateAdded: '2025-04-19', notes: '' },
  { id: 5, clientName: 'Larsen & Toubro', courseInterest: 'ESG Basics', stage: 'Normal Lead', estValue: 9, trainerId: 3, source: 'Cold', dateAdded: '2025-04-20', notes: '' },
  { id: 6, clientName: 'Maruti Suzuki', courseInterest: 'Finance Fundamentals', stage: 'Hot Lead', estValue: 13, trainerId: 2, source: 'Referral', dateAdded: '2025-04-17', notes: '' },
  { id: 7, clientName: 'Adani Group', courseInterest: 'Governance', stage: 'Closed Lead', estValue: 20, trainerId: 6, source: 'Event', dateAdded: '2025-04-01', notes: 'Converted to project' },
  { id: 8, clientName: 'Sun Pharma', courseInterest: 'Audit Prep', stage: 'Normal Lead', estValue: 7, trainerId: 5, source: 'Cold', dateAdded: '2025-04-21', notes: '' },
]

const REVENUE_DATA = [
  { month: 'Jan', budget: 60, actual: 58 },
  { month: 'Feb', budget: 65, actual: 71 },
  { month: 'Mar', budget: 70, actual: 68 },
  { month: 'Apr', budget: 80, actual: 40 },
  { month: 'May', budget: 75, actual: 0 },
  { month: 'Jun', budget: 85, actual: 0 },
]

export const AppProvider = ({ children }) => {
  const [role, setRole] = useState('Admin')
  const [projects, setProjects] = useState(PROJECTS)
  const [sessions, setSessions] = useState(SESSIONS)
  const [leads, setLeads] = useState(LEADS)
  const [revenue, setRevenue] = useState(REVENUE_DATA)
  const [trainerLeaves, setTrainerLeaves] = useState({
    1: [],
    2: [],
    3: [],
    4: [],
    5: [],
    6: [],
  })
  const [notifications, setNotifications] = useState([])
  const [changeLogs, setChangeLogs] = useState([
    { id: 1, timestamp: new Date(Date.now() - 86400000), actor: 'Admin', action: 'Project Created', entity: 'Leadership Excellence Program', oldValue: null, newValue: 'In Delivery' },
    { id: 2, timestamp: new Date(Date.now() - 72000000), actor: 'Manager', action: 'Status Updated', entity: 'Finance for Non-Finance Managers', oldValue: 'Planning', newValue: 'In Delivery' },
    { id: 3, timestamp: new Date(Date.now() - 43200000), actor: 'Trainer', action: 'Session Added', entity: 'Leadership Vision', oldValue: null, newValue: 'Apr 2' },
  ])

  const logChange = useCallback((action, entity, oldValue, newValue) => {
    const newLog = {
      id: changeLogs.length + 1,
      timestamp: new Date(),
      actor: role,
      action,
      entity,
      oldValue,
      newValue,
    }
    setChangeLogs(prev => [newLog, ...prev])
  }, [changeLogs.length, role])

  const addProject = useCallback((projectData) => {
    const startDate = new Date(projectData.startDate)
    const endDate = new Date(projectData.endDate)
    const duration = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) || 20

    const phases = [
      { name: 'Scoping', start: new Date(startDate.getTime()).toISOString().split('T')[0], end: new Date(startDate.getTime() + 3*86400000).toISOString().split('T')[0], complete: 100 },
      { name: 'Content Prep', start: new Date(startDate.getTime() + 3*86400000).toISOString().split('T')[0], end: new Date(startDate.getTime() + 6*86400000).toISOString().split('T')[0], complete: 50 },
      { name: 'Delivery', start: new Date(startDate.getTime() + 6*86400000).toISOString().split('T')[0], end: new Date(startDate.getTime() + Math.max(10, duration - 5)*86400000).toISOString().split('T')[0], complete: 0 },
      { name: 'Feedback', start: new Date(startDate.getTime() + Math.max(10, duration - 5)*86400000).toISOString().split('T')[0], end: new Date(startDate.getTime() + Math.max(11, duration - 1)*86400000).toISOString().split('T')[0], complete: 0 },
      { name: 'Closure', start: new Date(startDate.getTime() + Math.max(11, duration - 1)*86400000).toISOString().split('T')[0], end: endDate.toISOString().split('T')[0], complete: 0 },
    ]

    const newProject = {
      ...projectData,
      id: Math.max(...projects.map(p => p.id), 0) + 1,
      modules: [
        { id: 1, name: 'Module 1 - Fundamentals', sessions: 2, description: 'Core fundamentals of the topic' },
        { id: 2, name: 'Module 2 - Advanced', sessions: 2, description: 'Advanced concepts and practices' },
        { id: 3, name: 'Module 3 - Application', sessions: 1, description: 'Real-world application and case studies' },
      ],
      phases,
      milestones: ['Kickoff completed', 'Content finalized', 'Trainer assigned'],
      lifecycleStatus: 'Lead Captured',
    }
    setProjects(prev => [...prev, newProject])
    logChange('Project Created', projectData.name, null, 'New')
    return newProject
  }, [projects, logChange])

  const updateProject = useCallback((projectId, updates) => {
    setProjects(prev => prev.map(p => p.id === projectId ? { ...p, ...updates } : p))
    logChange('Project Updated', `Project ${projectId}`, null, JSON.stringify(updates))
  }, [logChange])

  const addSession = useCallback((sessionData) => {
    const project = projects.find(p => p.id === sessionData.projectId)
    const client = CLIENTS.find(c => c.id === project?.clientId)

    const newSession = {
      ...sessionData,
      id: Math.max(...sessions.map(s => s.id), 0) + 1,
      client: sessionData.client || client?.name || 'TCS',
      duration: parseFloat(sessionData.duration) || 2,
    }
    setSessions(prev => [...prev, newSession])
    logChange('Session Added', sessionData.title, null, sessionData.date)
    return newSession
  }, [sessions, projects, logChange])

  const addLead = useCallback((leadData) => {
    const newLead = {
      ...leadData,
      id: Math.max(...leads.map(l => l.id), 0) + 1,
      stage: 'Normal Lead',
      dateAdded: new Date().toISOString().split('T')[0],
    }
    setLeads(prev => [...prev, newLead])
    logChange('Lead Added', leadData.clientName, null, leadData.courseInterest)
    return newLead
  }, [leads, logChange])

  const moveLead = useCallback((leadId, newStage) => {
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, stage: newStage } : l))
    const lead = leads.find(l => l.id === leadId)
    logChange('Lead Moved', lead?.clientName, 'previous', newStage)

    if (newStage === 'Closed Lead') {
      const project = addProject({
        name: `${lead.courseInterest} - ${lead.clientName}`,
        clientId: CLIENTS.findIndex(c => c.name === lead.clientName) + 1,
        trainerId: lead.trainerId,
        status: 'Planning',
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date(Date.now() + 30*86400000).toISOString().split('T')[0],
        revenue: lead.estValue,
        format: 'Workshop',
        topic: lead.courseInterest,
      })
      logChange('Project Auto-Created', project.name, 'Lead Conversion', 'Created')
    }
  }, [leads, addProject, logChange])

  const updateRevenue = useCallback((month, budgetValue) => {
    setRevenue(prev => prev.map(r => r.month === month ? { ...r, budget: budgetValue } : r))
    logChange('Budget Updated', month, 'previous', budgetValue)
  }, [logChange])

  const addTrainerLeave = useCallback((trainerId, startDate, endDate, reason) => {
    setTrainerLeaves(prev => ({
      ...prev,
      [trainerId]: [...(prev[trainerId] || []), { startDate, endDate, reason, id: Date.now() }]
    }))
    logChange('Leave Requested', `Trainer ${trainerId}`, 'approved', `${startDate} to ${endDate}`)
  }, [logChange])

  const removeTrainerLeave = useCallback((trainerId, leaveId) => {
    setTrainerLeaves(prev => ({
      ...prev,
      [trainerId]: (prev[trainerId] || []).filter(l => l.id !== leaveId)
    }))
    logChange('Leave Cancelled', `Trainer ${trainerId}`, 'cancelled', new Date().toISOString())
  }, [logChange])

  const isTrainerOnLeave = useCallback((trainerId, date) => {
    const leaves = trainerLeaves[trainerId] || []
    return leaves.some(leave => {
      return date >= leave.startDate && date <= leave.endDate
    })
  }, [trainerLeaves])

  const addNotification = useCallback((trainerId, message, sessionId) => {
    const notification = {
      id: Date.now(),
      trainerId,
      message,
      sessionId,
      timestamp: new Date(),
      read: false,
    }
    setNotifications(prev => [notification, ...prev])
  }, [])

  const markNotificationAsRead = useCallback((notificationId) => {
    setNotifications(prev => prev.map(n => n.id === notificationId ? { ...n, read: true } : n))
  }, [])

  const value = {
    role,
    setRole,
    projects,
    sessions,
    leads,
    revenue,
    changeLogs,
    trainers: TRAINERS,
    clients: CLIENTS,
    addProject,
    updateProject,
    addSession,
    addLead,
    moveLead,
    updateRevenue,
    logChange,
    trainerLeaves,
    addTrainerLeave,
    removeTrainerLeave,
    isTrainerOnLeave,
    notifications,
    addNotification,
    markNotificationAsRead,
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}
