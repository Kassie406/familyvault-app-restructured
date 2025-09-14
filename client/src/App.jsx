import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import LeftSidebar from './components/LeftSidebar'
import Dashboard from './pages/Dashboard'
import Inbox from './pages/Inbox'
import Reminders from './pages/Reminders'
import Property from './pages/Property'
import Finance from './pages/Finance'
import Referrals from './pages/Referrals'
import './styles/App.css'

function App() {
  const [isLeftSidebarOpen, setIsLeftSidebarOpen] = useState(false)
  const [isMainSidebarCollapsed, setIsMainSidebarCollapsed] = useState(false)

  const toggleLeftSidebar = () => {
    setIsLeftSidebarOpen(!isLeftSidebarOpen)
    setIsMainSidebarCollapsed(!isLeftSidebarOpen)
  }

  const closeLeftSidebar = () => {
    setIsLeftSidebarOpen(false)
    setIsMainSidebarCollapsed(false)
  }

  return (
    <Router>
      <div className="app">
        <Sidebar 
          isCollapsed={isMainSidebarCollapsed}
          onInboxClick={toggleLeftSidebar}
        />
        <LeftSidebar 
          isOpen={isLeftSidebarOpen}
          onClose={closeLeftSidebar}
        />
        <main className={`main-content ${isMainSidebarCollapsed ? 'sidebar-collapsed' : ''} ${isLeftSidebarOpen ? 'left-sidebar-open' : ''}`}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/inbox" element={<Inbox />} />
            <Route path="/reminders" element={<Reminders />} />
            <Route path="/property" element={<Property />} />
            <Route path="/finance" element={<Finance />} />
            <Route path="/referrals" element={<Referrals />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
