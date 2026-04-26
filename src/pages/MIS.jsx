import { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { exportMISToExcel } from '../utils/excelExport'
import { Download, Plus, Trash2, ChevronRight } from 'lucide-react'
import Modal from '../components/Modal'

export default function MIS() {
  const appContext = useContext(AppContext)
  const { projects, sessions, leads, revenue, changeLogs, role, trainers, clients, updateRevenue, addLead, moveLead, logChange } = appContext
  const [activeTab, setActiveTab] = useState('revenue')
  const [editingMonth, setEditingMonth] = useState(null)
  const [editValue, setEditValue] = useState('')
  const [showAddLeadModal, setShowAddLeadModal] = useState(null)
  const [newLeadForm, setNewLeadForm] = useState({
    clientName: '',
    courseInterest: '',
    estValue: '',
    trainerId: 1,
    source: 'Referral',
    notes: '',
  })

  const tabs = [
    { id: 'revenue', label: 'Revenue Pipeline' },
    { id: 'lifecycle', label: 'Client Lifecycle' },
    { id: 'metrics', label: 'Reporting Metrics' },
    { id: 'changelog', label: 'Change Log' },
  ]

  const canEdit = ['Admin', 'Manager'].includes(role)
  const canDownload = ['Admin', 'Manager'].includes(role)
  const canEditBudget = ['Admin'].includes(role)

  const handleBudgetEdit = (month) => {
    setEditingMonth(month)
    const data = revenue.find(r => r.month === month)
    setEditValue(data?.budget.toString() || '')
  }

  const handleBudgetSave = (month) => {
    const newValue = parseFloat(editValue)
    if (!isNaN(newValue)) {
      updateRevenue(month, newValue)
    }
    setEditingMonth(null)
  }

  const getClientLifecycle = () => {
    const clientMap = {}
    clients.forEach(c => {
      clientMap[c.id] = {
        name: c.name,
        leads: [],
        projects: [],
      }
    })

    leads.forEach(lead => {
      const clientId = clients.findIndex(c => c.name === lead.clientName) + 1
      if (clientMap[clientId]) {
        clientMap[clientId].leads.push(lead)
      }
    })

    projects.forEach(p => {
      if (clientMap[p.clientId]) {
        clientMap[p.clientId].projects.push(p)
      }
    })

    return Object.values(clientMap).filter(c => c.leads.length > 0 || c.projects.length > 0)
  }

  const getTrainerUtilisation = () => {
    return trainers.map(trainer => {
      const trainerProjects = projects.filter(p => p.trainerId === trainer.id)
      const activeSessions = sessions.filter(s => {
        const project = projects.find(p => p.id === s.projectId)
        return project?.trainerId === trainer.id && s.date.startsWith('2025-04')
      })
      return {
        name: trainer.name,
        projectCount: trainerProjects.length,
        activeCount: trainerProjects.filter(p => p.status === 'In Delivery').length,
        sessionCount: activeSessions.length,
        utilisation: Math.min(100, trainerProjects.filter(p => p.status === 'In Delivery').length * 25),
      }
    })
  }

  const getLeadConversionRate = () => {
    const totalLeads = leads.length
    const closedLeads = leads.filter(l => l.stage === 'Closed Lead').length
    return totalLeads > 0 ? ((closedLeads / totalLeads) * 100).toFixed(1) : 0
  }

  const getRevenuePerClient = () => {
    const clientRevenue = {}
    clients.forEach(c => {
      clientRevenue[c.id] = { name: c.name, revenue: 0 }
    })

    projects.forEach(p => {
      if (clientRevenue[p.clientId]) {
        clientRevenue[p.clientId].revenue += p.revenue
      }
    })

    return Object.values(clientRevenue).filter(c => c.revenue > 0)
  }

  const handleAddLeadForClient = (clientName) => {
    if (!newLeadForm.courseInterest || !newLeadForm.estValue) {
      alert('Please fill in course interest and estimated value')
      return
    }

    addLead({
      clientName,
      courseInterest: newLeadForm.courseInterest,
      estValue: parseFloat(newLeadForm.estValue),
      trainerId: newLeadForm.trainerId,
      source: newLeadForm.source,
      notes: newLeadForm.notes,
    })
    logChange('Lead Added', newLeadForm.courseInterest, clientName, 'created')
    setNewLeadForm({
      clientName: '',
      courseInterest: '',
      estValue: '',
      trainerId: 1,
      source: 'Referral',
      notes: '',
    })
    setShowAddLeadModal(null)
  }

  const handleChangeLeadStatus = (leadId, newStage) => {
    const lead = leads.find(l => l.id === leadId)
    if (lead) {
      moveLead(leadId, newStage)
      logChange('Lead Status Changed', lead.clientName, newStage, 'updated')
    }
  }

  const stages = ['Normal Lead', 'Hot Lead', 'Closed Lead']

  return (
    <div style={{ flex: 1, overflowY: 'auto', backgroundColor: '#F7F7F8' }}>
      <div style={{ padding: '28px 32px' }}>
        {/* Tabs & Export Button */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
          <div style={{ display: 'flex', gap: '0', borderBottom: '1px solid #E5D4F0' }}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '14px 20px',
                  fontSize: '14px',
                  fontWeight: '600',
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  borderBottom: activeTab === tab.id ? '3px solid #6B2D8B' : '3px solid transparent',
                  color: activeTab === tab.id ? '#6B2D8B' : '#888',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => !activeTab === tab.id && (e.currentTarget.style.color = '#1A1A1A')}
                onMouseLeave={(e) => !activeTab === tab.id && (e.currentTarget.style.color = '#888')}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {canDownload && (
            <button
              onClick={() => exportMISToExcel(appContext)}
              style={{
                backgroundColor: '#6B2D8B',
                color: 'white',
                border: 'none',
                padding: '10px 22px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
              onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
            >
              <Download size={18} /> Download Excel
            </button>
          )}
        </div>

        {/* Revenue Pipeline Tab */}
        {activeTab === 'revenue' && (
          <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#F5EFF9', borderBottom: '1px solid #E5D4F0' }}>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#6B2D8B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Month</th>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#6B2D8B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Budgeted (Lakhs)</th>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#6B2D8B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Actual (Lakhs)</th>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#6B2D8B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Variance</th>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#6B2D8B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {revenue.map((r, idx) => (
                  <tr key={r.month} style={{ backgroundColor: idx % 2 === 0 ? 'white' : '#FAFAFA', borderBottom: '1px solid #F0F0F0', transition: 'background-color 0.2s' }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FAF5FF'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = idx % 2 === 0 ? 'white' : '#FAFAFA'}
                  >
                    <td style={{ padding: '12px 16px', fontSize: '13px', fontWeight: '600', color: '#1A1A1A' }}>{r.month}</td>
                    <td style={{ padding: '12px 16px', fontSize: '13px', color: '#333' }}>
                      {editingMonth === r.month && canEditBudget ? (
                        <input
                          type="number"
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          onBlur={() => handleBudgetSave(r.month)}
                          onKeyPress={(e) => e.key === 'Enter' && handleBudgetSave(r.month)}
                          autoFocus
                          style={{ width: '80px', border: '1px solid #6B2D8B', borderRadius: '4px', padding: '4px 8px', fontSize: '13px' }}
                        />
                      ) : (
                        <span onClick={() => canEditBudget && handleBudgetEdit(r.month)} style={{ cursor: canEditBudget ? 'pointer' : 'default', color: canEditBudget ? '#6B2D8B' : '#333', fontWeight: '600' }}>
                          ₹{r.budget}L
                        </span>
                      )}
                    </td>
                    <td style={{ padding: '12px 16px', fontSize: '13px', fontWeight: '700', color: '#6B2D8B' }}>₹{r.actual}L</td>
                    <td style={{ padding: '12px 16px', fontSize: '13px', color: r.actual >= r.budget ? '#27AE60' : '#E74C3C', fontWeight: '600' }}>
                      ₹{Math.abs(r.budget - r.actual)}L
                    </td>
                    <td style={{ padding: '12px 16px', fontSize: '12px' }}>
                      <span style={{ backgroundColor: r.actual >= r.budget ? '#EAFAF1' : '#FADBD8', color: r.actual >= r.budget ? '#1E8449' : '#DC3545', padding: '4px 10px', borderRadius: '6px', fontWeight: '600', display: 'inline-block' }}>
                        {r.actual >= r.budget ? 'On Track' : 'Behind'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Client Lifecycle Tab */}
        {activeTab === 'lifecycle' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {getClientLifecycle().map((client, idx) => (
              <div key={idx} style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid #F0F0F0' }}>
                  <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1A1A1A', margin: 0 }}>{client.name}</h3>
                  {canEdit && (
                    <button
                      onClick={() => setShowAddLeadModal(client.name)}
                      style={{
                        backgroundColor: '#6B2D8B',
                        color: 'white',
                        border: 'none',
                        padding: '6px 12px',
                        borderRadius: '6px',
                        fontSize: '12px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
                      onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                    >
                      <Plus size={14} /> Add Lead
                    </button>
                  )}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
                  <div>
                    <p style={{ fontSize: '12px', fontWeight: '600', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 12px 0' }}>Active Leads ({client.leads.length})</p>
                    {client.leads.length > 0 ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {client.leads.map(lead => {
                          const stageColors = {
                            'Normal Lead': { bg: '#FEF9E7', text: '#B7950B' },
                            'Hot Lead': { bg: '#FADBD8', text: '#DC3545' },
                            'Closed Lead': { bg: '#EAFAF1', text: '#1E8449' },
                          }
                          const color = stageColors[lead.stage] || { bg: '#F5EFF9', text: '#6B2D8B' }
                          const nextStageIdx = stages.indexOf(lead.stage) + 1
                          const canProgress = nextStageIdx < stages.length

                          return (
                            <div key={lead.id} style={{ fontSize: '12px', color: '#333', padding: '12px', backgroundColor: '#F5EFF9', borderRadius: '8px', borderLeft: '3px solid #6B2D8B' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                                <div style={{ flex: 1 }}>
                                  <div style={{ fontWeight: '700', marginBottom: '4px' }}>₹{lead.estValue}L - {lead.courseInterest}</div>
                                  <div style={{ fontSize: '11px', color: '#666', marginBottom: '4px' }}>Source: {lead.source}</div>
                                </div>
                              </div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                                <span style={{ backgroundColor: color.bg, color: color.text, padding: '3px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '600' }}>
                                  {lead.stage}
                                </span>
                                {canEdit && canProgress && (
                                  <button
                                    onClick={() => handleChangeLeadStatus(lead.id, stages[nextStageIdx])}
                                    style={{
                                      backgroundColor: 'transparent',
                                      border: '1px solid #6B2D8B',
                                      color: '#6B2D8B',
                                      padding: '2px 8px',
                                      borderRadius: '4px',
                                      fontSize: '11px',
                                      fontWeight: '600',
                                      cursor: 'pointer',
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '4px',
                                      transition: 'all 0.2s'
                                    }}
                                    onMouseEnter={(e) => {
                                      e.currentTarget.style.backgroundColor = '#6B2D8B'
                                      e.currentTarget.style.color = 'white'
                                    }}
                                    onMouseLeave={(e) => {
                                      e.currentTarget.style.backgroundColor = 'transparent'
                                      e.currentTarget.style.color = '#6B2D8B'
                                    }}
                                  >
                                    Move <ChevronRight size={12} />
                                  </button>
                                )}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    ) : (
                      <p style={{ fontSize: '13px', color: '#AAA', margin: 0 }}>No leads yet</p>
                    )}
                  </div>
                  <div>
                    <p style={{ fontSize: '12px', fontWeight: '600', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 12px 0' }}>Associated Projects ({client.projects.length})</p>
                    {client.projects.length > 0 ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {client.projects.map(project => {
                          const statusColors = {
                            'Planning': { bg: '#EBF5FB', text: '#2471A3' },
                            'In Delivery': { bg: '#FEF9E7', text: '#B7950B' },
                            'Completed': { bg: '#EAFAF1', text: '#1E8449' },
                            'Invoiced': { bg: '#F5EFF9', text: '#6B2D8B' }
                          }
                          const color = statusColors[project.status] || { bg: '#F5EFF9', text: '#6B2D8B' }

                          return (
                            <div key={project.id} style={{ fontSize: '12px', color: '#333', padding: '12px', backgroundColor: '#F5EFF9', borderRadius: '8px', borderLeft: '3px solid #6B2D8B' }}>
                              <div style={{ fontWeight: '700', marginBottom: '6px' }}>₹{project.revenue}L - {project.name}</div>
                              <div style={{ fontSize: '11px', color: '#666', marginBottom: '6px' }}>Trainer: {trainers.find(t => t.id === project.trainerId)?.name || 'Unknown'}</div>
                              <span style={{ backgroundColor: color.bg, color: color.text, padding: '3px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '600' }}>
                                {project.status}
                              </span>
                            </div>
                          )
                        })}
                      </div>
                    ) : (
                      <p style={{ fontSize: '13px', color: '#AAA', margin: 0 }}>No projects yet</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Reporting Metrics Tab */}
        {activeTab === 'metrics' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Key Metrics Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
              <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px' }}>
                <p style={{ fontSize: '12px', fontWeight: '600', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 8px 0' }}>Lead Conversion Rate</p>
                <p style={{ fontSize: '32px', fontWeight: '700', color: '#6B2D8B', margin: 0 }}>{getLeadConversionRate()}%</p>
              </div>

              <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px' }}>
                <p style={{ fontSize: '12px', fontWeight: '600', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 8px 0' }}>Total Projects</p>
                <p style={{ fontSize: '32px', fontWeight: '700', color: '#6B2D8B', margin: 0 }}>{projects.length}</p>
              </div>

              <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px' }}>
                <p style={{ fontSize: '12px', fontWeight: '600', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 8px 0' }}>Sessions This Month</p>
                <p style={{ fontSize: '32px', fontWeight: '700', color: '#6B2D8B', margin: 0 }}>
                  {sessions.filter(s => s.date.startsWith('2025-04')).length}
                </p>
              </div>
            </div>

            {/* Trainer Utilisation */}
            <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px', overflowX: 'auto' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 16px 0' }}>Trainer Utilisation</h3>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#F5EFF9', borderBottom: '1px solid #E5D4F0' }}>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#6B2D8B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Trainer</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#6B2D8B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total Projects</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#6B2D8B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Active</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#6B2D8B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Sessions</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#6B2D8B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Utilisation</th>
                  </tr>
                </thead>
                <tbody>
                  {getTrainerUtilisation().map((trainer, idx) => (
                    <tr key={trainer.name} style={{ backgroundColor: idx % 2 === 0 ? 'white' : '#FAFAFA', borderBottom: '1px solid #F0F0F0', transition: 'background-color 0.2s' }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FAF5FF'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = idx % 2 === 0 ? 'white' : '#FAFAFA'}
                    >
                      <td style={{ padding: '12px 16px', fontSize: '13px', fontWeight: '600', color: '#1A1A1A' }}>{trainer.name}</td>
                      <td style={{ padding: '12px 16px', fontSize: '13px', color: '#333' }}>{trainer.projectCount}</td>
                      <td style={{ padding: '12px 16px', fontSize: '13px', color: '#333' }}>{trainer.activeCount}</td>
                      <td style={{ padding: '12px 16px', fontSize: '13px', color: '#333' }}>{trainer.sessionCount}</td>
                      <td style={{ padding: '12px 16px', fontSize: '12px' }}>
                        <span style={{ backgroundColor: trainer.utilisation < 60 ? '#EAFAF1' : trainer.utilisation < 85 ? '#FEF9E7' : '#FADBD8', color: trainer.utilisation < 60 ? '#1E8449' : trainer.utilisation < 85 ? '#B7950B' : '#DC3545', padding: '4px 10px', borderRadius: '6px', fontWeight: '600', display: 'inline-block' }}>
                          {trainer.utilisation}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Revenue Per Client */}
            <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px', overflowX: 'auto' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 16px 0' }}>Revenue Per Client</h3>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#F5EFF9', borderBottom: '1px solid #E5D4F0' }}>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#6B2D8B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Client</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#6B2D8B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Revenue (Lakhs)</th>
                  </tr>
                </thead>
                <tbody>
                  {getRevenuePerClient().map((client, idx) => (
                    <tr key={client.name} style={{ backgroundColor: idx % 2 === 0 ? 'white' : '#FAFAFA', borderBottom: '1px solid #F0F0F0', transition: 'background-color 0.2s' }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FAF5FF'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = idx % 2 === 0 ? 'white' : '#FAFAFA'}
                    >
                      <td style={{ padding: '12px 16px', fontSize: '13px', fontWeight: '600', color: '#1A1A1A' }}>{client.name}</td>
                      <td style={{ padding: '12px 16px', fontSize: '13px', fontWeight: '700', color: '#6B2D8B' }}>₹{client.revenue}L</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Change Log Tab */}
        {activeTab === 'changelog' && (
          <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#F5EFF9', borderBottom: '1px solid #E5D4F0' }}>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#6B2D8B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Timestamp</th>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#6B2D8B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Actor</th>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#6B2D8B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Action</th>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#6B2D8B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Entity</th>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#6B2D8B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Old Value</th>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#6B2D8B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>New Value</th>
                </tr>
              </thead>
              <tbody>
                {[...changeLogs].reverse().map((log, idx) => (
                  <tr key={idx} style={{ backgroundColor: idx % 2 === 0 ? 'white' : '#FAFAFA', borderBottom: '1px solid #F0F0F0', transition: 'background-color 0.2s' }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FAF5FF'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = idx % 2 === 0 ? 'white' : '#FAFAFA'}
                  >
                    <td style={{ padding: '12px 16px', fontSize: '12px', color: '#666' }}>{log.timestamp.toLocaleString()}</td>
                    <td style={{ padding: '12px 16px', fontSize: '12px', color: '#666' }}>{log.actor}</td>
                    <td style={{ padding: '12px 16px', fontSize: '12px', color: '#666' }}>{log.action}</td>
                    <td style={{ padding: '12px 16px', fontSize: '12px', fontWeight: '600', color: '#1A1A1A' }}>{log.entity}</td>
                    <td style={{ padding: '12px 16px', fontSize: '12px', color: '#666' }}>{log.oldValue || '-'}</td>
                    <td style={{ padding: '12px 16px', fontSize: '12px', fontWeight: '600', color: '#6B2D8B' }}>{log.newValue || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Add Lead Modal */}
        {showAddLeadModal && (
          <Modal onClose={() => setShowAddLeadModal(null)} title={`Add Lead for ${showAddLeadModal}`} size="md">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Course Interest *</label>
                <input
                  type="text"
                  placeholder="e.g., Leadership Development"
                  value={newLeadForm.courseInterest}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, courseInterest: e.target.value })}
                  style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                  onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                  onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Est. Value (Lakhs) *</label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="e.g., 5.5"
                    value={newLeadForm.estValue}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, estValue: e.target.value })}
                    style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                    onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                    onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Trainer</label>
                  <select
                    value={newLeadForm.trainerId}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, trainerId: parseInt(e.target.value) })}
                    style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                    onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                    onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
                  >
                    {trainers.map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Source</label>
                <select
                  value={newLeadForm.source}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, source: e.target.value })}
                  style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                  onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                  onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
                >
                  <option>Referral</option>
                  <option>Cold</option>
                  <option>Inbound</option>
                  <option>Event</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Notes</label>
                <textarea
                  placeholder="Any additional details..."
                  value={newLeadForm.notes}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, notes: e.target.value })}
                  style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s', fontFamily: 'Inter, sans-serif', resize: 'vertical', minHeight: '80px' }}
                  onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                  onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '20px' }}>
                <button
                  onClick={() => setShowAddLeadModal(null)}
                  style={{ backgroundColor: 'white', color: '#6B2D8B', border: '1px solid #6B2D8B', padding: '10px 22px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F5EFF9'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleAddLeadForClient(showAddLeadModal)}
                  style={{ backgroundColor: '#6B2D8B', color: 'white', border: 'none', padding: '10px 22px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                >
                  Add Lead
                </button>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </div>
  )
}
