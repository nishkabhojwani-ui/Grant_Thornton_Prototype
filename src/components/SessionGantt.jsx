import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

export default function SessionGantt({ projectId }) {
  const { sessions } = useContext(AppContext)
  const projectSessions = sessions.filter(s => s.projectId === projectId)

  if (projectSessions.length === 0) {
    return <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '20px 24px', color: '#888', fontSize: '13px' }}>No sessions scheduled</div>
  }

  const startDate = new Date(Math.min(...projectSessions.map(s => new Date(s.date))))
  const endDate = new Date(Math.max(...projectSessions.map(s => new Date(s.date))))
  const totalDays = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1

  const getPosition = (date) => {
    const d = new Date(date)
    const diff = (d - startDate) / (1000 * 60 * 60 * 24)
    return Math.max(0, diff)
  }

  const sessionColors = {
    'Module 1': '#6B2D8B',
    'Module 2': '#2E86AB',
    'Module 3': '#27AE60',
    'Module 4': '#E67E22',
    'Module 5': '#E74C3C',
  }

  const chartHeight = projectSessions.length * 60 + 80
  const svgWidth = 900

  return (
    <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px' }}>
      <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 16px 0' }}>Session-Level Gantt Chart</h3>

      <svg width={svgWidth} height={chartHeight} style={{ border: '1px solid #E5D4F0', overflow: 'auto' }}>
        {/* Header */}
        <g>
          <text x="10" y="25" style={{ fontSize: '12px', fontWeight: '700', fill: '#333' }}>Session</text>
          <line x1="0" y1="35" x2={svgWidth} y2="35" stroke="#E5D4F0" strokeWidth="1" />
        </g>

        {/* Session bars */}
        {projectSessions.map((session, idx) => {
          const pos = getPosition(session.date)
          const barX = 200 + (pos / totalDays) * (svgWidth - 220)
          const getColorForSession = (title) => {
            for (const [key, color] of Object.entries(sessionColors)) {
              if (title.includes(key)) return color
            }
            return '#6B2D8B'
          }

          return (
            <g key={session.id}>
              {/* Session label */}
              <text
                x="10"
                y={70 + idx * 60}
                style={{ fontSize: '11px', fontWeight: '600', fill: '#333' }}
              >
                {session.title.substring(0, 20)}
              </text>

              {/* Session bar */}
              <rect
                x={barX}
                y={50 + idx * 60}
                width="80"
                height="35"
                fill={getColorForSession(session.title)}
                rx="6"
                opacity="0.9"
              />

              {/* Duration label */}
              <text
                x={barX + 10}
                y={72 + idx * 60}
                style={{ fontSize: '11px', fontWeight: '700', fill: 'white' }}
              >
                {session.duration}h
              </text>
            </g>
          )
        })}
      </svg>

      {/* Legend */}
      <div style={{ marginTop: '12px', display: 'flex', gap: '16px', flexWrap: 'wrap', fontSize: '12px' }}>
        {Object.entries(sessionColors).map(([session, color]) => (
          <div key={session} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '2px', backgroundColor: color }}></div>
            <span style={{ color: '#666' }}>{session}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
