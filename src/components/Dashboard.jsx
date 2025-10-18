import React from 'react'
import { 
  Building2, 
  Wrench, 
  Users, 
  AlertTriangle, 
  TrendingUp, 
  DollarSign,
  Calendar,
  CheckCircle
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'
import './Dashboard.css'

const Dashboard = () => {
  // Sample data for charts
  const projectProgressData = [
    { name: 'Jan', completed: 12, ongoing: 8 },
    { name: 'Feb', completed: 15, ongoing: 10 },
    { name: 'Mar', completed: 18, ongoing: 12 },
    { name: 'Apr', completed: 22, ongoing: 15 },
    { name: 'May', completed: 25, ongoing: 18 },
    { name: 'Jun', completed: 28, ongoing: 20 },
  ]

  const equipmentData = [
    { name: 'Excavators', value: 15, color: '#3b82f6' },
    { name: 'Cranes', value: 8, color: '#10b981' },
    { name: 'Bulldozers', value: 12, color: '#f59e0b' },
    { name: 'Trucks', value: 25, color: '#ef4444' },
  ]

  const safetyData = [
    { name: 'Jan', incidents: 2, training: 45 },
    { name: 'Feb', incidents: 1, training: 52 },
    { name: 'Mar', incidents: 0, training: 48 },
    { name: 'Apr', incidents: 1, training: 55 },
    { name: 'May', incidents: 0, training: 60 },
    { name: 'Jun', incidents: 1, training: 58 },
  ]

  const stats = [
    {
      title: 'Active Projects',
      value: '24',
      change: '+12%',
      icon: Building2,
      color: 'blue',
      trend: 'up'
    },
    {
      title: 'Equipment Units',
      value: '60',
      change: '+5%',
      icon: Wrench,
      color: 'green',
      trend: 'up'
    },
    {
      title: 'Workforce',
      value: '156',
      change: '+8%',
      icon: Users,
      color: 'purple',
      trend: 'up'
    },
    {
      title: 'Safety Score',
      value: '98%',
      change: '+2%',
      icon: AlertTriangle,
      color: 'orange',
      trend: 'up'
    }
  ]

  const recentActivities = [
    { id: 1, action: 'Project "Downtown Office Complex" completed', time: '2 hours ago', type: 'success' },
    { id: 2, action: 'New equipment delivery scheduled', time: '4 hours ago', type: 'info' },
    { id: 3, action: 'Safety inspection passed', time: '6 hours ago', type: 'success' },
    { id: 4, action: 'Budget approval for Phase 2', time: '1 day ago', type: 'info' },
    { id: 5, action: 'Worker training session completed', time: '2 days ago', type: 'success' },
  ]

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Construction Dashboard</h2>
        <p>Overview of your construction operations</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className={`stat-card ${stat.color}`}>
              <div className="stat-icon">
                <Icon size={24} />
              </div>
              <div className="stat-content">
                <h3>{stat.value}</h3>
                <p>{stat.title}</p>
                <span className={`stat-change ${stat.trend}`}>
                  <TrendingUp size={14} />
                  {stat.change}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        <div className="chart-card">
          <h3>Project Progress</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={projectProgressData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="completed" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="ongoing" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Equipment Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={equipmentData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {equipmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Safety Chart */}
      <div className="safety-section">
        <div className="chart-card">
          <h3>Safety Metrics</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={safetyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Bar yAxisId="left" dataKey="incidents" fill="#ef4444" name="Incidents" />
              <Bar yAxisId="right" dataKey="training" fill="#10b981" name="Training Hours" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="activities-section">
        <div className="activities-card">
          <h3>Recent Activities</h3>
          <div className="activities-list">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="activity-item">
                <div className={`activity-icon ${activity.type}`}>
                  <CheckCircle size={16} />
                </div>
                <div className="activity-content">
                  <p>{activity.action}</p>
                  <span className="activity-time">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard