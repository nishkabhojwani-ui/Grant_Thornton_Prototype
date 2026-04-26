import { Link, useLocation } from 'react-router-dom'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  TrendingUp,
  Calendar,
  BarChart3,
} from 'lucide-react'
import gtLogo from '../assets/Grant-Thornton-Logo.jpg'

const navItems = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard, roles: ['Admin', 'Manager', 'Trainer', 'Viewer'] },
  { label: 'Projects', path: '/projects', icon: FolderKanban, roles: ['Admin', 'Manager'] },
  { label: 'Trainer Hub', path: '/trainer-hub', icon: Users, roles: ['Admin', 'Manager'] },
  { label: 'CRM Pipeline', path: '/crm', icon: TrendingUp, roles: ['Admin', 'Manager'] },
  { label: 'Calendar', path: '/calendar', icon: Calendar, roles: ['Admin', 'Manager', 'Trainer', 'Viewer'] },
  { label: 'MIS & Reports', path: '/mis', icon: BarChart3, roles: ['Admin', 'Manager'] },
]

export default function Sidebar() {
  const { role } = useContext(AppContext)
  const location = useLocation()
  const visibleItems = navItems.filter(item => item.roles.includes(role))

  return (
    <div style={{ width: '240px', height: '100vh', backgroundColor: '#1A0A2E', display: 'flex', flexDirection: 'column', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
      {/* Logo Strip - White Background */}
      <div style={{ height: '80px', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid #EBEBEB' }}>
        <img src={gtLogo} alt="Grant Thornton" style={{ height: '56px', objectFit: 'contain' }} />
      </div>

      {/* Section Label */}
      <div style={{ fontSize: '10px', letterSpacing: '2px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', padding: '16px 20px 8px', fontWeight: '600' }}>
        Learning
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: '0 0 0 0' }}>
        {visibleItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          return (
            <Link
              key={item.path}
              to={item.path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 20px',
                fontSize: '13px',
                color: isActive ? 'white' : 'rgba(255,255,255,0.7)',
                backgroundColor: isActive ? 'rgba(107,45,139,0.35)' : 'transparent',
                borderLeft: isActive ? '3px solid #9B59B6' : '3px solid transparent',
                transition: 'all 0.2s',
                textDecoration: 'none',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => !isActive && (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.06)')}
              onMouseLeave={(e) => !isActive && (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.1)', fontSize: '11px', color: 'rgba(255,255,255,0.35)', lineHeight: '1.6' }}>
        Grant Thornton / L&D Platform / 2025
      </div>
    </div>
  )
}
