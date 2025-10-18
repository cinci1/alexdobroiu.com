import React from 'react';
import { AlertTriangle, Shield, HardHat, Eye } from 'lucide-react';
import './SafetyAlerts.css';

const SafetyAlerts: React.FC = () => {
  const alerts = [
    {
      id: 1,
      type: 'critical',
      title: 'Safety Violation Detected',
      description: 'Hard hat not worn in construction zone',
      location: 'Downtown Office Complex - Floor 3',
      time: '2 hours ago',
      icon: HardHat
    },
    {
      id: 2,
      type: 'warning',
      title: 'Equipment Inspection Due',
      description: 'Crane inspection overdue by 3 days',
      location: 'Residential Tower A',
      time: '4 hours ago',
      icon: AlertTriangle
    },
    {
      id: 3,
      type: 'info',
      title: 'Safety Training Reminder',
      description: 'Monthly safety training scheduled',
      location: 'All Projects',
      time: '1 day ago',
      icon: Shield
    },
    {
      id: 4,
      type: 'warning',
      title: 'Weather Alert',
      description: 'High winds expected tomorrow',
      location: 'Industrial Warehouse',
      time: '2 days ago',
      icon: Eye
    }
  ];

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return <AlertTriangle size={16} className="alert-icon critical" />;
      case 'warning':
        return <AlertTriangle size={16} className="alert-icon warning" />;
      case 'info':
        return <Shield size={16} className="alert-icon info" />;
      default:
        return <AlertTriangle size={16} className="alert-icon" />;
    }
  };


  return (
    <div className="safety-alerts">
      {alerts.map((alert) => (
        <div key={alert.id} className={`alert-item ${alert.type}`}>
          <div className="alert-icon-container">
            {getAlertIcon(alert.type)}
          </div>
          <div className="alert-content">
            <div className="alert-header">
              <h4 className="alert-title">{alert.title}</h4>
              <span className="alert-time">{alert.time}</span>
            </div>
            <p className="alert-description">{alert.description}</p>
            <p className="alert-location">{alert.location}</p>
          </div>
        </div>
      ))}
      
      <div className="safety-summary">
        <div className="summary-item">
          <span className="summary-label">Safety Score</span>
          <span className="summary-value">98.5%</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Days Since Incident</span>
          <span className="summary-value">45</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Active Alerts</span>
          <span className="summary-value">{alerts.length}</span>
        </div>
      </div>
    </div>
  );
};

export default SafetyAlerts;