import { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'
import Modal from '../components/Modal'
import { Plus, X } from 'lucide-react'

export default function Calendar() {
  const { sessions, addSession, projects, trainers, clients, role, logChange } = useContext(AppContext)
  const navigate = useNavigate()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedSession, setSelectedSession] = useState(null)
  const [formData, setFormData] = useState({
    date: '',
    title: '',
    projectId: 1,
    trainer: '',
    duration: '2',
  })

  const handleAddSession = () => {
    if (!formData.date || !formData.title || !formData.trainer) {
      alert('Please fill in all required fields')
      return
    }

    addSession({
      title: formData.title,
      projectId: parseInt(formData.projectId),
      trainer: formData.trainer,
      duration: parseFloat(formData.duration),
      date: formData.date,
    })
    logChange('Session Created', formData.title, projects.find(p => p.id === parseInt(formData.projectId))?.name || 'Unknown', 'created')
    setIsModalOpen(false)
    setFormData({
      date: '',
      title: '',
      projectId: 1,
      trainer: '',
      duration: '2',
    })
  }

  const getSessionsForDay = (day) => {
    const dateStr = `2025-04-${String(day).padStart(2, '0')}`
    return sessions.filter(s => s.date === dateStr)
  }

  const canEdit = ['Admin', 'Manager'].includes(role)

  return (
    <div style={{ flex: 1, overflowY: 'auto', backgroundColor: '#F7F7F8' }}>
      <div style={{ padding: '28px 32px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
          <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#1A1A1A', margin: 0 }}>Training Calendar</h2>
          {canEdit && (
            <button
              onClick={() => setIsModalOpen(true)}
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
              <Plus size={18} /> Add Session
            </button>
          )}
        </div>

        {/* Calendar Grid */}
        <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px' }}>
          {/* Day Headers */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '12px' }}>
            {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => (
              <div key={day} style={{ textAlign: 'center', fontWeight: '700', color: '#6B2D8B', fontSize: '12px', padding: '10px', backgroundColor: '#F5EFF9', borderRadius: '4px' }}>
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
            {/* Empty cells for days before Apr 1 (Tuesday) */}
            {Array(2).fill(null).map((_, i) => (
              <div key={`empty-${i}`} style={{ minHeight: '100px' }}></div>
            ))}

            {/* Calendar days */}
            {Array.from({ length: 30 }).map((_, i) => {
              const day = i + 1
              const daySessions = getSessionsForDay(day)
              const isWeekend = new Date(2025, 3, day).getDay() === 0 || new Date(2025, 3, day).getDay() === 6
              const isToday = day === 26

              return (
                <div
                  key={day}
                  style={{
                    border: '1px solid #E5D4F0',
                    padding: '8px',
                    minHeight: '100px',
                    borderRadius: '8px',
                    backgroundColor: isWeekend ? '#FAFAFA' : isToday ? '#FAF5FF' : 'white',
                    position: 'relative',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => daySessions.length > 0 && (e.currentTarget.style.boxShadow = '0 4px 12px rgba(107,45,139,0.15)')}
                  onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
                >
                  <div style={{ fontSize: '13px', fontWeight: '700', color: isToday ? 'white' : '#333', marginBottom: '6px', width: isToday ? '24px' : 'auto', height: isToday ? '24px' : 'auto', backgroundColor: isToday ? '#6B2D8B' : 'transparent', borderRadius: isToday ? '50%' : '0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {day}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {daySessions.slice(0, 2).map(session => (
                      <div
                        key={session.id}
                        onClick={() => setSelectedSession(session)}
                        style={{
                          fontSize: '10px',
                          fontWeight: '500',
                          backgroundColor: '#6B2D8B',
                          color: 'white',
                          borderRadius: '3px',
                          padding: '3px 6px',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#9B59B6')}
                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#6B2D8B')}
                        title={session.title}
                      >
                        {session.title}
                      </div>
                    ))}
                    {daySessions.length > 2 && (
                      <div style={{ fontSize: '10px', color: '#999', fontStyle: 'italic' }}>
                        +{daySessions.length - 2} more
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Add Session Modal */}
      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)} title="Add Training Session" size="md">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Date *</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
              />
            </div>

            <div>
              <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Session Title *</label>
              <input
                type="text"
                placeholder="e.g., Module 1 - Introduction"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
              />
            </div>

            <div>
              <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Project</label>
              <select
                value={formData.projectId}
                onChange={(e) => setFormData({ ...formData, projectId: parseInt(e.target.value) })}
                style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
              >
                {projects.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Trainer *</label>
                <select
                  value={formData.trainer}
                  onChange={(e) => setFormData({ ...formData, trainer: e.target.value })}
                  style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                  onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                  onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
                >
                  <option value="">Select trainer</option>
                  {trainers.map(t => (
                    <option key={t.id} value={t.name}>{t.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Duration (hours) *</label>
                <input
                  type="number"
                  step="0.5"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                  onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                  onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '20px' }}>
              <button
                onClick={() => setIsModalOpen(false)}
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

      {/* Session Detail Modal */}
      {selectedSession && (() => {
        const project = projects.find(p => p.id === selectedSession.projectId)
        const trainer = trainers.find(t => t.name === selectedSession.trainer)
        const client = clients.find(c => c.name === selectedSession.client)

        return (
          <Modal onClose={() => setSelectedSession(null)} title={selectedSession.title} size="md">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Session Overview */}
              <div style={{ backgroundColor: '#F5EFF9', padding: '12px', borderRadius: '8px', borderLeft: '3px solid #6B2D8B' }}>
                <p style={{ fontSize: '13px', color: '#6B2D8B', fontWeight: '600', margin: 0 }}>
                  {project?.name || 'Project'}
                </p>
              </div>

              {/* Details Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <p style={{ fontSize: '11px', fontWeight: '600', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 6px 0' }}>Date</p>
                  <p style={{ fontSize: '14px', fontWeight: '700', color: '#1A1A1A', margin: 0 }}>{new Date(selectedSession.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                </div>
                <div>
                  <p style={{ fontSize: '11px', fontWeight: '600', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 6px 0' }}>Duration</p>
                  <p style={{ fontSize: '14px', fontWeight: '700', color: '#1A1A1A', margin: 0 }}>{selectedSession.duration} hours</p>
                </div>
                <div>
                  <p style={{ fontSize: '11px', fontWeight: '600', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 6px 0' }}>Trainer</p>
                  <p style={{ fontSize: '14px', fontWeight: '700', color: '#6B2D8B', margin: 0 }}>{selectedSession.trainer}</p>
                </div>
                <div>
                  <p style={{ fontSize: '11px', fontWeight: '600', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 6px 0' }}>Client</p>
                  <p style={{ fontSize: '14px', fontWeight: '700', color: '#1A1A1A', margin: 0 }}>{selectedSession.client || 'N/A'}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #E5D4F0' }}>
                <button
                  onClick={() => {
                    setSelectedSession(null)
                    navigate(`/project/${selectedSession.projectId}`)
                  }}
                  style={{
                    backgroundColor: '#6B2D8B',
                    color: 'white',
                    border: 'none',
                    padding: '10px 18px',
                    borderRadius: '8px',
                    fontSize: '13px',
                    fontWeight: '600',
                    cursor: 'pointer',
                  }}
                >
                  View Project
                </button>
                <button
                  onClick={() => setSelectedSession(null)}
                  style={{
                    backgroundColor: 'white',
                    color: '#6B2D8B',
                    border: '1px solid #6B2D8B',
                    padding: '10px 18px',
                    borderRadius: '8px',
                    fontSize: '13px',
                    fontWeight: '600',
                    cursor: 'pointer',
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          </Modal>
        )
      })()}
    </div>
  )
}
