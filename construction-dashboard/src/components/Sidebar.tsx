import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Building2, 
  Truck, 
  Shield, 
  BarChart3, 
  Settings,
  Users
} from 'lucide-react';
import './Sidebar.css';

const Sidebar: React.FC = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: Home, label: 'Dashboard' },
    { path: '/projects', icon: Building2, label: 'Projects' },
    { path: '/equipment', icon: Truck, label: 'Equipment' },
    { path: '/safety', icon: Shield, label: 'Safety' },
    { path: '/reports', icon: BarChart3, label: 'Reports' },
    { path: '/team', icon: Users, label: 'Team' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <Building2 size={32} className="logo-icon" />
          <span className="logo-text">ConstructPro</span>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        <ul className="nav-list">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <li key={item.path} className="nav-item">
                <Link
                  to={item.path}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                >
                  <Icon size={20} className="nav-icon" />
                  <span className="nav-label">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      
      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar">
            <Users size={20} />
          </div>
          <div className="user-details">
            <div className="user-name">John Smith</div>
            <div className="user-role">Project Manager</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;