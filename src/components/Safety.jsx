import React, { useState } from 'react'
import { 
  Plus, 
  Search, 
  Filter, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  Calendar,
  Users,
  FileText,
  TrendingUp
} from 'lucide-react'
import './Safety.css'

const Safety = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  const safetyIncidents = [
    {
      id: 1,
      title: 'Minor Cut on Hand',
      type: 'injury',
      severity: 'minor',
      date: '2023-12-10',
      location: 'Site A - Downtown Project',
      description: 'Worker sustained minor cut while handling materials',
      reportedBy: 'Mike Johnson',
      status: 'resolved',
      actionTaken: 'First aid applied, safety briefing conducted'
    },
    {
      id: 2,
      title: 'Near Miss - Falling Object',
      type: 'near-miss',
      severity: 'moderate',
      date: '2023-12-08',
      location: 'Site B - Residential Tower',
      description: 'Tool fell from scaffolding, no injury occurred',
      reportedBy: 'Sarah Wilson',
      status: 'investigating',
      actionTaken: 'Safety inspection scheduled'
    },
    {
      id: 3,
      title: 'Equipment Malfunction',
      type: 'equipment',
      severity: 'major',
      date: '2023-12-05',
      location: 'Site C - Mall Renovation',
      description: 'Crane hydraulic system failure during operation',
      reportedBy: 'Tom Brown',
      status: 'resolved',
      actionTaken: 'Equipment repaired, additional safety checks implemented'
    }
  ]

  const safetyTraining = [
    {
      id: 1,
      title: 'OSHA 30-Hour Construction Safety',
      date: '2023-12-15',
      participants: 25,
      instructor: 'Lisa Davis',
      status: 'completed',
      type: 'mandatory'
    },
    {
      id: 2,
      title: 'Fall Protection Training',
      date: '2023-12-20',
      participants: 18,
      instructor: 'Safety Team',
      status: 'scheduled',
      type: 'mandatory'
    },
    {
      id: 3,
      title: 'First Aid & CPR Certification',
      date: '2023-12-25',
      participants: 12,
      instructor: 'Red Cross',
      status: 'scheduled',
      type: 'optional'
    }
  ]

  const safetyMetrics = [
    { label: 'Days Since Last Incident', value: '5', color: '#10b981' },
    { label: 'Safety Score', value: '98%', color: '#3b82f6' },
    { label: 'Training Hours This Month', value: '156', color: '#8b5cf6' },
    { label: 'Active Safety Inspections', value: '8', color: '#f59e0b' }
  ]

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'minor':
        return <CheckCircle size={16} className="severity-icon minor" />
      case 'moderate':
        return <AlertTriangle size={16} className="severity-icon moderate" />
      case 'major':
        return <XCircle size={16} className="severity-icon major" />
      default:
        return <AlertTriangle size={16} className="severity-icon" />
    }
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'minor':
        return '#10b981'
      case 'moderate':
        return '#f59e0b'
      case 'major':
        return '#ef4444'
      default:
        return '#64748b'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'resolved':
        return <CheckCircle size={16} className="status-icon resolved" />
      case 'investigating':
        return <AlertTriangle size={16} className="status-icon investigating" />
      case 'completed':
        return <CheckCircle size={16} className="status-icon completed" />
      case 'scheduled':
        return <Calendar size={16} className="status-icon scheduled" />
      default:
        return <AlertTriangle size={16} className="status-icon" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'resolved':
      case 'completed':
        return '#10b981'
      case 'investigating':
      case 'scheduled':
        return '#f59e0b'
      default:
        return '#64748b'
    }
  }

  const filteredIncidents = safetyIncidents.filter(incident => {
    const matchesSearch = incident.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterType === 'all' || incident.type === filterType
    return matchesSearch && matchesFilter
  })

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="safety">
      <div className="safety-header">
        <div className="header-content">
          <h2>Safety Management</h2>
          <p>Monitor safety incidents, training, and compliance</p>
        </div>
        <button className="add-incident-btn">
          <Plus size={20} />
          Report Incident
        </button>
      </div>

      {/* Safety Metrics */}
      <div className="safety-metrics">
        {safetyMetrics.map((metric, index) => (
          <div key={index} className="metric-card">
            <div className="metric-icon">
              <Shield size={24} />
            </div>
            <div className="metric-content">
              <h3 style={{ color: metric.color }}>{metric.value}</h3>
              <p>{metric.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="safety-content">
        {/* Incidents Section */}
        <div className="incidents-section">
          <div className="section-header">
            <h3>Safety Incidents</h3>
            <div className="section-controls">
              <div className="search-container">
                <Search size={16} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search incidents..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>
              <div className="filter-container">
                <Filter size={16} />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="filter-select"
                >
                  <option value="all">All Types</option>
                  <option value="injury">Injury</option>
                  <option value="near-miss">Near Miss</option>
                  <option value="equipment">Equipment</option>
                </select>
              </div>
            </div>
          </div>

          <div className="incidents-list">
            {filteredIncidents.map((incident) => (
              <div key={incident.id} className="incident-card">
                <div className="incident-header">
                  <div className="incident-title">
                    <h4>{incident.title}</h4>
                    <div className="incident-meta">
                      <span className="incident-type">{incident.type.replace('-', ' ').toUpperCase()}</span>
                      <span className="incident-date">{formatDate(incident.date)}</span>
                    </div>
                  </div>
                  <div className="incident-severity">
                    {getSeverityIcon(incident.severity)}
                    <span style={{ color: getSeverityColor(incident.severity) }}>
                      {incident.severity.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="incident-details">
                  <div className="detail-item">
                    <Shield size={16} />
                    <span>{incident.location}</span>
                  </div>
                  <div className="detail-item">
                    <Users size={16} />
                    <span>Reported by: {incident.reportedBy}</span>
                  </div>
                  <div className="detail-item">
                    {getStatusIcon(incident.status)}
                    <span style={{ color: getStatusColor(incident.status) }}>
                      Status: {incident.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="incident-description">
                  <p>{incident.description}</p>
                </div>

                <div className="incident-action">
                  <strong>Action Taken:</strong> {incident.actionTaken}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Training Section */}
        <div className="training-section">
          <div className="section-header">
            <h3>Safety Training</h3>
            <button className="add-training-btn">
              <Plus size={16} />
              Schedule Training
            </button>
          </div>

          <div className="training-list">
            {safetyTraining.map((training) => (
              <div key={training.id} className="training-card">
                <div className="training-header">
                  <h4>{training.title}</h4>
                  <div className="training-status">
                    {getStatusIcon(training.status)}
                    <span style={{ color: getStatusColor(training.status) }}>
                      {training.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="training-details">
                  <div className="detail-item">
                    <Calendar size={16} />
                    <span>{formatDate(training.date)}</span>
                  </div>
                  <div className="detail-item">
                    <Users size={16} />
                    <span>{training.participants} participants</span>
                  </div>
                  <div className="detail-item">
                    <FileText size={16} />
                    <span>Instructor: {training.instructor}</span>
                  </div>
                </div>

                <div className="training-type">
                  <span className={`type-tag ${training.type}`}>
                    {training.type.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Safety