import { useContext, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import Modal from '../components/Modal'
import { ChevronLeft, Plus, Trash2 } from 'lucide-react'

const lifecycleStages = ['Lead Captured', 'Scoped', 'Trainer Assigned', 'In Delivery', 'Completed', 'Invoiced']

export default function ProjectDetail() {
  const { id } = useParams()
  const { projects, sessions, updateProject, addSession, logChange, role, clients, trainers } = useContext(AppContext)
  const navigate = useNavigate()

  const [editMode, setEditMode] = useState(false)
  const [showAddSession, setShowAddSession] = useState(false)
  const [showAddModule, setShowAddModule] = useState(false)
  const [showAddMilestone, setShowAddMilestone] = useState(false)
  const [editForm, setEditForm] = useState({})
  const [sessionForm, setSessionForm] = useState({ title: '', trainer: '', duration: '', date: '' })
  const [moduleForm, setModuleForm] = useState({ name: '', description: '', sessions: '' })
  const [milestoneForm, setMilestoneForm] = useState({ text: '' })

  const project = projects.find(p => p.id === parseInt(id))

  if (!project) {
    return (
      <div style={{ flex: 1, overflowY: 'auto', backgroundColor: '#F7F7F8', padding: '28px 32px' }}>
        <button onClick={() => navigate('/projects')} style={{ color: '#6B2D8B', background: 'none', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: '600', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ChevronLeft size={18} /> Back to Projects
        </button>
        <p style={{ color: '#888' }}>Project not found</p>
      </div>
    )
  }

  const client = clients.find(c => c.id === project.clientId)
  const trainer = trainers.find(t => t.id === project.trainerId)
  const projectSessions = sessions.filter(s => s.projectId === project.id)
  const canEdit = ['Admin', 'Manager'].includes(role)

  const handleEditChange = (field, value) => {
    setEditForm({ ...editForm, [field]: value })
  }

  const handleSaveEdits = () => {
    updateProject(project.id, editForm)
    logChange('Project Updated', project.name, 'details', editForm)
    setEditMode(false)
  }

  const handleStatusChange = (newStage) => {
    const currentIndex = lifecycleStages.indexOf(project.lifecycleStatus || 'Lead Captured')
    const newIndex = lifecycleStages.indexOf(newStage)

    if (canEdit && newIndex >= currentIndex) {
      updateProject(project.id, { lifecycleStatus: newStage })
      logChange('Status Updated', project.name, project.lifecycleStatus, newStage)
    }
  }

  const handleAddSession = () => {
    if (sessionForm.title && sessionForm.trainer && sessionForm.duration && sessionForm.date) {
      addSession({
        title: sessionForm.title,
        trainer: sessionForm.trainer,
        duration: parseFloat(sessionForm.duration),
        date: sessionForm.date,
        projectId: project.id,
      })
      logChange('Session Created', sessionForm.title, project.name, 'created')
      setSessionForm({ title: '', trainer: '', duration: '', date: '' })
      setShowAddSession(false)
    }
  }

  const handleAddModule = () => {
    if (moduleForm.name && moduleForm.description && moduleForm.sessions) {
      const newModules = [...(project.modules || []), {
        id: (project.modules?.length || 0) + 1,
        name: moduleForm.name,
        description: moduleForm.description,
        sessions: parseInt(moduleForm.sessions),
      }]
      updateProject(project.id, { modules: newModules })
      logChange('Module Added', moduleForm.name, project.name, 'created')
      setModuleForm({ name: '', description: '', sessions: '' })
      setShowAddModule(false)
    }
  }

  const handleAddMilestone = () => {
    if (milestoneForm.text) {
      const newMilestones = [...(project.milestones || []), milestoneForm.text]
      updateProject(project.id, { milestones: newMilestones })
      logChange('Milestone Added', milestoneForm.text, project.name, 'created')
      setMilestoneForm({ text: '' })
      setShowAddMilestone(false)
    }
  }

  const handleRemoveModule = (moduleId) => {
    const newModules = project.modules.filter(m => m.id !== moduleId)
    updateProject(project.id, { modules: newModules })
    logChange('Module Removed', 'Module', project.name, 'deleted')
  }

  const handleRemoveMilestone = (index) => {
    const newMilestones = project.milestones.filter((_, i) => i !== index)
    updateProject(project.id, { milestones: newMilestones })
    logChange('Milestone Removed', 'Milestone', project.name, 'deleted')
  }

  return (
    <div style={{ flex: 1, overflowY: 'auto', backgroundColor: '#F7F7F8' }}>
      <div style={{ padding: '28px 32px' }}>
        {/* Back Button */}
        <button
          onClick={() => navigate('/projects')}
          style={{ color: '#6B2D8B', background: 'none', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: '600', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <ChevronLeft size={18} /> Back to Projects
        </button>

        {/* Project Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '28px' }}>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 8px 0' }}>{project.name}</h1>
            <p style={{ fontSize: '14px', color: '#888', margin: 0 }}>{client?.name || 'Unknown'} • {project.format}</p>
          </div>
          {canEdit && (
            <button
              onClick={() => {
                setEditForm(project)
                setEditMode(!editMode)
              }}
              style={{
                backgroundColor: editMode ? '#10B981' : '#6B2D8B',
                color: 'white',
                border: 'none',
                padding: '10px 22px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
              onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
            >
              {editMode ? 'Save Changes' : 'Edit Project'}
            </button>
          )}
        </div>

        {/* Lifecycle Stepper */}
        <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px', marginBottom: '28px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 16px 0' }}>Project Lifecycle</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', overflowX: 'auto', paddingBottom: '12px' }}>
            {lifecycleStages.map((stage, idx) => {
              const currentIndex = lifecycleStages.indexOf(project.lifecycleStatus || 'Lead Captured')
              const isActive = idx <= currentIndex
              const isCurrent = project.lifecycleStatus === stage

              return (
                <div key={stage} style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
                  <button
                    onClick={() => handleStatusChange(stage)}
                    disabled={!canEdit || idx < currentIndex}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '20px',
                      fontWeight: '600',
                      fontSize: '13px',
                      border: 'none',
                      cursor: canEdit && idx >= currentIndex ? 'pointer' : 'default',
                      backgroundColor: isCurrent ? '#6B2D8B' : isActive ? '#D4EDDA' : '#F0F0F0',
                      color: isCurrent ? 'white' : isActive ? '#155724' : '#999',
                      transition: 'all 0.2s',
                      opacity: canEdit || isCurrent ? 1 : 0.6
                    }}
                    onMouseEnter={(e) => canEdit && idx >= currentIndex && (e.currentTarget.style.transform = 'scale(1.05)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                  >
                    {stage}
                  </button>
                  {idx < lifecycleStages.length - 1 && (
                    <div style={{ width: '24px', height: '2px', backgroundColor: isActive ? '#27AE60' : '#DDD' }}></div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Project Info Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '28px' }}>
          {[
            { label: 'Client', value: client?.name || 'Unknown', key: 'client' },
            { label: 'Trainer', value: trainer?.name || 'Unknown', key: 'trainer' },
            { label: 'Revenue', value: `₹${project.revenue}L`, key: 'revenue', color: '#6B2D8B' },
            { label: 'Start Date', value: project.startDate, key: 'startDate' },
            { label: 'End Date', value: project.endDate, key: 'endDate' },
            { label: 'Status', value: project.status, key: 'status' }
          ].map(item => (
            <div key={item.key} style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px' }}>
              <p style={{ fontSize: '12px', fontWeight: '600', color: '#888', margin: '0 0 8px 0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{item.label}</p>
              <p style={{ fontSize: '16px', fontWeight: '700', color: item.color || '#1A1A1A', margin: 0 }}>{item.value}</p>
            </div>
          ))}
        </div>

        {/* Modules Section */}
        <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px', marginBottom: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1A1A1A', margin: 0 }}>Course Modules ({project.modules?.length || 0})</h3>
            {canEdit && (
              <button
                onClick={() => setShowAddModule(true)}
                style={{
                  backgroundColor: '#6B2D8B',
                  color: 'white',
                  border: 'none',
                  padding: '8px 14px',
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
                <Plus size={16} /> Add Module
              </button>
            )}
          </div>

          {project.modules && project.modules.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {project.modules.map(module => (
                <div key={module.id} style={{ padding: '12px', backgroundColor: '#F5EFF9', borderRadius: '8px', borderLeft: '3px solid #6B2D8B', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '13px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 4px 0' }}>{module.name}</p>
                    <p style={{ fontSize: '12px', color: '#666', margin: '0 0 4px 0' }}>{module.description}</p>
                    <p style={{ fontSize: '11px', color: '#888', margin: 0 }}>{module.sessions} sessions</p>
                  </div>
                  {canEdit && (
                    <button
                      onClick={() => handleRemoveModule(module.id)}
                      style={{ backgroundColor: 'transparent', border: 'none', color: '#E74C3C', cursor: 'pointer', padding: '4px', marginLeft: '12px' }}
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p style={{ fontSize: '13px', color: '#888', margin: 0 }}>No modules added yet</p>
          )}
        </div>

        {/* Milestones Section */}
        <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px', marginBottom: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1A1A1A', margin: 0 }}>Milestones ({project.milestones?.length || 0})</h3>
            {canEdit && (
              <button
                onClick={() => setShowAddMilestone(true)}
                style={{
                  backgroundColor: '#6B2D8B',
                  color: 'white',
                  border: 'none',
                  padding: '8px 14px',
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
                <Plus size={16} /> Add Milestone
              </button>
            )}
          </div>

          {project.milestones && project.milestones.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {project.milestones.map((milestone, idx) => (
                <div key={idx} style={{ padding: '10px 12px', backgroundColor: '#EAFAF1', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ color: '#1E8449', fontWeight: '700', fontSize: '16px' }}>✓</span>
                  <span style={{ fontSize: '13px', color: '#333', flex: 1 }}>{milestone}</span>
                  {canEdit && (
                    <button
                      onClick={() => handleRemoveMilestone(idx)}
                      style={{ backgroundColor: 'transparent', border: 'none', color: '#E74C3C', cursor: 'pointer', padding: '4px' }}
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p style={{ fontSize: '13px', color: '#888', margin: 0 }}>No milestones added yet</p>
          )}
        </div>

        {/* Sessions Section */}
        <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px', marginBottom: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1A1A1A', margin: 0 }}>Project Sessions ({projectSessions.length})</h3>
            {canEdit && (
              <button
                onClick={() => setShowAddSession(true)}
                style={{
                  backgroundColor: '#6B2D8B',
                  color: 'white',
                  border: 'none',
                  padding: '8px 14px',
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
                <Plus size={16} /> Add Session
              </button>
            )}
          </div>

          {projectSessions.length > 0 ? (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#F5EFF9', borderBottom: '1px solid #E5D4F0' }}>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#6B2D8B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Title</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#6B2D8B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Trainer</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#6B2D8B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Date</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#6B2D8B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {projectSessions.map((session, idx) => (
                    <tr key={session.id} style={{ backgroundColor: idx % 2 === 0 ? 'white' : '#FAFAFA', borderBottom: '1px solid #F0F0F0', transition: 'background-color 0.2s' }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FAF5FF'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = idx % 2 === 0 ? 'white' : '#FAFAFA'}
                    >
                      <td style={{ padding: '12px 16px', fontSize: '13px', color: '#333' }}>{session.title}</td>
                      <td style={{ padding: '12px 16px', fontSize: '13px', color: '#666' }}>{session.trainer}</td>
                      <td style={{ padding: '12px 16px', fontSize: '13px', color: '#666' }}>{session.date}</td>
                      <td style={{ padding: '12px 16px', fontSize: '13px', color: '#666' }}>{session.duration}h</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p style={{ fontSize: '13px', color: '#888', margin: 0 }}>No sessions scheduled yet</p>
          )}
        </div>

        {/* Edit Form Modal */}
        {editMode && (
          <Modal title="Edit Project" onClose={() => setEditMode(false)} size="md">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Project Name</label>
                <input
                  type="text"
                  value={editForm.name || ''}
                  onChange={(e) => handleEditChange('name', e.target.value)}
                  style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                  onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                  onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Revenue (₹L)</label>
                <input
                  type="number"
                  value={editForm.revenue || ''}
                  onChange={(e) => handleEditChange('revenue', parseFloat(e.target.value))}
                  style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                  onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                  onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Start Date</label>
                <input
                  type="date"
                  value={editForm.startDate || ''}
                  onChange={(e) => handleEditChange('startDate', e.target.value)}
                  style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                  onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                  onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>End Date</label>
                <input
                  type="date"
                  value={editForm.endDate || ''}
                  onChange={(e) => handleEditChange('endDate', e.target.value)}
                  style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                  onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                  onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
                />
              </div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '20px' }}>
                <button
                  onClick={() => setEditMode(false)}
                  style={{ backgroundColor: 'white', color: '#6B2D8B', border: '1px solid #6B2D8B', padding: '10px 22px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEdits}
                  style={{ backgroundColor: '#6B2D8B', color: 'white', border: 'none', padding: '10px 22px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}
                >
                  Save Changes
                </button>
              </div>
            </div>
          </Modal>
        )}

        {/* Add Module Modal */}
        {showAddModule && (
          <Modal title="Add Course Module" onClose={() => setShowAddModule(false)} size="md">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Module Name *</label>
                <input
                  type="text"
                  placeholder="e.g., Module 1 - Fundamentals"
                  value={moduleForm.name}
                  onChange={(e) => setModuleForm({ ...moduleForm, name: e.target.value })}
                  style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                  onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                  onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Description *</label>
                <textarea
                  placeholder="Describe what this module covers"
                  value={moduleForm.description}
                  onChange={(e) => setModuleForm({ ...moduleForm, description: e.target.value })}
                  style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s', fontFamily: 'Inter, sans-serif', resize: 'vertical', minHeight: '80px' }}
                  onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                  onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Number of Sessions *</label>
                <input
                  type="number"
                  min="1"
                  placeholder="e.g., 2"
                  value={moduleForm.sessions}
                  onChange={(e) => setModuleForm({ ...moduleForm, sessions: e.target.value })}
                  style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                  onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                  onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
                />
              </div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '20px' }}>
                <button
                  onClick={() => setShowAddModule(false)}
                  style={{ backgroundColor: 'white', color: '#6B2D8B', border: '1px solid #6B2D8B', padding: '10px 22px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddModule}
                  style={{ backgroundColor: '#6B2D8B', color: 'white', border: 'none', padding: '10px 22px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}
                >
                  Add Module
                </button>
              </div>
            </div>
          </Modal>
        )}

        {/* Add Milestone Modal */}
        {showAddMilestone && (
          <Modal title="Add Milestone" onClose={() => setShowAddMilestone(false)} size="md">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Milestone Description *</label>
                <textarea
                  placeholder="e.g., Client kickoff completed"
                  value={milestoneForm.text}
                  onChange={(e) => setMilestoneForm({ ...milestoneForm, text: e.target.value })}
                  style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s', fontFamily: 'Inter, sans-serif', resize: 'vertical', minHeight: '80px' }}
                  onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                  onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
                />
              </div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '20px' }}>
                <button
                  onClick={() => setShowAddMilestone(false)}
                  style={{ backgroundColor: 'white', color: '#6B2D8B', border: '1px solid #6B2D8B', padding: '10px 22px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddMilestone}
                  style={{ backgroundColor: '#6B2D8B', color: 'white', border: 'none', padding: '10px 22px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}
                >
                  Add Milestone
                </button>
              </div>
            </div>
          </Modal>
        )}

        {/* Add Session Modal */}
        {showAddSession && (
          <Modal title="Add Session" onClose={() => setShowAddSession(false)} size="md">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Session Title</label>
                <input
                  type="text"
                  placeholder="e.g., Module 1 - Introduction"
                  value={sessionForm.title}
                  onChange={(e) => setSessionForm({ ...sessionForm, title: e.target.value })}
                  style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                  onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                  onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Trainer Name</label>
                <input
                  type="text"
                  placeholder="e.g., John Smith"
                  value={sessionForm.trainer}
                  onChange={(e) => setSessionForm({ ...sessionForm, trainer: e.target.value })}
                  style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                  onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                  onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Date</label>
                <input
                  type="date"
                  value={sessionForm.date}
                  onChange={(e) => setSessionForm({ ...sessionForm, date: e.target.value })}
                  style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                  onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                  onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Duration (hours)</label>
                <input
                  type="number"
                  placeholder="e.g., 2"
                  value={sessionForm.duration}
                  onChange={(e) => setSessionForm({ ...sessionForm, duration: e.target.value })}
                  style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                  onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                  onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
                />
              </div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '20px' }}>
                <button
                  onClick={() => setShowAddSession(false)}
                  style={{ backgroundColor: 'white', color: '#6B2D8B', border: '1px solid #6B2D8B', padding: '10px 22px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddSession}
                  style={{ backgroundColor: '#6B2D8B', color: 'white', border: 'none', padding: '10px 22px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}
                >
                  Add Session
                </button>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </div>
  )
}
