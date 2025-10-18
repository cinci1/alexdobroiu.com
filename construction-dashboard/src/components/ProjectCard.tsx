import React from 'react';
import { Calendar, Users, DollarSign, AlertCircle } from 'lucide-react';
import './ProjectCard.css';

interface ProjectCardProps {
  title: string;
  progress: number;
  budget: string;
  timeline: string;
  status: 'on-track' | 'delayed' | 'at-risk';
  team: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ 
  title, 
  progress, 
  budget, 
  timeline, 
  status, 
  team 
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'on-track':
        return '#059669';
      case 'delayed':
        return '#dc2626';
      case 'at-risk':
        return '#d97706';
      default:
        return '#6b7280';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delayed':
        return <AlertCircle size={16} />;
      default:
        return null;
    }
  };

  return (
    <div className="project-card">
      <div className="project-header">
        <h3 className="project-title">{title}</h3>
        <div className={`project-status ${status}`}>
          {getStatusIcon(status)}
          <span>{status.replace('-', ' ').toUpperCase()}</span>
        </div>
      </div>
      
      <div className="project-progress">
        <div className="progress-header">
          <span className="progress-label">Progress</span>
          <span className="progress-value">{progress}%</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ 
              width: `${progress}%`,
              backgroundColor: getStatusColor(status)
            }}
          />
        </div>
      </div>
      
      <div className="project-details">
        <div className="project-detail">
          <DollarSign size={16} className="detail-icon" />
          <span className="detail-label">Budget</span>
          <span className="detail-value">{budget}</span>
        </div>
        <div className="project-detail">
          <Calendar size={16} className="detail-icon" />
          <span className="detail-label">Timeline</span>
          <span className="detail-value">{timeline}</span>
        </div>
        <div className="project-detail">
          <Users size={16} className="detail-icon" />
          <span className="detail-label">Team</span>
          <span className="detail-value">{team} members</span>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;