import React from 'react';
import ProjectCard from '../components/ProjectCard';
import MetricCard from '../components/MetricCard';
import ProjectTimeline from '../components/ProjectTimeline';
import SafetyAlerts from '../components/SafetyAlerts';
import EquipmentStatus from '../components/EquipmentStatus';
import ProjectProgressChart from '../components/ProjectProgressChart';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Construction Dashboard</h1>
          <p className="dashboard-subtitle">Overview of your construction projects and operations</p>
        </div>

        {/* Key Metrics */}
        <div className="metrics-grid">
          <MetricCard
            title="Active Projects"
            value="12"
            change="+2"
            changeType="positive"
            icon="🏗️"
          />
          <MetricCard
            title="Total Budget"
            value="$2.4M"
            change="+5.2%"
            changeType="positive"
            icon="💰"
          />
          <MetricCard
            title="Safety Score"
            value="98.5%"
            change="+1.2%"
            changeType="positive"
            icon="🛡️"
          />
          <MetricCard
            title="Equipment Utilization"
            value="87%"
            change="-2.1%"
            changeType="negative"
            icon="🚛"
          />
        </div>

        {/* Main Content Grid */}
        <div className="dashboard-grid">
          {/* Left Column */}
          <div className="dashboard-left">
            <div className="section">
              <h2 className="section-title">Active Projects</h2>
              <div className="projects-grid">
                <ProjectCard
                  title="Downtown Office Complex"
                  progress={75}
                  budget="$1.2M"
                  timeline="3 months"
                  status="on-track"
                  team={8}
                />
                <ProjectCard
                  title="Residential Tower A"
                  progress={45}
                  budget="$850K"
                  timeline="5 months"
                  status="delayed"
                  team={12}
                />
                <ProjectCard
                  title="Shopping Mall Renovation"
                  progress={90}
                  budget="$650K"
                  timeline="1 month"
                  status="on-track"
                  team={6}
                />
                <ProjectCard
                  title="Industrial Warehouse"
                  progress={25}
                  budget="$1.8M"
                  timeline="8 months"
                  status="on-track"
                  team={15}
                />
              </div>
            </div>

            <div className="section">
              <h2 className="section-title">Project Timeline</h2>
              <ProjectTimeline />
            </div>
          </div>

          {/* Right Column */}
          <div className="dashboard-right">
            <div className="section">
              <h2 className="section-title">Safety Alerts</h2>
              <SafetyAlerts />
            </div>

            <div className="section">
              <h2 className="section-title">Equipment Status</h2>
              <EquipmentStatus />
            </div>

            <div className="section">
              <h2 className="section-title">Project Progress</h2>
              <ProjectProgressChart />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;