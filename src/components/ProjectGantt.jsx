const phaseColors = {
  'Scoping': '#6B2D8B',
  'Content Prep': '#9B59B6',
  'Delivery': '#2E86AB',
  'Feedback': '#27AE60',
  'Closure': '#E67E22',
}

export default function ProjectGantt({ project }) {
  if (!project || !project.phases || project.phases.length === 0) {
    return <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '20px 24px', color: '#888', fontSize: '13px' }}>No phases defined</div>
  }

  const startDate = new Date(project.startDate)
  const endDate = new Date(project.endDate)
  const totalDays = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) || 1

  const getPosition = (date) => {
    const d = new Date(date)
    const diff = (d - startDate) / (1000 * 60 * 60 * 24)
    return Math.max(0, Math.min(totalDays, diff))
  }

  const getWidth = (start, end) => {
    const startPos = getPosition(start)
    const endPos = getPosition(end)
    return Math.max(1, endPos - startPos)
  }

  const chartHeight = project.phases.length * 90 + 100
  const svgWidth = 1200
  const pixelsPerDay = (svgWidth - 280) / totalDays

  // Generate week markers
  const weeks = []
  for (let i = 0; i <= totalDays; i += 7) {
    weeks.push(i)
  }

  return (
    <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: '20px 24px', overflowX: 'auto' }}>
      <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1A1A1A', margin: '0 0 16px 0' }}>Project Gantt Chart - Detailed View</h3>

      <div style={{ fontSize: '12px', color: '#666', marginBottom: '12px', display: 'flex', justifyContent: 'space-between' }}>
        <span><strong>Duration:</strong> {startDate.toLocaleDateString()} to {endDate.toLocaleDateString()} ({totalDays} days)</span>
        <span><strong>Status:</strong> {project.status}</span>
      </div>

      <svg width={svgWidth} height={chartHeight} style={{ border: '1px solid #E5D4F0', display: 'block' }}>
        {/* Timeline Header */}
        <g>
          {/* Week numbers */}
          {weeks.map((week, idx) => {
            const weekDate = new Date(startDate.getTime() + week * 86400000)
            return (
              <g key={`week-${idx}`}>
                <line
                  x1={280 + week * pixelsPerDay}
                  y1="40"
                  x2={280 + week * pixelsPerDay}
                  y2={chartHeight}
                  stroke="#F0F0F0"
                  strokeWidth="1"
                  strokeDasharray="2,2"
                />
                <text
                  x={280 + week * pixelsPerDay}
                  y="25"
                  style={{ fontSize: '10px', fontWeight: '600', fill: '#888', textAnchor: 'middle' }}
                >
                  W{Math.floor(week / 7) + 1}
                </text>
              </g>
            )
          })}
          <line x1="0" y1="40" x2={svgWidth} y2="40" stroke="#333" strokeWidth="2" />
        </g>

        {/* Phase rows */}
        {project.phases.map((phase, idx) => {
          const width = getWidth(phase.start, phase.end)
          const startPos = getPosition(phase.start)
          const barWidth = Math.max(20, width * pixelsPerDay)
          const barX = 280 + startPos * pixelsPerDay
          const rowY = 80 + idx * 90

          return (
            <g key={phase.name}>
              {/* Phase label with details */}
              <text x="10" y={rowY + 25} style={{ fontSize: '13px', fontWeight: '700', fill: '#1A1A1A' }}>
                {phase.name}
              </text>
              <text x="10" y={rowY + 45} style={{ fontSize: '10px', fontWeight: '600', fill: '#888' }}>
                {new Date(phase.start).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(phase.end).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </text>

              {/* Phase bar background */}
              <rect
                x={barX}
                y={rowY}
                width={barWidth}
                height="55"
                fill={phaseColors[phase.name] || '#999'}
                opacity="0.15"
                rx="4"
              />

              {/* Phase bar - completion fill */}
              <rect
                x={barX}
                y={rowY}
                width={(barWidth * (phase.complete || 0)) / 100}
                height="55"
                fill={phaseColors[phase.name] || '#999'}
                opacity="0.85"
                rx="4"
              />

              {/* Completion percentage and text */}
              <text
                x={barX + barWidth / 2}
                y={rowY + 35}
                style={{ fontSize: '12px', fontWeight: '700', fill: 'white', textAnchor: 'middle', pointerEvents: 'none' }}
              >
                {phase.complete || 0}%
              </text>

              {/* Border */}
              <rect
                x={barX}
                y={rowY}
                width={barWidth}
                height="55"
                fill="none"
                stroke={phaseColors[phase.name] || '#999'}
                strokeWidth="2"
                rx="4"
              />

              {/* Days count */}
              <text
                x={barX + barWidth + 8}
                y={rowY + 25}
                style={{ fontSize: '10px', fill: '#666', fontWeight: '600' }}
              >
                {width} days
              </text>
            </g>
          )
        })}

        {/* Today marker if within range */}
        {getPosition(new Date().toISOString().split('T')[0]) < totalDays && (
          <>
            <line
              x1={280 + getPosition(new Date().toISOString().split('T')[0]) * pixelsPerDay}
              y1="40"
              x2={280 + getPosition(new Date().toISOString().split('T')[0]) * pixelsPerDay}
              y2={chartHeight}
              stroke="#E74C3C"
              strokeWidth="2"
            />
            <text
              x={280 + getPosition(new Date().toISOString().split('T')[0]) * pixelsPerDay}
              y="60"
              style={{ fontSize: '10px', fontWeight: '700', fill: '#E74C3C', textAnchor: 'middle' }}
            >
              Today
            </text>
          </>
        )}
      </svg>

      {/* Legend */}
      <div style={{ marginTop: '16px', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px', fontSize: '12px' }}>
        {Object.entries(phaseColors).map(([phase, color]) => (
          <div key={phase} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '16px', height: '16px', borderRadius: '2px', backgroundColor: color, opacity: '0.85' }}></div>
            <span style={{ color: '#666' }}>{phase}</span>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div style={{ marginTop: '16px', padding: '12px', backgroundColor: '#F5EFF9', borderRadius: '8px' }}>
        <p style={{ fontSize: '12px', color: '#6B2D8B', margin: 0, fontWeight: '600' }}>
          Project Progress: <span style={{ color: '#1A1A1A', fontWeight: '700' }}>
            {Math.round((project.phases.reduce((sum, p) => sum + (p.complete || 0), 0) / project.phases.length))}% Complete
          </span>
        </p>
      </div>
    </div>
  )
}
