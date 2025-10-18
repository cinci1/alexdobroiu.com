import React, { useState } from 'react';
import { Download, BarChart3, TrendingUp, FileText } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import './Reports.css';

const Reports: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('30d');

  const projectProgressData = [
    { name: 'Week 1', progress: 10, budget: 200 },
    { name: 'Week 2', progress: 25, budget: 450 },
    { name: 'Week 3', progress: 40, budget: 700 },
    { name: 'Week 4', progress: 60, budget: 950 },
    { name: 'Week 5', progress: 75, budget: 1200 },
    { name: 'Week 6', progress: 85, budget: 1400 },
    { name: 'Week 7', progress: 95, budget: 1600 }
  ];

  const safetyData = [
    { name: 'Incidents', value: 3, color: '#dc2626' },
    { name: 'Inspections', value: 12, color: '#3b82f6' },
    { name: 'Training', value: 8, color: '#059669' },
    { name: 'Resolved', value: 20, color: '#10b981' }
  ];

  const equipmentUtilizationData = [
    { name: 'Excavators', utilization: 85, maintenance: 2 },
    { name: 'Cranes', utilization: 70, maintenance: 1 },
    { name: 'Bulldozers', utilization: 92, maintenance: 0 },
    { name: 'Mixers', utilization: 45, maintenance: 1 },
    { name: 'Forklifts', utilization: 78, maintenance: 0 }
  ];

  const budgetData = [
    { month: 'Jan', budget: 2400, spent: 1800, remaining: 600 },
    { month: 'Feb', budget: 2400, spent: 2100, remaining: 300 },
    { month: 'Mar', budget: 2400, spent: 1950, remaining: 450 },
    { month: 'Apr', budget: 2400, spent: 2200, remaining: 200 },
    { month: 'May', budget: 2400, spent: 2050, remaining: 350 },
    { month: 'Jun', budget: 2400, spent: 2300, remaining: 100 }
  ];

  const reportCards = [
    {
      title: 'Project Progress Report',
      description: 'Detailed analysis of project completion rates and timelines',
      icon: BarChart3,
      color: '#3b82f6',
      data: '12 projects analyzed'
    },
    {
      title: 'Safety Performance',
      description: 'Safety incidents, inspections, and compliance metrics',
      icon: TrendingUp,
      color: '#059669',
      data: '98.5% safety score'
    },
    {
      title: 'Equipment Utilization',
      description: 'Equipment usage rates and maintenance schedules',
      icon: BarChart3,
      color: '#d97706',
      data: '87% avg utilization'
    },
    {
      title: 'Budget Analysis',
      description: 'Financial performance and cost tracking',
      icon: FileText,
      color: '#dc2626',
      data: '$2.4M total budget'
    }
  ];

  return (
    <div className="reports-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1 className="page-title">Reports & Analytics</h1>
            <p className="page-subtitle">Comprehensive insights into construction operations</p>
          </div>
          <div className="header-actions">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="period-select"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
            <button className="btn-primary">
              <Download size={20} />
              Export Report
            </button>
          </div>
        </div>

        <div className="report-cards">
          {reportCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div key={index} className="report-card">
                <div className="card-header">
                  <div className="card-icon" style={{ backgroundColor: card.color }}>
                    <Icon size={24} />
                  </div>
                  <h3 className="card-title">{card.title}</h3>
                </div>
                <p className="card-description">{card.description}</p>
                <div className="card-data">{card.data}</div>
                <button className="card-action">
                  <FileText size={16} />
                  Generate Report
                </button>
              </div>
            );
          })}
        </div>

        <div className="charts-section">
          <div className="chart-container">
            <div className="chart-header">
              <h3 className="chart-title">Project Progress Over Time</h3>
              <div className="chart-legend">
                <div className="legend-item">
                  <div className="legend-color progress"></div>
                  <span>Progress %</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color budget"></div>
                  <span>Budget (K$)</span>
                </div>
              </div>
            </div>
            <div className="chart-content">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={projectProgressData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6b7280' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="progress" 
                    stroke="#3b82f6" 
                    strokeWidth={3}
                    dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="budget" 
                    stroke="#10b981" 
                    strokeWidth={3}
                    dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="chart-container">
            <div className="chart-header">
              <h3 className="chart-title">Safety Metrics Distribution</h3>
            </div>
            <div className="chart-content">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={safetyData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {safetyData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="pie-legend">
              {safetyData.map((item, index) => (
                <div key={index} className="pie-legend-item">
                  <div 
                    className="pie-legend-color" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="pie-legend-label">{item.name}</span>
                  <span className="pie-legend-value">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="tables-section">
          <div className="table-container">
            <div className="table-header">
              <h3 className="table-title">Equipment Utilization</h3>
              <button className="table-action">
                <Download size={16} />
                Export
              </button>
            </div>
            <div className="table-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Equipment Type</th>
                    <th>Utilization</th>
                    <th>Maintenance</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {equipmentUtilizationData.map((item, index) => (
                    <tr key={index}>
                      <td className="equipment-name">{item.name}</td>
                      <td>
                        <div className="utilization-container">
                          <div className="utilization-bar">
                            <div 
                              className="utilization-fill"
                              style={{ width: `${item.utilization}%` }}
                            />
                          </div>
                          <span className="utilization-value">{item.utilization}%</span>
                        </div>
                      </td>
                      <td className="maintenance-count">{item.maintenance}</td>
                      <td>
                        <span className={`status-badge ${item.utilization > 80 ? 'high' : item.utilization > 60 ? 'medium' : 'low'}`}>
                          {item.utilization > 80 ? 'High' : item.utilization > 60 ? 'Medium' : 'Low'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="table-container">
            <div className="table-header">
              <h3 className="table-title">Budget Performance</h3>
              <button className="table-action">
                <Download size={16} />
                Export
              </button>
            </div>
            <div className="table-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Budget</th>
                    <th>Spent</th>
                    <th>Remaining</th>
                    <th>Variance</th>
                  </tr>
                </thead>
                <tbody>
                  {budgetData.map((item, index) => {
                    const variance = ((item.spent / item.budget) * 100).toFixed(1);
                    return (
                      <tr key={index}>
                        <td className="month-name">{item.month}</td>
                        <td className="budget-amount">${item.budget}K</td>
                        <td className="spent-amount">${item.spent}K</td>
                        <td className="remaining-amount">${item.remaining}K</td>
                        <td>
                          <span className={`variance-badge ${parseFloat(variance) > 90 ? 'over' : 'under'}`}>
                            {variance}%
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;