import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import Button from '../components/Button'
import Modal from '../components/Modal'
import { Plus, Edit2, Trash2, Eye } from 'lucide-react'

export default function Projects() {
  const { projects, addProject, updateProject, clients, trainers, role, sessions } = useContext(AppContext)
  const navigate = useNavigate()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [filterStatus, setFilterStatus] = useState('All')
  const [formData, setFormData] = useState({
    name: '',
    clientId: 1,
    trainerId: 1,
    format: 'Workshop',
    topic: '',
    startDate: '',
    endDate: '',
    revenue: '',
  })

  const handleAddProject = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.startDate || !formData.endDate) {
      alert('Please fill in all required fields')
      return
    }

    addProject({
      ...formData,
      status: 'Planning',
      revenue: parseFloat(formData.revenue),
    })
    setIsModalOpen(false)
    setFormData({
      name: '',
      clientId: 1,
      trainerId: 1,
      format: 'Workshop',
      topic: '',
      startDate: '',
      endDate: '',
      revenue: '',
    })
  }

  const canEdit = ['Admin', 'Manager'].includes(role)
  const filteredProjects = filterStatus === 'All' ? projects : projects.filter(p => p.status === filterStatus)

  const statuses = ['All', 'Planning', 'In Delivery', 'Completed', 'Invoiced']
  const statusColors = {
    Planning: { bg: '#EBF5FB', text: '#2471A3' },
    'In Delivery': { bg: '#FEF9E7', text: '#B7950B' },
    Completed: { bg: '#EAFAF1', text: '#1E8449' },
    Invoiced: { bg: '#F5EFF9', text: '#6B2D8B' },
  }

  return (
    <div style={{ flex: 1, overflowY: 'auto', backgroundColor: '#F7F7F8' }}>
      <div style={{ padding: '28px 32px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 4px 0' }}>Projects</h1>
            <p style={{ fontSize: '13px', color: '#888', margin: 0 }}>Manage all training projects and their details</p>
          </div>
          {canEdit && (
            <Button onClick={() => setIsModalOpen(true)} variant="primary">
              <Plus size={18} style={{ marginRight: '8px' }} /> New Project
            </Button>
          )}
        </div>

        {/* Master Gantt Chart - Weekly */}
        {(() => {
          // Calculate date range
          const allDates = projects.flatMap(p => [new Date(p.startDate), new Date(p.endDate)])
          const minDate = new Date(Math.min(...allDates.map(d => d.getTime())))
          const maxDate = new Date(Math.max(...allDates.map(d => d.getTime())))

          // Calculate weeks
          const startWeek = new Date(minDate)
          startWeek.setDate(startWeek.getDate() - startWeek.getDay())
          const weeks = []
          let currentWeek = new Date(startWeek)
          while (currentWeek <= maxDate) {
            weeks.push(new Date(currentWeek))
            currentWeek.setDate(currentWeek.getDate() + 7)
          }

          const pixelsPerWeek = 80
          const svgWidth = Math.max(1200, weeks.length * pixelsPerWeek + 300)

          const getWeekPosition = (date) => {
            const d = new Date(date)
            const diff = Math.floor((d - startWeek) / (7 * 86400000))
            return Math.max(0, diff)
          }

          const getProjectPosition = (startDate) => {
            const startPos = getWeekPosition(startDate)
            return 280 + startPos * pixelsPerWeek
          }

          const getProjectWidth = (startDate, endDate) => {
            const startPos = getWeekPosition(startDate)
            const endPos = getWeekPosition(endDate)
            return Math.max(60, (endPos - startPos + 1) * pixelsPerWeek)
          }

          return (
            <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px', marginBottom: '28px', overflowX: 'auto' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 16px 0' }}>Project Timeline - Weekly Gantt Chart</h3>
              <svg width={svgWidth} height={Math.max(300, projects.length * 50 + 100)} style={{ display: 'block' }}>
                {/* Header and timeline */}
                <g>
                  <text x="10" y="30" style={{ fontSize: '12px', fontWeight: '700', fill: '#333' }}>Project</text>
                  <line x1="0" y1="40" x2={svgWidth} y2="40" stroke="#333" strokeWidth="2" />

                  {/* Week headers */}
                  {weeks.map((week, idx) => {
                    const weekStart = new Date(week)
                    const weekEnd = new Date(week)
                    weekEnd.setDate(weekEnd.getDate() + 6)
                    const x = 280 + idx * pixelsPerWeek

                    return (
                      <g key={`week-${idx}`}>
                        <line x1={x} y1="40" x2={x} y2={Math.max(300, projects.length * 50 + 100)} stroke="#F0F0F0" strokeWidth="1" strokeDasharray="2,2" />
                        <text
                          x={x + pixelsPerWeek / 2}
                          y="28"
                          style={{ fontSize: '11px', fontWeight: '600', fill: '#666', textAnchor: 'middle' }}
                        >
                          W{idx + 1}
                        </text>
                        <text
                          x={x + pixelsPerWeek / 2}
                          y="60"
                          style={{ fontSize: '9px', fill: '#999', textAnchor: 'middle' }}
                        >
                          {weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </text>
                      </g>
                    )
                  })}
                </g>

                {/* Project bars */}
                {projects.map((proj, idx) => {
                  const statusColor = {
                    'Planning': '#2471A3',
                    'In Delivery': '#B7950B',
                    'Completed': '#1E8449',
                    'Invoiced': '#6B2D8B'
                  }[proj.status] || '#999'

                  const barX = getProjectPosition(proj.startDate)
                  const barWidth = getProjectWidth(proj.startDate, proj.endDate)
                  const barY = 80 + idx * 50

                  return (
                    <g key={proj.id}>
                      {/* Project label */}
                      <text x="10" y={barY + 22} style={{ fontSize: '12px', fontWeight: '600', fill: '#333' }}>
                        {proj.name.substring(0, 20)}
                      </text>

                      {/* Project bar background */}
                      <rect x={barX} y={barY} width={barWidth} height="38" fill={statusColor} opacity="0.15" rx="4" />

                      {/* Project bar */}
                      <rect x={barX} y={barY} width={barWidth} height="38" fill={statusColor} opacity="0.85" rx="4" />

                      {/* Status text */}
                      <text
                        x={barX + barWidth / 2}
                        y={barY + 25}
                        style={{ fontSize: '11px', fontWeight: '600', fill: 'white', textAnchor: 'middle', pointerEvents: 'none' }}
                      >
                        {proj.status}
                      </text>

                      {/* Border */}
                      <rect x={barX} y={barY} width={barWidth} height="38" fill="none" stroke={statusColor} strokeWidth="2" rx="4" />
                    </g>
                  )
                })}
              </svg>

              {/* Legend */}
              <div style={{ marginTop: '16px', display: 'flex', gap: '20px', flexWrap: 'wrap', fontSize: '12px' }}>
                {[['Planning', '#2471A3'], ['In Delivery', '#B7950B'], ['Completed', '#1E8449'], ['Invoiced', '#6B2D8B']].map(([status, color]) => (
                  <div key={status} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '12px', height: '12px', backgroundColor: color, borderRadius: '2px', opacity: '0.85' }}></div>
                    <span style={{ color: '#666' }}>{status}</span>
                  </div>
                ))}
              </div>
            </div>
          )
        })()}

        {/* Filters */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', overflowX: 'auto', paddingBottom: '8px' }}>
          {statuses.map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              style={{
                padding: '8px 16px',
                borderRadius: '6px',
                border: filterStatus === status ? '2px solid #6B2D8B' : '1px solid #E5D4F0',
                backgroundColor: filterStatus === status ? '#F5EFF9' : 'white',
                color: filterStatus === status ? '#6B2D8B' : '#888',
                fontWeight: '600',
                fontSize: '13px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => !filterStatus === status && (e.currentTarget.style.borderColor = '#6B2D8B')}
              onMouseLeave={(e) => !filterStatus === status && (e.currentTarget.style.borderColor = '#E5D4F0')}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
          {filteredProjects.map(project => {
            const client = clients.find(c => c.id === project.clientId)
            const trainer = trainers.find(t => t.id === project.trainerId)
            const projectSessions = sessions.filter(s => s.projectId === project.id)
            const colors = statusColors[project.status]

            return (
              <div
                key={project.id}
                style={{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
                  overflow: 'hidden',
                  transition: 'all 0.3s',
                  cursor: 'pointer',
                  border: '1px solid #F0F0F0',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 12px 24px rgba(107,45,139,0.15)'
                  e.currentTarget.style.transform = 'translateY(-4px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.08)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                {/* Header with status */}
                <div style={{ padding: '20px 20px 0', borderBottom: '1px solid #F0F0F0', paddingBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <h3
                      onClick={() => navigate(`/project/${project.id}`)}
                      style={{
                        fontSize: '16px',
                        fontWeight: '700',
                        color: '#1A1A1A',
                        margin: 0,
                        flex: 1,
                        cursor: 'pointer',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#6B2D8B')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = '#1A1A1A')}
                    >
                      {project.name}
                    </h3>
                    <span style={{ backgroundColor: colors.bg, color: colors.text, fontSize: '11px', fontWeight: '700', padding: '4px 10px', borderRadius: '4px' }}>
                      {project.status}
                    </span>
                  </div>
                  <p style={{ fontSize: '13px', color: '#888', margin: 0 }}>{client?.name}</p>
                </div>

                {/* Details */}
                <div style={{ padding: '16px 20px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                    <div>
                      <p style={{ fontSize: '11px', color: '#999', fontWeight: '600', margin: '0 0 4px 0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Trainer</p>
                      <p style={{ fontSize: '13px', color: '#333', margin: 0 }}>{trainer?.name}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: '11px', color: '#999', fontWeight: '600', margin: '0 0 4px 0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Revenue</p>
                      <p style={{ fontSize: '14px', fontWeight: '700', color: '#6B2D8B', margin: 0 }}>₹{project.revenue}L</p>
                    </div>
                    <div>
                      <p style={{ fontSize: '11px', color: '#999', fontWeight: '600', margin: '0 0 4px 0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Duration</p>
                      <p style={{ fontSize: '12px', color: '#333', margin: 0 }}>{project.startDate} → {project.endDate}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: '11px', color: '#999', fontWeight: '600', margin: '0 0 4px 0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Format</p>
                      <p style={{ fontSize: '13px', color: '#333', margin: 0 }}>{project.format}</p>
                    </div>
                  </div>

                  {/* Session count badge */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', backgroundColor: '#F5EFF9', borderRadius: '6px', marginBottom: '16px' }}>
                    <div style={{ width: '6px', height: '6px', backgroundColor: '#6B2D8B', borderRadius: '50%' }}></div>
                    <span style={{ fontSize: '12px', color: '#666' }}>{projectSessions.length} sessions scheduled</span>
                  </div>

                  {/* Progress bar */}
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ fontSize: '11px', color: '#999', marginBottom: '6px', display: 'flex', justifyContent: 'space-between' }}>
                      <span>Progress</span>
                      <span style={{ fontWeight: '600', color: '#6B2D8B' }}>
                        {project.status === 'Planning' ? '0%' :
                         project.status === 'In Delivery' ? '50%' :
                         project.status === 'Completed' ? '90%' : '100%'}
                      </span>
                    </div>
                    <div style={{ height: '6px', backgroundColor: '#E5D4F0', borderRadius: '3px', overflow: 'hidden' }}>
                      <div
                        style={{
                          height: '100%',
                          backgroundColor: '#6B2D8B',
                          width:
                            project.status === 'Planning' ? '0%' :
                            project.status === 'In Delivery' ? '50%' :
                            project.status === 'Completed' ? '90%' : '100%',
                          transition: 'width 0.3s',
                        }}
                      ></div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => navigate(`/project/${project.id}`)}
                      style={{
                        flex: 1,
                        backgroundColor: '#6B2D8B',
                        color: 'white',
                        border: 'none',
                        padding: '8px 12px',
                        borderRadius: '6px',
                        fontSize: '12px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '4px',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#9B59B6')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#6B2D8B')}
                    >
                      <Eye size={14} /> View
                    </button>
                    {canEdit && (
                      <button
                        onClick={() => navigate(`/project/${project.id}`)}
                        style={{
                          flex: 1,
                          backgroundColor: 'white',
                          color: '#6B2D8B',
                          border: '1px solid #6B2D8B',
                          padding: '8px 12px',
                          borderRadius: '6px',
                          fontSize: '12px',
                          fontWeight: '600',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '4px',
                          transition: 'all 0.2s',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#F5EFF9')}
                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'white')}
                      >
                        <Edit2 size={14} /> Edit
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {filteredProjects.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <p style={{ fontSize: '16px', color: '#999', marginBottom: '16px' }}>No projects found</p>
            {canEdit && (
              <Button onClick={() => setIsModalOpen(true)} variant="primary">
                Create Your First Project
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Add Project Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Project" size="md">
        <form onSubmit={handleAddProject} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>Project Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter project name"
              style={{ border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', width: '100%', outline: 'none', boxSizing: 'border-box', fontFamily: 'Inter, sans-serif' }}
              onFocus={(e) => (e.target.style.borderColor = '#6B2D8B')}
              onBlur={(e) => (e.target.style.borderColor = '#D8D8D8')}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>Client</label>
              <select
                value={formData.clientId}
                onChange={(e) => setFormData({ ...formData, clientId: parseInt(e.target.value) })}
                style={{ border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', width: '100%', outline: 'none', boxSizing: 'border-box', fontFamily: 'Inter, sans-serif' }}
              >
                {clients.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>Trainer</label>
              <select
                value={formData.trainerId}
                onChange={(e) => setFormData({ ...formData, trainerId: parseInt(e.target.value) })}
                style={{ border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', width: '100%', outline: 'none', boxSizing: 'border-box', fontFamily: 'Inter, sans-serif' }}
              >
                {trainers.map(t => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>Course Topic</label>
            <input
              type="text"
              value={formData.topic}
              onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
              placeholder="E.g., Leadership & Strategy"
              style={{ border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', width: '100%', outline: 'none', boxSizing: 'border-box', fontFamily: 'Inter, sans-serif' }}
              onFocus={(e) => (e.target.style.borderColor = '#6B2D8B')}
              onBlur={(e) => (e.target.style.borderColor = '#D8D8D8')}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>Start Date *</label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                style={{ border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', width: '100%', outline: 'none', boxSizing: 'border-box', fontFamily: 'Inter, sans-serif' }}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>End Date *</label>
              <input
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                style={{ border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', width: '100%', outline: 'none', boxSizing: 'border-box', fontFamily: 'Inter, sans-serif' }}
                required
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>Revenue (Lakhs)</label>
            <input
              type="number"
              step="0.1"
              value={formData.revenue}
              onChange={(e) => setFormData({ ...formData, revenue: e.target.value })}
              placeholder="E.g., 15.5"
              style={{ border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', width: '100%', outline: 'none', boxSizing: 'border-box', fontFamily: 'Inter, sans-serif' }}
              onFocus={(e) => (e.target.style.borderColor = '#6B2D8B')}
              onBlur={(e) => (e.target.style.borderColor = '#D8D8D8')}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '20px', paddingTop: '20px', borderTop: '1px solid #F0F0F0' }}>
            <button onClick={() => setIsModalOpen(false)} style={{ backgroundColor: 'white', color: '#6B2D8B', border: '1px solid #6B2D8B', borderRadius: '8px', padding: '10px 22px', fontWeight: '600', fontSize: '14px', cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'Inter, sans-serif' }}>
              Cancel
            </button>
            <button type="submit" style={{ backgroundColor: '#6B2D8B', color: 'white', border: 'none', borderRadius: '8px', padding: '10px 22px', fontWeight: '600', fontSize: '14px', cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'Inter, sans-serif' }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#9B59B6')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#6B2D8B')}
            >
              Create Project
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
