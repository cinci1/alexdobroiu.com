import React from 'react'
import { 
  LayoutDashboard, 
  Building2, 
  Wrench, 
  Users, 
  Shield, 
  BarChart3,
  X
} from 'lucide-react'
import './Sidebar.css'

const Sidebar = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: Building2 },
    { id: 'equipment', label: 'Equipment', icon: Wrench },
    { id: 'workforce', label: 'Workforce', icon: Users },
    { id: 'safety', label: 'Safety', icon: Shield },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
  ]

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)} />}
      <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <h2>ConstructPro</h2>
          <button className="close-btn" onClick={() => setIsOpen(false)}>
            <X size={20} />
          </button>
        </div>
        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab(item.id)
                  setIsOpen(false)
                }}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>
      </div>
    </>
  )
}

export default Sidebar