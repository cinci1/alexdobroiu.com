import React, { useState } from 'react'
import { 
  Download, 
  Calendar, 
  Filter, 
  BarChart3, 
  TrendingUp, 
  DollarSign,
  Users,
  Wrench,
  Shield
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'
import './Reports.css'

const Reports = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('6months')
  const [selectedReport, setSelectedReport] = useState('overview')

  const projectData = [
    { name: 'Jan', completed: 12, ongoing: 8, budget: 1200000 },
    { name: 'Feb', completed: 15, ongoing: 10, budget: 1500000 },
    { name: 'Mar', completed: 18, ongoing: 12, budget: 1800000 },
    { name: 'Apr', completed: 22, ongoing: 15, budget: 2200000 },
    { name: 'May', completed: 25, ongoing: 18, budget: 2500000 },
    { name: 'Jun', completed: 28, ongoing: 20, budget: 2800000 },
  ]

  const budgetData = [
    { category: 'Labor', amount: 1200000, color: '#3b82f6' },
    { category: 'Materials', amount: 800000, color: '#10b981' },
    { category: 'Equipment', amount: 400000, color: '#f59e0b' },
    { category: 'Overhead', amount: 200000, color: '#ef4444' },
  ]

  const safetyData = [
    { name: 'Jan', incidents: 2, training: 45, inspections: 12 },
    { name: 'Feb', incidents: 1, training: 52, inspections: 15 },
    { name: 'Mar', incidents: 0, training: 48, inspections: 18 },
    { name: 'Apr', incidents: 1, training: 55, inspections: 20 },
    { name: 'May', incidents: 0, training: 60, inspections: 22 },
    { name: 'Jun', incidents: 1, training: 58, inspections: 25 },
  ]

  const equipmentData = [
    { name: 'Excavators', operational: 12, maintenance: 2, outOfService: 1 },
    { name: 'Cranes', operational: 6, maintenance: 1, outOfService: 1 },
    { name: 'Bulldozers', operational: 10, maintenance: 1, outOfService: 1 },
    { name: 'Trucks', operational: 20, maintenance: 3, outOfService: 2 },
  ]

  const workforceData = [
    { department: 'Management', count: 15, hours: 600 },
    { department: 'Operations', count: 85, hours: 3400 },
    { department: 'Safety', count: 8, hours: 320 },
    { department: 'Administration', count: 12, hours: 480 },
  ]

  const reportTypes = [
    { id: 'overview', name: 'Overview', icon: BarChart3 },
    { id: 'projects', name: 'Projects', icon: TrendingUp },
    { id: 'budget', name: 'Budget', icon: DollarSign },
    { id: 'workforce', name: 'Workforce', icon: Users },
    { id: 'equipment', name: 'Equipment', icon: Wrench },
    { id: 'safety', name: 'Safety', icon: Shield },
  ]

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const renderOverviewReport = () => (
    <div className="overview-report">
      <div className="report-section">
        <h3>Project Performance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={projectData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={(value) => [value, '']} />
            <Line type="monotone" dataKey="completed" stroke="#10b981" strokeWidth={2} name="Completed" />
            <Line type="monotone" dataKey="ongoing" stroke="#3b82f6" strokeWidth={2} name="Ongoing" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="report-section">
        <h3>Budget Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={budgetData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="amount"
            >
              {budgetData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => [formatCurrency(value), '']} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )

  const renderProjectsReport = () => (
    <div className="projects-report">
      <div className="report-section">
        <h3>Project Timeline</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={projectData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="completed" fill="#10b981" name="Completed Projects" />
            <Bar dataKey="ongoing" fill="#3b82f6" name="Ongoing Projects" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )

  const renderBudgetReport = () => (
    <div className="budget-report">
      <div className="report-section">
        <h3>Budget Breakdown</h3>
        <div className="budget-summary">
          {budgetData.map((item, index) => (
            <div key={index} className="budget-item">
              <div className="budget-color" style={{ backgroundColor: item.color }}></div>
              <div className="budget-details">
                <span className="budget-category">{item.category}</span>
                <span className="budget-amount">{formatCurrency(item.amount)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderWorkforceReport = () => (
    <div className="workforce-report">
      <div className="report-section">
        <h3>Workforce by Department</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={workforceData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="department" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Bar yAxisId="left" dataKey="count" fill="#3b82f6" name="Employees" />
            <Bar yAxisId="right" dataKey="hours" fill="#10b981" name="Hours" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )

  const renderEquipmentReport = () => (
    <div className="equipment-report">
      <div className="report-section">
        <h3>Equipment Status</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={equipmentData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="operational" stackId="a" fill="#10b981" name="Operational" />
            <Bar dataKey="maintenance" stackId="a" fill="#f59e0b" name="Maintenance" />
            <Bar dataKey="outOfService" stackId="a" fill="#ef4444" name="Out of Service" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )

  const renderSafetyReport = () => (
    <div className="safety-report">
      <div className="report-section">
        <h3>Safety Metrics</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={safetyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Line yAxisId="left" type="monotone" dataKey="incidents" stroke="#ef4444" strokeWidth={2} name="Incidents" />
            <Line yAxisId="right" type="monotone" dataKey="training" stroke="#10b981" strokeWidth={2} name="Training Hours" />
            <Line yAxisId="right" type="monotone" dataKey="inspections" stroke="#3b82f6" strokeWidth={2} name="Inspections" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )

  const renderReport = () => {
    switch (selectedReport) {
      case 'overview':
        return renderOverviewReport()
      case 'projects':
        return renderProjectsReport()
      case 'budget':
        return renderBudgetReport()
      case 'workforce':
        return renderWorkforceReport()
      case 'equipment':
        return renderEquipmentReport()
      case 'safety':
        return renderSafetyReport()
      default:
        return renderOverviewReport()
    }
  }

  return (
    <div className="reports">
      <div className="reports-header">
        <div className="header-content">
          <h2>Reports & Analytics</h2>
          <p>Generate and analyze construction reports</p>
        </div>
        <div className="header-actions">
          <div className="period-selector">
            <Calendar size={18} />
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="period-select"
            >
              <option value="1month">Last Month</option>
              <option value="3months">Last 3 Months</option>
              <option value="6months">Last 6 Months</option>
              <option value="1year">Last Year</option>
            </select>
          </div>
          <button className="download-btn">
            <Download size={18} />
            Download Report
          </button>
        </div>
      </div>

      <div className="reports-content">
        <div className="reports-sidebar">
          <h3>Report Types</h3>
          <div className="report-types">
            {reportTypes.map((type) => {
              const Icon = type.icon
              return (
                <button
                  key={type.id}
                  className={`report-type-btn ${selectedReport === type.id ? 'active' : ''}`}
                  onClick={() => setSelectedReport(type.id)}
                >
                  <Icon size={18} />
                  {type.name}
                </button>
              )
            })}
          </div>
        </div>

        <div className="reports-main">
          <div className="report-container">
            {renderReport()}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Reports