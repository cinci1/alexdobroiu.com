import React, { useState } from 'react'
import { 
  Plus, 
  Search, 
  Filter, 
  Users, 
  Calendar, 
  MapPin, 
  Phone, 
  Mail,
  Shield,
  Clock,
  CheckCircle
} from 'lucide-react'
import './Workforce.css'

const Workforce = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterDepartment, setFilterDepartment] = useState('all')

  const employees = [
    {
      id: 1,
      name: 'Mike Johnson',
      position: 'Site Supervisor',
      department: 'Management',
      status: 'active',
      phone: '+1 (555) 123-4567',
      email: 'mike.johnson@constructpro.com',
      location: 'Site A - Downtown Project',
      startDate: '2020-03-15',
      certifications: ['OSHA 30', 'First Aid', 'Crane Operator'],
      hoursThisWeek: 45,
      totalHours: 2080
    },
    {
      id: 2,
      name: 'Sarah Wilson',
      position: 'Crane Operator',
      department: 'Operations',
      status: 'active',
      phone: '+1 (555) 234-5678',
      email: 'sarah.wilson@constructpro.com',
      location: 'Site B - Residential Tower',
      startDate: '2019-08-20',
      certifications: ['Crane Operator', 'OSHA 10', 'Rigging'],
      hoursThisWeek: 42,
      totalHours: 1950
    },
    {
      id: 3,
      name: 'Tom Brown',
      position: 'Heavy Equipment Operator',
      department: 'Operations',
      status: 'active',
      phone: '+1 (555) 345-6789',
      email: 'tom.brown@constructpro.com',
      location: 'Site C - Mall Renovation',
      startDate: '2021-01-10',
      certifications: ['Heavy Equipment', 'OSHA 10'],
      hoursThisWeek: 40,
      totalHours: 1200
    },
    {
      id: 4,
      name: 'Lisa Davis',
      position: 'Safety Coordinator',
      department: 'Safety',
      status: 'active',
      phone: '+1 (555) 456-7890',
      email: 'lisa.davis@constructpro.com',
      location: 'Site D - Bridge Project',
      startDate: '2018-11-05',
      certifications: ['OSHA 30', 'First Aid', 'Safety Management', 'Hazard Recognition'],
      hoursThisWeek: 38,
      totalHours: 2500
    },
    {
      id: 5,
      name: 'John Smith',
      position: 'Project Manager',
      department: 'Management',
      status: 'on-leave',
      phone: '+1 (555) 567-8901',
      email: 'john.smith@constructpro.com',
      location: 'Office',
      startDate: '2017-06-01',
      certifications: ['PMP', 'OSHA 30', 'Construction Management'],
      hoursThisWeek: 0,
      totalHours: 3200
    }
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <CheckCircle size={16} className="status-icon active" />
      case 'on-leave':
        return <Clock size={16} className="status-icon on-leave" />
      default:
        return <CheckCircle size={16} className="status-icon" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return '#10b981'
      case 'on-leave':
        return '#f59e0b'
      default:
        return '#64748b'
    }
  }

  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.department.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterDepartment === 'all' || employee.department === filterDepartment
    return matchesSearch && matchesFilter
  })

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const departments = ['all', ...new Set(employees.map(emp => emp.department))]

  return (
    <div className="workforce">
      <div className="workforce-header">
        <div className="header-content">
          <h2>Workforce Management</h2>
          <p>Manage your construction team and workforce</p>
        </div>
        <button className="add-employee-btn">
          <Plus size={20} />
          Add Employee
        </button>
      </div>

      <div className="workforce-controls">
        <div className="search-container">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search employees..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-container">
          <Filter size={18} />
          <select
            value={filterDepartment}
            onChange={(e) => setFilterDepartment(e.target.value)}
            className="filter-select"
          >
            {departments.map(dept => (
              <option key={dept} value={dept}>
                {dept === 'all' ? 'All Departments' : dept}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="workforce-grid">
        {filteredEmployees.map((employee) => (
          <div key={employee.id} className="employee-card">
            <div className="employee-header">
              <div className="employee-avatar">
                <Users size={24} />
              </div>
              <div className="employee-info">
                <h3>{employee.name}</h3>
                <p className="employee-position">{employee.position}</p>
                <div className="employee-status">
                  {getStatusIcon(employee.status)}
                  <span style={{ color: getStatusColor(employee.status) }}>
                    {employee.status.replace('-', ' ').toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            <div className="employee-details">
              <div className="detail-item">
                <MapPin size={16} />
                <span>{employee.location}</span>
              </div>
              <div className="detail-item">
                <Phone size={16} />
                <span>{employee.phone}</span>
              </div>
              <div className="detail-item">
                <Mail size={16} />
                <span>{employee.email}</span>
              </div>
              <div className="detail-item">
                <Calendar size={16} />
                <span>Started: {formatDate(employee.startDate)}</span>
              </div>
            </div>

            <div className="employee-hours">
              <div className="hours-item">
                <Clock size={16} />
                <div className="hours-details">
                  <span className="hours-label">This Week</span>
                  <span className="hours-amount">{employee.hoursThisWeek}h</span>
                </div>
              </div>
              <div className="hours-item">
                <Clock size={16} />
                <div className="hours-details">
                  <span className="hours-label">Total Hours</span>
                  <span className="hours-amount">{employee.totalHours.toLocaleString()}h</span>
                </div>
              </div>
            </div>

            <div className="employee-certifications">
              <div className="certifications-header">
                <Shield size={16} />
                <span>Certifications</span>
              </div>
              <div className="certifications-list">
                {employee.certifications.map((cert, index) => (
                  <span key={index} className="certification-tag">
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Workforce