const borderColors = ['#6B2D8B', '#9B59B6', '#2E86AB', '#27AE60']

export default function KPICard({ title, value, change, unit = '', index = 0 }) {
  const isPositive = change >= 0
  const borderColor = borderColors[index % borderColors.length]

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '20px 24px',
      boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
      borderTop: `3px solid ${borderColor}`,
    }}>
      <h3 style={{ fontSize: '12px', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase', color: '#888', margin: '0 0 8px 0' }}>{title}</h3>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
        <div style={{ fontSize: '28px', fontWeight: '700', color: '#1A1A1A' }}>{value}</div>
        <span style={{ color: '#888', fontSize: '14px' }}>{unit}</span>
      </div>
      {change !== undefined && (
        <div style={{ fontSize: '12px', marginTop: '4px', color: isPositive ? '#27AE60' : '#E74C3C', fontWeight: '500' }}>
          {isPositive ? '↑' : '↓'} {Math.abs(change)}% vs last month
        </div>
      )}
    </div>
  )
}
