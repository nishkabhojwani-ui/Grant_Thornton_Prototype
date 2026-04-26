import { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { ChevronDown, Bell } from 'lucide-react'

export default function Topbar({ title }) {
  const { role, setRole } = useContext(AppContext)
  const [showRoleDropdown, setShowRoleDropdown] = useState(false)

  const roles = ['Admin', 'Manager', 'Trainer', 'Viewer']

  return (
    <div style={{ backgroundColor: 'white', borderBottom: '1px solid #EBEBEB', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingLeft: '32px', paddingRight: '32px' }}>
      {/* Title */}
      <h1 style={{ fontSize: '18px', fontWeight: '600', color: '#1A1A1A', margin: 0 }}>{title}</h1>

      {/* Right Section */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        {/* Bell Icon */}
        <Bell size={20} style={{ color: '#999', cursor: 'pointer' }} />

        {/* Role Switcher */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowRoleDropdown(!showRoleDropdown)}
            style={{
              border: '1px solid #D4B8E0',
              backgroundColor: 'white',
              color: '#6B2D8B',
              fontWeight: '600',
              padding: '6px 14px',
              borderRadius: '6px',
              fontSize: '13px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#FAF5FF')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'white')}
          >
            {role}
            <ChevronDown size={16} style={{ transition: 'transform 0.2s', transform: showRoleDropdown ? 'rotate(180deg)' : 'rotate(0)' }} />
          </button>

          {showRoleDropdown && (
            <div style={{
              position: 'absolute',
              right: 0,
              top: '100%',
              marginTop: '8px',
              backgroundColor: 'white',
              border: '1px solid #D8D8D8',
              borderRadius: '8px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
              zIndex: 50,
              minWidth: '180px',
              overflow: 'hidden',
            }}>
              {roles.map(r => (
                <button
                  key={r}
                  onClick={() => {
                    setRole(r)
                    setShowRoleDropdown(false)
                  }}
                  style={{
                    display: 'block',
                    width: '100%',
                    textAlign: 'left',
                    padding: '10px 16px',
                    fontSize: '13px',
                    fontWeight: '600',
                    color: role === r ? '#6B2D8B' : '#333',
                    backgroundColor: role === r ? '#F5EFF9' : 'white',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    borderBottom: r !== 'Viewer' ? '1px solid #F0F0F0' : 'none',
                  }}
                  onMouseEnter={(e) => !role === r && (e.currentTarget.style.backgroundColor = '#FAFAFA')}
                  onMouseLeave={(e) => !role === r && (e.currentTarget.style.backgroundColor = 'white')}
                >
                  {r}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
