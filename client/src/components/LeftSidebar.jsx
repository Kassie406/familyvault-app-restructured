import React from 'react'

const LeftSidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose}></div>}
      <div className={`left-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="left-sidebar-header">
          <h3>📥 Inbox</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="left-sidebar-content">
          <div className="inbox-section">
            <h4>Recent Documents</h4>
            <div className="document-list">
              <div className="document-item">📄 Insurance_Policy_2024.pdf</div>
              <div className="document-item">🏠 Property_Deed.pdf</div>
              <div className="document-item">💰 Tax_Documents_2023.zip</div>
            </div>
          </div>
          <div className="inbox-section">
            <h4>Quick Actions</h4>
            <button className="action-btn">📤 Upload Document</button>
            <button className="action-btn">📋 Create Reminder</button>
            <button className="action-btn">🔍 Search Documents</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default LeftSidebar
