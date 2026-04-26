import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const statusColors = {
  'Planning': '#3B82F6',
  'In Delivery': '#F59E0B',
  'Completed': '#10B981',
  'Invoiced': '#8B5CF6',
}

export default function MasterGantt() {
  const { projects } = useContext(AppContext)

  const monthStart = new Date(2025, 3, 1) // April 1, 2025
  const monthEnd = new Date(2025, 3, 30) // April 30, 2025
  const totalDays = 30
  const daysPerWeek = 7

  const getDatePosition = (date) => {
    const d = new Date(date)
    const start = new Date(monthStart)
    const diff = (d - start) / (1000 * 60 * 60 * 24)
    return Math.max(0, Math.min(totalDays, diff))
  }

  const getBarPosition = (startDate, endDate) => {
    const start = getDatePosition(startDate)
    const end = getDatePosition(endDate)
    const width = Math.max(1, end - start)
    return { start, width }
  }

  const chartHeight = projects.length * 60 + 40
  const svgWidth = 1200
  const cellWidth = svgWidth / totalDays

  return (
    <div className="bg-white rounded-lg shadow-md p-6 overflow-x-auto">
      <h3 className="text-lg font-bold mb-4">Master Gantt Chart - April 2025</h3>

      <svg width={svgWidth} height={chartHeight} className="border border-gray-200">
        {/* Header with dates */}
        <g>
          {Array.from({ length: totalDays }).map((_, i) => (
            <g key={`header-${i}`}>
              <line x1={i * cellWidth} y1="30" x2={i * cellWidth} y2="40" stroke="#ddd" strokeWidth="1" />
              {i % 7 === 0 && (
                <text x={i * cellWidth + 5} y="25" className="text-xs font-medium" fill="#666">
                  {(i / 7 + 1).toFixed(0)}
                </text>
              )}
            </g>
          ))}
          <line x1="0" y1="40" x2={svgWidth} y2="40" stroke="#333" strokeWidth="2" />
        </g>

        {/* Project bars */}
        {projects.map((project, idx) => {
          const { start, width } = getBarPosition(project.startDate, project.endDate)
          const client = project.clientId ? `TCS|HDFC|Infosys|Reliance|Mahindra`.split('|')[project.clientId - 1] : 'Unknown'

          return (
            <g key={project.id}>
              {/* Project bar */}
              <rect
                x={start * cellWidth + 2}
                y={50 + idx * 60}
                width={width * cellWidth - 4}
                height="40"
                fill={statusColors[project.status]}
                rx="4"
                opacity="0.8"
              />
              {/* Label */}
              <text
                x={start * cellWidth + 10}
                y={75 + idx * 60}
                className="text-xs font-medium"
                fill="white"
              >
                {project.name.substring(0, 20)}
              </text>
            </g>
          )
        })}
      </svg>

      {/* Legend */}
      <div className="mt-4 flex gap-6 text-sm flex-wrap">
        {Object.entries(statusColors).map(([status, color]) => (
          <div key={status} className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: color }}></div>
            <span>{status}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
