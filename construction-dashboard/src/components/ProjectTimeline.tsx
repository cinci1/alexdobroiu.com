import React from 'react';
import { Calendar, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import './ProjectTimeline.css';

const ProjectTimeline: React.FC = () => {
  const timelineEvents = [
    {
      id: 1,
      title: 'Foundation Complete',
      project: 'Downtown Office Complex',
      date: '2024-01-15',
      status: 'completed',
      description: 'Concrete foundation poured and cured'
    },
    {
      id: 2,
      title: 'Steel Frame Installation',
      project: 'Residential Tower A',
      date: '2024-01-20',
      status: 'in-progress',
      description: 'Steel structure assembly in progress'
    },
    {
      id: 3,
      title: 'Electrical Rough-in',
      project: 'Shopping Mall Renovation',
      date: '2024-01-25',
      status: 'upcoming',
      description: 'Electrical wiring installation scheduled'
    },
    {
      id: 4,
      title: 'Safety Inspection',
      project: 'Industrial Warehouse',
      date: '2024-01-28',
      status: 'upcoming',
      description: 'Monthly safety compliance check'
    },
    {
      id: 5,
      title: 'Roof Installation',
      project: 'Downtown Office Complex',
      date: '2024-02-05',
      status: 'upcoming',
      description: 'Roofing materials delivery and installation'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle size={16} className="status-icon completed" />;
      case 'in-progress':
        return <Clock size={16} className="status-icon in-progress" />;
      case 'upcoming':
        return <AlertCircle size={16} className="status-icon upcoming" />;
      default:
        return <Calendar size={16} className="status-icon" />;
    }
  };


  return (
    <div className="timeline">
      {timelineEvents.map((event, index) => (
        <div key={event.id} className="timeline-item">
          <div className="timeline-marker">
            {getStatusIcon(event.status)}
          </div>
          <div className="timeline-content">
            <div className="timeline-header">
              <h4 className="timeline-title">{event.title}</h4>
              <span className="timeline-date">
                {new Date(event.date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric'
                })}
              </span>
            </div>
            <p className="timeline-project">{event.project}</p>
            <p className="timeline-description">{event.description}</p>
          </div>
          {index < timelineEvents.length - 1 && <div className="timeline-line" />}
        </div>
      ))}
    </div>
  );
};

export default ProjectTimeline;