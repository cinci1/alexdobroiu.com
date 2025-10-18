import React from 'react';
import { Bell, Search, Menu } from 'lucide-react';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <button className="mobile-menu-btn">
            <Menu size={24} />
          </button>
          <div className="search-container">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search projects, equipment, team..."
              className="search-input"
            />
          </div>
        </div>
        
        <div className="header-right">
          <div className="notifications">
            <button className="notification-btn">
              <Bell size={20} />
              <span className="notification-badge">3</span>
            </button>
          </div>
          
          <div className="header-actions">
            <button className="action-btn primary">
              New Project
            </button>
            <button className="action-btn secondary">
              Quick Report
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;