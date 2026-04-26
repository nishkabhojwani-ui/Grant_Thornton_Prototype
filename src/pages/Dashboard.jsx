import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import KPICard from '../components/KPICard'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'
import { ChevronRight, TrendingUp, Calendar, Users, FileText } from 'lucide-react'

export default function Dashboard() {
  const { projects, sessions, revenue, changeLogs, leads, clients, trainers, role } = useContext(AppContext)
  const navigate = useNavigate()

  const activeProjects = projects.filter(p => ['In Delivery', 'Planning'].includes(p.status))
  const completedProjects = projects.filter(p => p.status === 'Completed')
  const aprilRevenue = revenue.find(r => r.month === 'Apr')
  const sessionsThisMonth = sessions.filter(s => s.date.startsWith('2025-04')).length
  const hotLeads = leads.filter(l => l.stage === 'Hot Lead').length
  const totalValue = leads.reduce((sum, l) => sum + l.estValue, 0)

  // Get sessions by day
  const sessionsByDay = {}
  sessions.forEach(s => {
    if (!sessionsByDay[s.date]) sessionsByDay[s.date] = []
    sessionsByDay[s.date].push(s)
  })

  // Project status distribution
  const projectStats = [
    { name: 'Planning', value: projects.filter(p => p.status === 'Planning').length, color: '#3B82F6' },
    { name: 'In Delivery', value: projects.filter(p => p.status === 'In Delivery').length, color: '#F59E0B' },
    { name: 'Completed', value: projects.filter(p => p.status === 'Completed').length, color: '#10B981' },
  ]

  const renderCalendarDay = (day) => {
    const dateStr = `2025-04-${String(day).padStart(2, '0')}`
    const daySessions = sessionsByDay[dateStr] || []
    const isToday = day === 26
    const isWeekend = new Date(2025, 3, day).getDay() === 0 || new Date(2025, 3, day).getDay() === 6

    return (
      <div
        key={day}
        style={{
          border: '1px solid #E5D4F0',
          padding: '8px',
          minHeight: '100px',
          borderRadius: '8px',
          cursor: daySessions.length > 0 ? 'pointer' : 'default',
          transition: 'all 0.2s',
          backgroundColor: isWeekend ? '#FAFAFA' : isToday ? '#FAF5FF' : 'white',
          position: 'relative',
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
              onClick={() => alert(`${session.title}\n${session.trainer}\n${session.duration}h`)}
              style={{
                fontSize: '11px',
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
  }

  const recentActivities = changeLogs.slice(0, 6)

  return (
    <div style={{ flex: 1, overflowY: 'auto', backgroundColor: '#F7F7F8' }}>
      <div style={{ padding: '28px 32px' }}>
        {/* KPI Cards Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '28px' }}>
          <KPICard title="Active Projects" value={activeProjects.length} change={20} index={0} />
          <KPICard title="April Revenue" value={`₹${aprilRevenue?.actual || 0}L`} unit={`of ₹${aprilRevenue?.budget || 0}L`} change={15} index={1} />
          <KPICard title="Sessions This Month" value={sessionsThisMonth} change={12} index={2} />
          <KPICard title="Pipeline Value" value={`₹${totalValue}L`} unit="across leads" change={8} index={3} />
        </div>

        {/* Main Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginBottom: '28px' }}>
          {/* Calendar */}
          <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px' }}>
            <div style={{ marginBottom: '20px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 4px 0' }}>April 2025 Calendar</h2>
              <p style={{ fontSize: '13px', color: '#888', margin: '0' }}>Click sessions to view details</p>
            </div>

            <div style={{ marginBottom: '12px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
                {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => (
                  <div key={day} style={{ textAlign: 'center', fontWeight: '700', color: '#6B2D8B', fontSize: '12px', padding: '10px', backgroundColor: '#F5EFF9', borderRadius: '4px' }}>
                    {day}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
              {Array(2).fill(null).map((_, i) => (
                <div key={`empty-${i}`}></div>
              ))}
              {Array.from({ length: 30 }).map((_, i) => renderCalendarDay(i + 1))}
            </div>
          </div>

          {/* Right Column: Charts */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Project Status */}
            <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 16px 0' }}>Project Status</h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={projectStats} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2} dataKey="value">
                    {projectStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ marginTop: '12px', fontSize: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {projectStats.map(stat => (
                  <div key={stat.name} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '12px', height: '12px', backgroundColor: stat.color, borderRadius: '2px' }}></div>
                    <span style={{ color: '#666' }}>{stat.name}: {stat.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Revenue Trend */}
            <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 16px 0' }}>Revenue Trend</h3>
              <ResponsiveContainer width="100%" height={150}>
                <LineChart data={revenue.slice(0, 6)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                  <XAxis dataKey="month" stroke="#999" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#999" style={{ fontSize: '12px' }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="actual" stroke="#6B2D8B" strokeWidth={2} name="Actual" />
                  <Line type="monotone" dataKey="budget" stroke="#CCC" strokeWidth={2} strokeDasharray="5 5" name="Budget" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Active Projects Cards */}
        <div style={{ marginBottom: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#1A1A1A', margin: 0 }}>Active Projects</h2>
            <button
              onClick={() => navigate('/projects')}
              style={{
                backgroundColor: 'transparent',
                border: 'none',
                color: '#6B2D8B',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              View All <ChevronRight size={16} />
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
            {activeProjects.map(project => {
              const client = clients.find(c => c.id === project.clientId)
              const trainer = trainers.find(t => t.id === project.trainerId)
              const projectSessions = sessions.filter(s => s.projectId === project.id)
              return (
                <div
                  key={project.id}
                  onClick={() => navigate(`/project/${project.id}`)}
                  style={{
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    padding: '16px',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    border: '1px solid #F0F0F0',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 8px 16px rgba(107,45,139,0.15)'
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.08)'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#1A1A1A', margin: 0, flex: 1 }}>{project.name}</h3>
                    <span
                      style={{
                        backgroundColor:
                          project.status === 'Planning' ? '#EBF5FB' :
                          project.status === 'In Delivery' ? '#FEF9E7' : '#EAFAF1',
                        color:
                          project.status === 'Planning' ? '#2471A3' :
                          project.status === 'In Delivery' ? '#B7950B' : '#1E8449',
                        fontSize: '11px',
                        fontWeight: '600',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {project.status}
                    </span>
                  </div>

                  <p style={{ fontSize: '12px', color: '#888', margin: '0 0 8px 0' }}>{client?.name || 'Unknown'}</p>

                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '12px', color: '#666' }}>Revenue</span>
                    <span style={{ fontSize: '12px', fontWeight: '700', color: '#6B2D8B' }}>₹{project.revenue}L</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <span style={{ fontSize: '12px', color: '#666' }}>Trainer</span>
                    <span style={{ fontSize: '12px', color: '#333' }}>{trainer?.name || 'Unknown'}</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '1px solid #F0F0F0' }}>
                    <span style={{ fontSize: '11px', color: '#999' }}>{projectSessions.length} sessions</span>
                    <button
                      style={{
                        backgroundColor: '#6B2D8B',
                        color: 'white',
                        border: 'none',
                        padding: '4px 12px',
                        borderRadius: '4px',
                        fontSize: '11px',
                        fontWeight: '600',
                        cursor: 'pointer',
                      }}
                      onClick={(e) => {
                        e.stopPropagation()
                        navigate(`/project/${project.id}`)
                      }}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Recent Activity Feed */}
        <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 16px 0' }}>Recent Activity</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {recentActivities.map(activity => (
              <div
                key={activity.id}
                style={{
                  borderLeft: '3px solid #6B2D8B',
                  backgroundColor: '#F5EFF9',
                  padding: '12px 16px',
                  borderRadius: '0 6px 6px 0',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <p style={{ fontSize: '13px', color: '#333', margin: 0, fontWeight: '500' }}>
                    <span style={{ color: '#6B2D8B', fontWeight: '700' }}>{activity.actor}</span> {activity.action} <span style={{ fontWeight: '600' }}>{activity.entity}</span>
                  </p>
                  <p style={{ fontSize: '11px', color: '#AAA', margin: '4px 0 0 0' }}>
                    {activity.timestamp.toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
