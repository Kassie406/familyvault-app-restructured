import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Sidebar = ({ isCollapsed, onInboxClick }) => {
  const location = useLocation()

  const menuItems = [
    { path: '/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/inbox', icon: '📥', label: 'Inbox', onClick: onInboxClick },
    { path: '/reminders', icon: '📝', label: 'Reminders' },
    { path: '/property', icon: '🏠', label: 'Property' },
    { path: '/finance', icon: '💰', label: 'Finance' },
    { path: '/referrals', icon: '🤝', label: 'Referrals' }
  ]

  return (
    <div className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <h2>🏠 Family Vault</h2>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <div key={item.path}>
            {item.onClick ? (
              <button
                className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                onClick={item.onClick}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </button>
            ) : (
              <Link
                to={item.path}
                className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </Link>
            )}
          </div>
        ))}
      </nav>
    </div>
  )
}

export default Sidebar
