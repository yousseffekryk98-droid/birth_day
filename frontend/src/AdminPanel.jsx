import { useState, useEffect } from 'react'
import './AdminPanel.css'

function AdminPanel({ onClose, content, onSave }) {
  const [text, setText] = useState(content)

  const handleSave = () => {
    onSave(text)
    alert('Content saved successfully!')
  }

  return (
    <div className="admin-overlay">
      <div className="admin-panel">
        <div className="admin-header">
          <h2>🔐 Admin Panel</h2>
          <button className="admin-close" onClick={onClose}>✕</button>
        </div>

        <div className="admin-content">
          <div className="edit-section">
            <label>Main Title:</label>
            <input 
              type="text" 
              value={text.title} 
              onChange={(e) => setText({...text, title: e.target.value})}
              placeholder="Enter title"
            />
          </div>

          <div className="edit-section">
            <label>Subtitle:</label>
            <input 
              type="text" 
              value={text.subtitle} 
              onChange={(e) => setText({...text, subtitle: e.target.value})}
              placeholder="Enter subtitle"
            />
          </div>

          <div className="edit-section">
            <label>Main Message:</label>
            <textarea 
              value={text.message} 
              onChange={(e) => setText({...text, message: e.target.value})}
              placeholder="Enter main message"
              rows="3"
            />
          </div>

          <div className="edit-section">
            <label>Button 1 Text:</label>
            <input 
              type="text" 
              value={text.button1} 
              onChange={(e) => setText({...text, button1: e.target.value})}
              placeholder="Enter button 1 text"
            />
          </div>

          <div className="edit-section">
            <label>Button 2 Text:</label>
            <input 
              type="text" 
              value={text.button2} 
              onChange={(e) => setText({...text, button2: e.target.value})}
              placeholder="Enter button 2 text"
            />
          </div>

          <div className="edit-section">
            <label>Wish 1:</label>
            <input 
              type="text" 
              value={text.wish1} 
              onChange={(e) => setText({...text, wish1: e.target.value})}
              placeholder="Enter wish 1"
            />
          </div>

          <div className="edit-section">
            <label>Wish 2:</label>
            <input 
              type="text" 
              value={text.wish2} 
              onChange={(e) => setText({...text, wish2: e.target.value})}
              placeholder="Enter wish 2"
            />
          </div>

          <div className="edit-section">
            <label>Wish 3:</label>
            <input 
              type="text" 
              value={text.wish3} 
              onChange={(e) => setText({...text, wish3: e.target.value})}
              placeholder="Enter wish 3"
            />
          </div>
        </div>

        <div className="admin-footer">
          <button className="admin-btn-save" onClick={handleSave}>💾 Save Changes</button>
          <button className="admin-btn-cancel" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  )
}

export default AdminPanel
