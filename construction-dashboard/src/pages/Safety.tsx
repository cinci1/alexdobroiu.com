import React, { useState } from 'react';
import { Shield, AlertTriangle, CheckCircle, Plus, Search, Filter } from 'lucide-react';
import './Safety.css';

const Safety: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const safetyIncidents = [
    {
      id: 1,
      type: 'incident',
      severity: 'high',
      title: 'Safety Violation - Hard Hat Not Worn',
      description: 'Worker found without hard hat in construction zone',
      location: 'Downtown Office Complex - Floor 3',
      date: '2024-01-15',
      status: 'resolved',
      reportedBy: 'Safety Inspector John',
      actionTaken: 'Immediate safety briefing conducted'
    },
    {
      id: 2,
      type: 'inspection',
      severity: 'medium',
      title: 'Equipment Safety Check',
      description: 'Monthly crane inspection completed',
      location: 'Residential Tower A',
      date: '2024-01-14',
      status: 'completed',
      reportedBy: 'Equipment Manager Sarah',
      actionTaken: 'All safety systems verified'
    },
    {
      id: 3,
      type: 'training',
      severity: 'low',
      title: 'Safety Training Session',
      description: 'Monthly safety training for all workers',
      location: 'All Projects',
      date: '2024-01-10',
      status: 'scheduled',
      reportedBy: 'Safety Coordinator Mike',
      actionTaken: 'Training materials prepared'
    },
    {
      id: 4,
      type: 'incident',
      severity: 'medium',
      title: 'Near Miss - Falling Object',
      description: 'Tool fell from scaffolding, no injuries',
      location: 'Industrial Warehouse',
      date: '2024-01-12',
      status: 'investigating',
      reportedBy: 'Site Supervisor Tom',
      actionTaken: 'Additional safety measures implemented'
    },
    {
      id: 5,
      type: 'inspection',
      severity: 'high',
      title: 'Emergency Equipment Check',
      description: 'Fire extinguishers and first aid kits inspected',
      location: 'Shopping Mall Renovation',
      date: '2024-01-08',
      status: 'completed',
      reportedBy: 'Safety Officer Lisa',
      actionTaken: 'All equipment verified and restocked'
    }
  ];

  const filteredIncidents = safetyIncidents.filter(incident => {
    const matchesSearch = incident.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || incident.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return '#dc2626';
      case 'medium':
        return '#d97706';
      case 'low':
        return '#059669';
      default:
        return '#6b7280';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved':
      case 'completed':
        return '#059669';
      case 'investigating':
        return '#d97706';
      case 'scheduled':
        return '#3b82f6';
      default:
        return '#6b7280';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'incident':
        return <AlertTriangle size={20} className="type-icon incident" />;
      case 'inspection':
        return <CheckCircle size={20} className="type-icon inspection" />;
      case 'training':
        return <Shield size={20} className="type-icon training" />;
      default:
        return <Shield size={20} className="type-icon" />;
    }
  };

  const getStats = () => {
    const total = safetyIncidents.length;
    const resolved = safetyIncidents.filter(i => i.status === 'resolved' || i.status === 'completed').length;
    const highSeverity = safetyIncidents.filter(i => i.severity === 'high').length;
    const thisMonth = safetyIncidents.filter(i => new Date(i.date).getMonth() === new Date().getMonth()).length;
    
    return { total, resolved, highSeverity, thisMonth };
  };

  const stats = getStats();

  return (
    <div className="safety-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1 className="page-title">Safety Management</h1>
            <p className="page-subtitle">Monitor safety incidents, inspections, and training</p>
          </div>
          <button className="btn-primary">
            <Plus size={20} />
            Report Incident
          </button>
        </div>

        <div className="safety-controls">
          <div className="search-container">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search incidents, inspections, or training..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="filter-container">
            <Filter size={20} className="filter-icon" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Types</option>
              <option value="incident">Incidents</option>
              <option value="inspection">Inspections</option>
              <option value="training">Training</option>
            </select>
          </div>
        </div>

        <div className="safety-stats">
          <div className="stat-card">
            <div className="stat-icon">
              <Shield size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.total}</div>
              <div className="stat-label">Total Reports</div>
            </div>
          </div>
          
          <div className="stat-card resolved">
            <div className="stat-icon">
              <CheckCircle size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.resolved}</div>
              <div className="stat-label">Resolved</div>
            </div>
          </div>
          
          <div className="stat-card high-severity">
            <div className="stat-icon">
              <AlertTriangle size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.highSeverity}</div>
              <div className="stat-label">High Severity</div>
            </div>
          </div>
          
          <div className="stat-card this-month">
            <div className="stat-icon">
              <Shield size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.thisMonth}</div>
              <div className="stat-label">This Month</div>
            </div>
          </div>
        </div>

        <div className="safety-incidents">
          {filteredIncidents.map((incident) => (
            <div key={incident.id} className={`incident-card ${incident.type}`}>
              <div className="incident-header">
                <div className="incident-type">
                  {getTypeIcon(incident.type)}
                  <span className="type-label">{incident.type.toUpperCase()}</span>
                </div>
                <div className="incident-meta">
                  <span 
                    className="severity-badge"
                    style={{ backgroundColor: getSeverityColor(incident.severity) }}
                  >
                    {incident.severity.toUpperCase()}
                  </span>
                  <span 
                    className="status-badge"
                    style={{ color: getStatusColor(incident.status) }}
                  >
                    {incident.status.toUpperCase()}
                  </span>
                </div>
              </div>
              
              <div className="incident-content">
                <h3 className="incident-title">{incident.title}</h3>
                <p className="incident-description">{incident.description}</p>
                
                <div className="incident-details">
                  <div className="detail-item">
                    <span className="detail-label">Location:</span>
                    <span className="detail-value">{incident.location}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Date:</span>
                    <span className="detail-value">
                      {new Date(incident.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Reported by:</span>
                    <span className="detail-value">{incident.reportedBy}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Action taken:</span>
                    <span className="detail-value">{incident.actionTaken}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Safety;