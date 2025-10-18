import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './ProjectProgressChart.css';

const ProjectProgressChart: React.FC = () => {
  const data = [
    { name: 'Downtown Office', progress: 75, budget: 1200, spent: 900 },
    { name: 'Residential Tower', progress: 45, budget: 850, spent: 382 },
    { name: 'Mall Renovation', progress: 90, budget: 650, spent: 585 },
    { name: 'Industrial Warehouse', progress: 25, budget: 1800, spent: 450 },
    { name: 'Office Building B', progress: 60, budget: 950, spent: 570 },
    { name: 'Retail Center', progress: 30, budget: 720, spent: 216 }
  ];

  return (
    <div className="project-progress-chart">
      <div className="chart-header">
        <h3 className="chart-title">Project Progress Overview</h3>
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
      
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 12, fill: '#6b7280' }}
              axisLine={{ stroke: '#e2e8f0' }}
              tickLine={{ stroke: '#e2e8f0' }}
            />
            <YAxis 
              tick={{ fontSize: 12, fill: '#6b7280' }}
              axisLine={{ stroke: '#e2e8f0' }}
              tickLine={{ stroke: '#e2e8f0' }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
              formatter={(value, name) => [
                name === 'progress' ? `${value}%` : `$${value}K`,
                name === 'progress' ? 'Progress' : 'Budget'
              ]}
            />
            <Bar 
              dataKey="progress" 
              fill="#3b82f6" 
              radius={[4, 4, 0, 0]}
              name="progress"
            />
            <Bar 
              dataKey="budget" 
              fill="#10b981" 
              radius={[4, 4, 0, 0]}
              name="budget"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="chart-summary">
        <div className="summary-item">
          <span className="summary-label">Total Projects</span>
          <span className="summary-value">{data.length}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Avg. Progress</span>
          <span className="summary-value">
            {Math.round(data.reduce((acc, item) => acc + item.progress, 0) / data.length)}%
          </span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Total Budget</span>
          <span className="summary-value">
            ${data.reduce((acc, item) => acc + item.budget, 0)}K
          </span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Total Spent</span>
          <span className="summary-value">
            ${data.reduce((acc, item) => acc + item.spent, 0)}K
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProjectProgressChart;