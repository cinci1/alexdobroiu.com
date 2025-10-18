import React from 'react';
import { Truck, Wrench, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import './EquipmentStatus.css';

const EquipmentStatus: React.FC = () => {
  const equipment = [
    {
      id: 1,
      name: 'Excavator CAT 320',
      status: 'operational',
      utilization: 85,
      nextMaintenance: '2024-02-15',
      location: 'Downtown Office Complex'
    },
    {
      id: 2,
      name: 'Crane Liebherr LTM 1100',
      status: 'maintenance',
      utilization: 0,
      nextMaintenance: '2024-01-30',
      location: 'Residential Tower A'
    },
    {
      id: 3,
      name: 'Bulldozer Komatsu D61',
      status: 'operational',
      utilization: 92,
      nextMaintenance: '2024-03-10',
      location: 'Industrial Warehouse'
    },
    {
      id: 4,
      name: 'Concrete Mixer Volvo',
      status: 'idle',
      utilization: 45,
      nextMaintenance: '2024-02-20',
      location: 'Shopping Mall Renovation'
    },
    {
      id: 5,
      name: 'Forklift Toyota',
      status: 'operational',
      utilization: 78,
      nextMaintenance: '2024-02-05',
      location: 'Industrial Warehouse'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'operational':
        return <CheckCircle size={16} className="status-icon operational" />;
      case 'maintenance':
        return <Wrench size={16} className="status-icon maintenance" />;
      case 'idle':
        return <Clock size={16} className="status-icon idle" />;
      default:
        return <AlertCircle size={16} className="status-icon" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational':
        return '#059669';
      case 'maintenance':
        return '#d97706';
      case 'idle':
        return '#6b7280';
      default:
        return '#dc2626';
    }
  };

  const getUtilizationColor = (utilization: number) => {
    if (utilization >= 80) return '#059669';
    if (utilization >= 60) return '#d97706';
    return '#dc2626';
  };

  return (
    <div className="equipment-status">
      <div className="equipment-list">
        {equipment.map((item) => (
          <div key={item.id} className="equipment-item">
            <div className="equipment-header">
              <div className="equipment-info">
                <Truck size={20} className="equipment-icon" />
                <div>
                  <h4 className="equipment-name">{item.name}</h4>
                  <p className="equipment-location">{item.location}</p>
                </div>
              </div>
              <div className="equipment-status-badge">
                {getStatusIcon(item.status)}
                <span style={{ color: getStatusColor(item.status) }}>
                  {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                </span>
              </div>
            </div>
            
            <div className="equipment-metrics">
              <div className="metric">
                <span className="metric-label">Utilization</span>
                <div className="utilization-bar">
                  <div 
                    className="utilization-fill"
                    style={{ 
                      width: `${item.utilization}%`,
                      backgroundColor: getUtilizationColor(item.utilization)
                    }}
                  />
                </div>
                <span className="metric-value">{item.utilization}%</span>
              </div>
              
              <div className="metric">
                <span className="metric-label">Next Maintenance</span>
                <span className="metric-value">
                  {new Date(item.nextMaintenance).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric'
                  })}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="equipment-summary">
        <div className="summary-stats">
          <div className="stat">
            <span className="stat-value">12</span>
            <span className="stat-label">Total Equipment</span>
          </div>
          <div className="stat">
            <span className="stat-value">8</span>
            <span className="stat-label">Operational</span>
          </div>
          <div className="stat">
            <span className="stat-value">2</span>
            <span className="stat-label">In Maintenance</span>
          </div>
          <div className="stat">
            <span className="stat-value">2</span>
            <span className="stat-label">Idle</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EquipmentStatus;