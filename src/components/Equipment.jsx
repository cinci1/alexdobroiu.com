import React, { useState } from 'react'
import { 
  Plus, 
  Search, 
  Filter, 
  Wrench, 
  Calendar, 
  AlertTriangle, 
  CheckCircle,
  Clock,
  XCircle
} from 'lucide-react'
import './Equipment.css'

const Equipment = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const equipment = [
    {
      id: 1,
      name: 'Caterpillar 320 Excavator',
      type: 'Excavator',
      status: 'operational',
      lastMaintenance: '2023-11-15',
      nextMaintenance: '2024-02-15',
      hoursUsed: 1250,
      totalHours: 5000,
      location: 'Site A - Downtown Project',
      operator: 'Mike Johnson'
    },
    {
      id: 2,
      name: 'Liebherr LTM 1050 Crane',
      type: 'Crane',
      status: 'maintenance',
      lastMaintenance: '2023-12-01',
      nextMaintenance: '2023-12-20',
      hoursUsed: 2100,
      totalHours: 8000,
      location: 'Site B - Residential Tower',
      operator: 'Sarah Wilson'
    },
    {
      id: 3,
      name: 'Komatsu D61PX Bulldozer',
      type: 'Bulldozer',
      status: 'operational',
      lastMaintenance: '2023-10-20',
      nextMaintenance: '2024-01-20',
      hoursUsed: 850,
      totalHours: 4000,
      location: 'Site C - Mall Renovation',
      operator: 'Tom Brown'
    },
    {
      id: 4,
      name: 'Volvo A25G Articulated Truck',
      type: 'Truck',
      status: 'out-of-service',
      lastMaintenance: '2023-09-10',
      nextMaintenance: '2024-01-10',
      hoursUsed: 3200,
      totalHours: 6000,
      location: 'Maintenance Yard',
      operator: 'N/A'
    },
    {
      id: 5,
      name: 'JCB 3CX Backhoe Loader',
      type: 'Backhoe',
      status: 'operational',
      lastMaintenance: '2023-11-30',
      nextMaintenance: '2024-02-28',
      hoursUsed: 450,
      totalHours: 3000,
      location: 'Site D - Bridge Project',
      operator: 'Lisa Davis'
    }
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'operational':
        return <CheckCircle size={16} className="status-icon operational" />
      case 'maintenance':
        return <Clock size={16} className="status-icon maintenance" />
      case 'out-of-service':
        return <XCircle size={16} className="status-icon out-of-service" />
      default:
        return <AlertTriangle size={16} className="status-icon" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'operational':
        return '#10b981'
      case 'maintenance':
        return '#f59e0b'
      case 'out-of-service':
        return '#ef4444'
      default:
        return '#64748b'
    }
  }

  const filteredEquipment = equipment.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || item.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getMaintenanceStatus = (nextMaintenance) => {
    const nextDate = new Date(nextMaintenance)
    const today = new Date()
    const daysUntil = Math.ceil((nextDate - today) / (1000 * 60 * 60 * 24))
    
    if (daysUntil < 0) return { status: 'overdue', color: '#ef4444' }
    if (daysUntil <= 7) return { status: 'due soon', color: '#f59e0b' }
    return { status: 'scheduled', color: '#10b981' }
  }

  return (
    <div className="equipment">
      <div className="equipment-header">
        <div className="header-content">
          <h2>Equipment Management</h2>
          <p>Track and manage construction equipment</p>
        </div>
        <button className="add-equipment-btn">
          <Plus size={20} />
          Add Equipment
        </button>
      </div>

      <div className="equipment-controls">
        <div className="search-container">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search equipment..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-container">
          <Filter size={18} />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Status</option>
            <option value="operational">Operational</option>
            <option value="maintenance">Maintenance</option>
            <option value="out-of-service">Out of Service</option>
          </select>
        </div>
      </div>

      <div className="equipment-grid">
        {filteredEquipment.map((item) => {
          const maintenanceStatus = getMaintenanceStatus(item.nextMaintenance)
          return (
            <div key={item.id} className="equipment-card">
              <div className="equipment-header-card">
                <div className="equipment-title">
                  <h3>{item.name}</h3>
                  <span className="equipment-type">{item.type}</span>
                </div>
                <div className="equipment-status">
                  {getStatusIcon(item.status)}
                  <span style={{ color: getStatusColor(item.status) }}>
                    {item.status.replace('-', ' ').toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="equipment-details">
                <div className="detail-item">
                  <Wrench size={16} />
                  <span>Hours: {item.hoursUsed.toLocaleString()} / {item.totalHours.toLocaleString()}</span>
                </div>
                <div className="detail-item">
                  <Calendar size={16} />
                  <span>Last Service: {formatDate(item.lastMaintenance)}</span>
                </div>
                <div className="detail-item">
                  <AlertTriangle size={16} />
                  <span style={{ color: maintenanceStatus.color }}>
                    Next Service: {formatDate(item.nextMaintenance)} ({maintenanceStatus.status})
                  </span>
                </div>
              </div>

              <div className="equipment-usage">
                <div className="usage-header">
                  <span>Usage</span>
                  <span>{Math.round((item.hoursUsed / item.totalHours) * 100)}%</span>
                </div>
                <div className="usage-bar">
                  <div 
                    className="usage-fill"
                    style={{ width: `${(item.hoursUsed / item.totalHours) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="equipment-location">
                <div className="location-item">
                  <strong>Location:</strong> {item.location}
                </div>
                <div className="location-item">
                  <strong>Operator:</strong> {item.operator}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Equipment