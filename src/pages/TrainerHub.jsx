import { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext'
import Modal from '../components/Modal'
import { Calendar, Award, Users, TrendingUp, Plus, Trash2, AlertCircle, CheckCircle, Clock } from 'lucide-react'

export default function TrainerHub() {
  const { trainers, projects, sessions, trainerLeaves, addTrainerLeave, removeTrainerLeave, isTrainerOnLeave, addNotification, notifications } = useContext(AppContext)
  const [selectedTrainer, setSelectedTrainer] = useState(null)
  const [showLeaveModal, setShowLeaveModal] = useState(false)
  const [leaveForm, setLeaveForm] = useState({ startDate: '', endDate: '', reason: '' })

  const getTrainerProjects = (trainerId) => {
    return projects.filter(p => p.trainerId === trainerId)
  }

  const getTrainerSessions = (trainerId) => {
    return sessions.filter(s => {
      const project = projects.find(p => p.id === s.projectId)
      return project?.trainerId === trainerId && s.date.startsWith('2025-04')
    })
  }

  const getUpcomingSessions = (trainerId) => {
    const trainerSessions = getTrainerSessions(trainerId)
    const today = new Date('2025-04-26')
    return trainerSessions.filter(s => {
      const sessionDate = new Date(s.date)
      return sessionDate >= today && sessionDate <= new Date(today.getTime() + 7*86400000)
    }).sort((a, b) => new Date(a.date) - new Date(b.date))
  }

  const getTrainerStats = (trainerId) => {
    const trainerProjects = getTrainerProjects(trainerId)
    const trainerSessions = getTrainerSessions(trainerId)
    return {
      totalProjects: trainerProjects.length,
      activeProjects: trainerProjects.filter(p => p.status === 'In Delivery').length,
      completedProjects: trainerProjects.filter(p => p.status === 'Completed').length,
      totalSessions: trainerSessions.length,
      totalHours: trainerSessions.reduce((sum, s) => sum + s.duration, 0),
    }
  }

  const handleRequestLeave = () => {
    if (!leaveForm.startDate || !leaveForm.endDate) {
      alert('Please fill in start and end dates')
      return
    }
    if (new Date(leaveForm.endDate) < new Date(leaveForm.startDate)) {
      alert('End date must be after start date')
      return
    }
    addTrainerLeave(selectedTrainer.id, leaveForm.startDate, leaveForm.endDate, leaveForm.reason)
    setLeaveForm({ startDate: '', endDate: '', reason: '' })
    setShowLeaveModal(false)
    alert('Leave request submitted successfully!')
  }

  const trainerNotifications = selectedTrainer ? notifications.filter(n => n.trainerId === selectedTrainer.id) : []

  return (
    <div style={{ flex: 1, overflowY: 'auto', backgroundColor: '#F7F7F8' }}>
      <div style={{ padding: '28px 32px' }}>
        {/* Header */}
        <div style={{ marginBottom: '28px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 8px 0' }}>Trainer Hub</h1>
          <p style={{ fontSize: '13px', color: '#888', margin: 0 }}>Manage trainer assignments, leaves, and session schedules</p>
        </div>

        {!selectedTrainer ? (
          /* Trainer Grid View */
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
            {trainers.map(trainer => {
              const stats = getTrainerStats(trainer.id)
              const upcomingSessions = getUpcomingSessions(trainer.id)
              const leaves = trainerLeaves[trainer.id] || []

              return (
                <div
                  key={trainer.id}
                  onClick={() => setSelectedTrainer(trainer)}
                  style={{
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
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
                  {/* Header */}
                  <div style={{ backgroundColor: '#6B2D8B', padding: '20px', color: 'white' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: '700', margin: '0 0 6px 0', color: 'white' }}>{trainer.name}</h3>
                    <p style={{ fontSize: '13px', margin: 0, opacity: 0.95 }}>{trainer.specialisation}</p>
                  </div>

                  {/* Experience and Bio */}
                  <div style={{ padding: '16px', borderBottom: '1px solid #F0F0F0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid #E5D4F0' }}>
                      <div>
                        <p style={{ fontSize: '11px', color: '#888', margin: '0 0 4px 0', fontWeight: '600', textTransform: 'uppercase' }}>Experience</p>
                        <p style={{ fontSize: '18px', fontWeight: '700', color: '#6B2D8B', margin: 0 }}>{trainer.yearsOfExperience} years</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <p style={{ fontSize: '11px', color: '#888', margin: '0 0 4px 0', fontWeight: '600', textTransform: 'uppercase' }}>Status</p>
                        <p style={{ fontSize: '13px', fontWeight: '700', color: '#27AE60', margin: 0 }}>Available</p>
                      </div>
                    </div>
                    <p style={{ fontSize: '12px', color: '#666', margin: 0 }}>{trainer.bio}</p>
                  </div>

                  {/* Stats */}
                  <div style={{ padding: '16px', backgroundColor: '#F5EFF9', borderBottom: '1px solid #E5D4F0' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                      <div style={{ backgroundColor: 'white', padding: '8px 12px', borderRadius: '6px', borderLeft: '3px solid #6B2D8B' }}>
                        <p style={{ fontSize: '11px', color: '#888', margin: 0, fontWeight: '600' }}>Active Projects</p>
                        <p style={{ fontSize: '16px', fontWeight: '700', color: '#6B2D8B', margin: '4px 0 0 0' }}>{stats.activeProjects}</p>
                      </div>
                      <div style={{ backgroundColor: 'white', padding: '8px 12px', borderRadius: '6px', borderLeft: '3px solid #2E86AB' }}>
                        <p style={{ fontSize: '11px', color: '#888', margin: 0, fontWeight: '600' }}>Total Sessions</p>
                        <p style={{ fontSize: '16px', fontWeight: '700', color: '#2E86AB', margin: '4px 0 0 0' }}>{stats.totalSessions}</p>
                      </div>
                    </div>
                    {upcomingSessions.length > 0 && (
                      <div style={{ backgroundColor: '#FADBD8', padding: '8px 12px', borderRadius: '6px', borderLeft: '3px solid #E74C3C', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Clock size={14} color="#E74C3C" />
                        <span style={{ fontSize: '12px', fontWeight: '600', color: '#DC3545' }}>{upcomingSessions.length} upcoming sessions</span>
                      </div>
                    )}
                  </div>

                  {/* Expertise */}
                  <div style={{ padding: '16px' }}>
                    <p style={{ fontSize: '11px', color: '#888', margin: '0 0 8px 0', fontWeight: '600', textTransform: 'uppercase' }}>Expertise</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {trainer.expertise.slice(0, 3).map(exp => (
                        <span key={exp} style={{ backgroundColor: '#EBF5FB', color: '#2471A3', padding: '3px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '600' }}>
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* View Details Button */}
                  <div style={{ padding: '0 16px 16px', display: 'flex', gap: '8px' }}>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedTrainer(trainer)
                      }}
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
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.9')}
                      onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          /* Detailed Trainer View */
          <div>
            {/* Back Button */}
            <button
              onClick={() => setSelectedTrainer(null)}
              style={{
                backgroundColor: 'transparent',
                border: 'none',
                color: '#6B2D8B',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '600',
                marginBottom: '20px',
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              ← Back to Trainers
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '28px' }}>
              {/* Profile Card */}
              <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '24px', gridColumn: '1 / -1' }}>
                <div style={{ marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid #F0F0F0' }}>
                  <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 8px 0' }}>{selectedTrainer.name}</h2>
                  <p style={{ fontSize: '16px', color: '#6B2D8B', fontWeight: '600', margin: '0 0 12px 0' }}>{selectedTrainer.specialisation}</p>
                  <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', color: '#666' }}>
                      <TrendingUp size={16} color="#6B2D8B" /> {selectedTrainer.yearsOfExperience} years experience
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', color: '#27AE60', fontWeight: '600' }}>
                      Available for assignments
                    </span>
                  </div>
                </div>

                {/* Bio and Certifications */}
                <div style={{ marginBottom: '20px' }}>
                  <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 8px 0' }}>About</h3>
                  <p style={{ fontSize: '13px', color: '#666', margin: 0, lineHeight: '1.6' }}>{selectedTrainer.bio}</p>
                </div>

                <div>
                  <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 12px 0' }}>Certifications</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {selectedTrainer.certifications.map(cert => (
                      <span key={cert} style={{ backgroundColor: '#EBF5FB', color: '#2471A3', padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: '600' }}>
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 16px 0' }}>Current Assignment</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {getTrainerProjects(selectedTrainer.id).filter(p => p.status === 'In Delivery').length > 0 ? (
                    getTrainerProjects(selectedTrainer.id).filter(p => p.status === 'In Delivery').map(project => (
                      <div key={project.id} style={{ padding: '12px', backgroundColor: '#F5EFF9', borderRadius: '8px', borderLeft: '3px solid #6B2D8B' }}>
                        <p style={{ fontSize: '13px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 4px 0' }}>{project.name}</p>
                        <p style={{ fontSize: '11px', color: '#666', margin: 0 }}>Client: {project.clientId === 1 ? 'TCS' : project.clientId === 2 ? 'HDFC' : 'Other'}</p>
                      </div>
                    ))
                  ) : (
                    <p style={{ fontSize: '13px', color: '#AAA' }}>No active assignments</p>
                  )}
                </div>
              </div>

              {/* Performance */}
              <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 16px 0' }}>Performance</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {[
                    { label: 'Active Projects', value: getTrainerStats(selectedTrainer.id).activeProjects, color: '#6B2D8B' },
                    { label: 'Completed Projects', value: getTrainerStats(selectedTrainer.id).completedProjects, color: '#27AE60' },
                    { label: 'Total Sessions', value: getTrainerStats(selectedTrainer.id).totalSessions, color: '#2E86AB' },
                    { label: 'Training Hours', value: getTrainerStats(selectedTrainer.id).totalHours, color: '#E67E22' },
                  ].map(stat => (
                    <div key={stat.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '13px', color: '#666' }}>{stat.label}</span>
                      <span style={{ fontSize: '18px', fontWeight: '700', color: stat.color }}>{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Upcoming Sessions */}
            <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px', marginBottom: '28px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 16px 0' }}>Upcoming Sessions (Next 7 Days)</h3>
              {getUpcomingSessions(selectedTrainer.id).length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {getUpcomingSessions(selectedTrainer.id).map(session => {
                    const project = projects.find(p => p.id === session.projectId)
                    const isOnLeave = isTrainerOnLeave(selectedTrainer.id, session.date)
                    return (
                      <div key={session.id} style={{ padding: '16px', backgroundColor: isOnLeave ? '#FADBD8' : '#EAFAF1', borderRadius: '8px', borderLeft: `3px solid ${isOnLeave ? '#E74C3C' : '#27AE60'}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ flex: 1 }}>
                          <p style={{ fontSize: '13px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 4px 0' }}>{session.title}</p>
                          <p style={{ fontSize: '12px', color: '#666', margin: '0 0 4px 0' }}>📅 {session.date} | ⏱️ {session.duration}h | 👥 {project?.name}</p>
                          {isOnLeave && <p style={{ fontSize: '11px', color: '#E74C3C', fontWeight: '600', margin: '6px 0 0 0' }}>⚠️ Trainer on leave</p>}
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <p style={{ fontSize: '13px', color: '#AAA', margin: 0 }}>No sessions in the next 7 days</p>
              )}
            </div>

            {/* Leaves */}
            <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px', marginBottom: '28px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1A1A1A', margin: 0 }}>Leave Calendar</h3>
                <button
                  onClick={() => setShowLeaveModal(true)}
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
                  <Plus size={14} /> Request Leave
                </button>
              </div>

              {trainerLeaves[selectedTrainer.id]?.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {trainerLeaves[selectedTrainer.id].map(leave => (
                    <div key={leave.id} style={{ padding: '12px', backgroundColor: '#FEF9E7', borderRadius: '8px', borderLeft: '3px solid #B7950B', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <p style={{ fontSize: '12px', fontWeight: '600', color: '#1A1A1A', margin: '0 0 4px 0' }}>📅 {leave.startDate} to {leave.endDate}</p>
                        {leave.reason && <p style={{ fontSize: '11px', color: '#666', margin: 0 }}>{leave.reason}</p>}
                      </div>
                      <button
                        onClick={() => removeTrainerLeave(selectedTrainer.id, leave.id)}
                        style={{
                          backgroundColor: 'transparent',
                          border: 'none',
                          color: '#E74C3C',
                          cursor: 'pointer',
                          padding: '4px',
                          display: 'flex',
                          alignItems: 'center'
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ fontSize: '13px', color: '#AAA', margin: 0 }}>No leaves scheduled</p>
              )}
            </div>

            {/* Notifications */}
            {trainerNotifications.length > 0 && (
              <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 16px 0' }}>Session Reminders</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {trainerNotifications.map(notification => (
                    <div key={notification.id} style={{ padding: '12px', backgroundColor: '#EBF5FB', borderRadius: '8px', borderLeft: '3px solid #2471A3', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                      <AlertCircle size={18} color="#2471A3" style={{ marginTop: '2px', flexShrink: 0 }} />
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: '12px', fontWeight: '600', color: '#1A1A1A', margin: 0 }}>{notification.message}</p>
                        <p style={{ fontSize: '11px', color: '#666', margin: '4px 0 0 0' }}>{notification.timestamp.toLocaleTimeString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Leave Request Modal */}
      {showLeaveModal && (
        <Modal onClose={() => setShowLeaveModal(false)} title="Request Leave" size="md">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Start Date *</label>
              <input
                type="date"
                value={leaveForm.startDate}
                onChange={(e) => setLeaveForm({ ...leaveForm, startDate: e.target.value })}
                style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
              />
            </div>

            <div>
              <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>End Date *</label>
              <input
                type="date"
                value={leaveForm.endDate}
                onChange={(e) => setLeaveForm({ ...leaveForm, endDate: e.target.value })}
                style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
              />
            </div>

            <div>
              <label style={{ fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Reason</label>
              <textarea
                placeholder="e.g., Personal leave, Medical leave, etc."
                value={leaveForm.reason}
                onChange={(e) => setLeaveForm({ ...leaveForm, reason: e.target.value })}
                style={{ width: '100%', border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', boxSizing: 'border-box', transition: 'border-color 0.2s', fontFamily: 'Inter, sans-serif', resize: 'vertical', minHeight: '80px' }}
                onFocus={(e) => e.target.style.borderColor = '#6B2D8B'}
                onBlur={(e) => e.target.style.borderColor = '#D8D8D8'}
              />
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '20px' }}>
              <button
                onClick={() => setShowLeaveModal(false)}
                style={{ backgroundColor: 'white', color: '#6B2D8B', border: '1px solid #6B2D8B', padding: '10px 22px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F5EFF9'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
              >
                Cancel
              </button>
              <button
                onClick={handleRequestLeave}
                style={{ backgroundColor: '#6B2D8B', color: 'white', border: 'none', padding: '10px 22px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
                onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
              >
                Submit Request
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
