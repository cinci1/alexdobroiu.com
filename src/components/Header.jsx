import React from 'react'
import { Menu, Bell, Search, User } from 'lucide-react'
import './Header.css'

const Header = ({ activeTab, sidebarOpen, setSidebarOpen }) => {
  const getPageTitle = () => {
    const titles = {
      dashboard: 'Dashboard',
      projects: 'Projects',
      equipment: 'Equipment',
      workforce: 'Workforce',
      safety: 'Safety',
      reports: 'Reports'
    }
    return titles[activeTab] || 'Dashboard'
  }

  return (
    <header className="header">
      <div className="header-left">
        <button 
          className="menu-btn"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <Menu size={20} />
        </button>
        <h1 className="page-title">{getPageTitle()}</h1>
      </div>
      
      <div className="header-right">
        <div className="search-container">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="search-input"
          />
        </div>
        
        <button className="notification-btn">
          <Bell size={18} />
          <span className="notification-badge">3</span>
        </button>
        
        <div className="user-profile">
          <div className="user-avatar">
            <User size={18} />
          </div>
          <span className="user-name">John Smith</span>
        </div>
      </div>
    </header>
  )
}

export default Header