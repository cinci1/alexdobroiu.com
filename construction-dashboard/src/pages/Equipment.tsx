import React, { useState } from 'react';
import { Plus, Search, Filter, Wrench, AlertTriangle } from 'lucide-react';
import './Equipment.css';

const Equipment: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const equipment = [
    {
      id: 1,
      name: 'Excavator CAT 320',
      type: 'Heavy Machinery',
      status: 'operational',
      utilization: 85,
      nextMaintenance: '2024-02-15',
      location: 'Downtown Office Complex',
      operator: 'Mike Johnson',
      fuelLevel: 75
    },
    {
      id: 2,
      name: 'Crane Liebherr LTM 1100',
      type: 'Heavy Machinery',
      status: 'maintenance',
      utilization: 0,
      nextMaintenance: '2024-01-30',
      location: 'Residential Tower A',
      operator: 'Sarah Wilson',
      fuelLevel: 0
    },
    {
      id: 3,
      name: 'Bulldozer Komatsu D61',
      type: 'Heavy Machinery',
      status: 'operational',
      utilization: 92,
      nextMaintenance: '2024-03-10',
      location: 'Industrial Warehouse',
      operator: 'Tom Brown',
      fuelLevel: 60
    },
    {
      id: 4,
      name: 'Concrete Mixer Volvo',
      type: 'Concrete Equipment',
      status: 'idle',
      utilization: 45,
      nextMaintenance: '2024-02-20',
      location: 'Shopping Mall Renovation',
      operator: 'Lisa Davis',
      fuelLevel: 40
    },
    {
      id: 5,
      name: 'Forklift Toyota',
      type: 'Material Handling',
      status: 'operational',
      utilization: 78,
      nextMaintenance: '2024-02-05',
      location: 'Industrial Warehouse',
      operator: 'John Smith',
      fuelLevel: 90
    },
    {
      id: 6,
      name: 'Generator Caterpillar',
      type: 'Power Equipment',
      status: 'operational',
      utilization: 65,
      nextMaintenance: '2024-02-25',
      location: 'Office Building B',
      operator: 'Alex Green',
      fuelLevel: 85
    }
  ];

  const filteredEquipment = equipment.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || item.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusCount = (status: string) => {
    return equipment.filter(item => item.status === status).length;
  };

  const getTotalUtilization = () => {
    const operational = equipment.filter(item => item.status === 'operational');
    if (operational.length === 0) return 0;
    return Math.round(operational.reduce((acc, item) => acc + item.utilization, 0) / operational.length);
  };

  return (
    <div className="equipment-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1 className="page-title">Equipment Management</h1>
            <p className="page-subtitle">Track and manage construction equipment and machinery</p>
          </div>
          <button className="btn-primary">
            <Plus size={20} />
            Add Equipment
          </button>
        </div>

        <div className="equipment-controls">
          <div className="search-container">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search equipment, type, or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="filter-container">
            <Filter size={20} className="filter-icon" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Status</option>
              <option value="operational">Operational</option>
              <option value="maintenance">In Maintenance</option>
              <option value="idle">Idle</option>
            </select>
          </div>
        </div>

        <div className="equipment-stats">
          <div className="stat-card">
            <div className="stat-icon">
              <Wrench size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{equipment.length}</div>
              <div className="stat-label">Total Equipment</div>
            </div>
          </div>
          
          <div className="stat-card operational">
            <div className="stat-icon">
              <Wrench size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{getStatusCount('operational')}</div>
              <div className="stat-label">Operational</div>
            </div>
          </div>
          
          <div className="stat-card maintenance">
            <div className="stat-icon">
              <AlertTriangle size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{getStatusCount('maintenance')}</div>
              <div className="stat-label">In Maintenance</div>
            </div>
          </div>
          
          <div className="stat-card utilization">
            <div className="stat-icon">
              <Wrench size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{getTotalUtilization()}%</div>
              <div className="stat-label">Avg. Utilization</div>
            </div>
          </div>
        </div>

        <div className="equipment-list">
          {filteredEquipment.map((item) => (
            <div key={item.id} className="equipment-card">
              <div className="equipment-header">
                <div className="equipment-info">
                  <div className="equipment-icon">
                    <Wrench size={24} />
                  </div>
                  <div>
                    <h3 className="equipment-name">{item.name}</h3>
                    <p className="equipment-type">{item.type}</p>
                    <p className="equipment-location">📍 {item.location}</p>
                  </div>
                </div>
                <div className={`equipment-status-badge ${item.status}`}>
                  {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                </div>
              </div>
              
              <div className="equipment-details">
                <div className="detail-row">
                  <span className="detail-label">Operator:</span>
                  <span className="detail-value">{item.operator}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Utilization:</span>
                  <div className="utilization-container">
                    <div className="utilization-bar">
                      <div 
                        className="utilization-fill"
                        style={{ width: `${item.utilization}%` }}
                      />
                    </div>
                    <span className="utilization-value">{item.utilization}%</span>
                  </div>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Fuel Level:</span>
                  <div className="fuel-container">
                    <div className="fuel-bar">
                      <div 
                        className="fuel-fill"
                        style={{ width: `${item.fuelLevel}%` }}
                      />
                    </div>
                    <span className="fuel-value">{item.fuelLevel}%</span>
                  </div>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Next Maintenance:</span>
                  <span className="detail-value">
                    {new Date(item.nextMaintenance).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Equipment;