import { NavLink } from 'react-router-dom'
import {
  Flame, LayoutDashboard, Users, BookOpen,
  Heart, NotebookPen, MessageSquare, BarChart3, Settings
} from 'lucide-react'

const navItems = [
  { to: '/',           icon: LayoutDashboard, label: 'Dashboard'       },
  { to: '/members',    icon: Users,           label: 'Members',  badge: 7 },
  { to: '/messages',   icon: MessageSquare,   label: 'Messages', badge: 2 },
  { to: '/curriculum', icon: BookOpen,         label: 'Curriculum'      },
  { to: '/prayer',     icon: Heart,           label: 'Prayer',   badge: 3 },
  { to: '/journal',    icon: NotebookPen,     label: 'Journal'         },
  { to: '/progress',   icon: BarChart3,       label: 'Progress'        },
]

export default function Sidebar({ role, setRole }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-flame">🔥</div>
        <div className="brand-text">
          <h1>Sons of the Furnace</h1>
          <p>HOI Mentorship</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        <span className="nav-label">Navigation</span>
        {navItems.map(({ to, icon: Icon, label, badge }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
          >
            <Icon className="nav-icon" size={16} />
            {label}
            {badge && <span className="nav-badge">{badge}</span>}
          </NavLink>
        ))}

        <span className="nav-label" style={{ marginTop: 12 }}>View As</span>
        <button
          className={`nav-item${role === 'mentor' ? ' active' : ''}`}
          onClick={() => setRole('mentor')}
          style={{ width: '100%', background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer' }}
        >
          <Flame className="nav-icon" size={16} />
          Mentor View
        </button>
        <button
          className={`nav-item${role === 'mentee' ? ' active' : ''}`}
          onClick={() => setRole('mentee')}
          style={{ width: '100%', background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer' }}
        >
          <Users className="nav-icon" size={16} />
          Mentee View
        </button>
      </nav>

      <div className="sidebar-user">
        <div className="user-avatar">CI</div>
        <div className="user-info">
          <div className="user-name">Chaazaq Israel</div>
          <div className="user-role">{role === 'mentor' ? 'The Seer — Yr 1' : 'Mentor'}</div>
        </div>
      </div>
    </aside>
  )
}
