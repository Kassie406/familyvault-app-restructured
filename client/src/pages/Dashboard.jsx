import React, { useState, useEffect } from 'react'

const Dashboard = () => {
  const [stats, setStats] = useState({
    documents: 0,
    reminders: 0,
    properties: 0
  })

  useEffect(() => {
    // Fetch dashboard stats from API
    fetch('/api/health')
      .then(res => res.json())
      .then(data => console.log('API connected:', data))
      .catch(err => console.error('API connection failed:', err))
  }, [])

  return (
    <div className="page dashboard">
      <h1>📊 Dashboard</h1>
      <p>Welcome to your Family Vault dashboard</p>
      
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>📄 Documents</h3>
          <p className="stat-number">{stats.documents}</p>
          <p>Total documents stored</p>
        </div>
        <div className="dashboard-card">
          <h3>⏰ Reminders</h3>
          <p className="stat-number">{stats.reminders}</p>
          <p>Upcoming reminders</p>
        </div>
        <div className="dashboard-card">
          <h3>🏠 Properties</h3>
          <p className="stat-number">{stats.properties}</p>
          <p>Properties managed</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
