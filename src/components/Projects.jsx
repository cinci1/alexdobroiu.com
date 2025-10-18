import React, { useState } from 'react'
import { 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  MapPin, 
  DollarSign, 
  Users, 
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle
} from 'lucide-react'
import './Projects.css'

const Projects = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const projects = [
    {
      id: 1,
      name: 'Downtown Office Complex',
      location: '123 Main St, Downtown',
      status: 'completed',
      progress: 100,
      budget: 2500000,
      spent: 2400000,
      startDate: '2023-01-15',
      endDate: '2023-12-15',
      teamSize: 45,
      client: 'ABC Corporation'
    },
    {
      id: 2,
      name: 'Residential Tower A',
      location: '456 Oak Ave, Midtown',
      status: 'in-progress',
      progress: 75,
      budget: 1800000,
      spent: 1350000,
      startDate: '2023-06-01',
      endDate: '2024-03-01',
      teamSize: 32,
      client: 'XYZ Developers'
    },
    {
      id: 3,
      name: 'Shopping Mall Renovation',
      location: '789 Pine St, Uptown',
      status: 'in-progress',
      progress: 45,
      budget: 1200000,
      spent: 540000,
      startDate: '2023-09-01',
      endDate: '2024-06-01',
      teamSize: 28,
      client: 'Mall Group Inc'
    },
    {
      id: 4,
      name: 'Highway Bridge Construction',
      location: 'Highway 101, North',
      status: 'planning',
      progress: 15,
      budget: 5000000,
      spent: 750000,
      startDate: '2024-01-01',
      endDate: '2025-12-31',
      teamSize: 65,
      client: 'State DOT'
    },
    {
      id: 5,
      name: 'Warehouse Facility',
      location: '321 Industrial Blvd',
      status: 'on-hold',
      progress: 30,
      budget: 800000,
      spent: 240000,
      startDate: '2023-03-01',
      endDate: '2023-11-01',
      teamSize: 20,
      client: 'Logistics Co'
    }
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle size={16} className="status-icon completed" />
      case 'in-progress':
        return <Clock size={16} className="status-icon in-progress" />
      case 'planning':
        return <AlertCircle size={16} className="status-icon planning" />
      case 'on-hold':
        return <XCircle size={16} className="status-icon on-hold" />
      default:
        return <AlertCircle size={16} className="status-icon" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return '#10b981'
      case 'in-progress':
        return '#3b82f6'
      case 'planning':
        return '#f59e0b'
      case 'on-hold':
        return '#ef4444'
      default:
        return '#64748b'
    }
  }

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.client.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || project.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="projects">
      <div className="projects-header">
        <div className="header-content">
          <h2>Projects</h2>
          <p>Manage and track all construction projects</p>
        </div>
        <button className="add-project-btn">
          <Plus size={20} />
          Add Project
        </button>
      </div>

      <div className="projects-controls">
        <div className="search-container">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search projects..."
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
            <option value="completed">Completed</option>
            <option value="in-progress">In Progress</option>
            <option value="planning">Planning</option>
            <option value="on-hold">On Hold</option>
          </select>
        </div>
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-header">
              <div className="project-title">
                <h3>{project.name}</h3>
                <div className="project-status">
                  {getStatusIcon(project.status)}
                  <span style={{ color: getStatusColor(project.status) }}>
                    {project.status.replace('-', ' ').toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            <div className="project-details">
              <div className="detail-item">
                <MapPin size={16} />
                <span>{project.location}</span>
              </div>
              <div className="detail-item">
                <Users size={16} />
                <span>{project.teamSize} team members</span>
              </div>
              <div className="detail-item">
                <Calendar size={16} />
                <span>{formatDate(project.startDate)} - {formatDate(project.endDate)}</span>
              </div>
            </div>

            <div className="project-progress">
              <div className="progress-header">
                <span>Progress</span>
                <span>{project.progress}%</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
            </div>

            <div className="project-budget">
              <div className="budget-item">
                <DollarSign size={16} />
                <div className="budget-details">
                  <span className="budget-label">Budget</span>
                  <span className="budget-amount">{formatCurrency(project.budget)}</span>
                </div>
              </div>
              <div className="budget-item">
                <DollarSign size={16} />
                <div className="budget-details">
                  <span className="budget-label">Spent</span>
                  <span className="budget-amount">{formatCurrency(project.spent)}</span>
                </div>
              </div>
            </div>

            <div className="project-client">
              <strong>Client:</strong> {project.client}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Projects