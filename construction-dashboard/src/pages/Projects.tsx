import React, { useState } from 'react';
import { Plus, Search, Filter, MoreVertical } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import './Projects.css';

const Projects: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'Downtown Office Complex',
      progress: 75,
      budget: '$1.2M',
      timeline: '3 months',
      status: 'on-track',
      team: 8,
      client: 'Metro Development Corp',
      startDate: '2023-10-15',
      endDate: '2024-04-15'
    },
    {
      id: 2,
      title: 'Residential Tower A',
      progress: 45,
      budget: '$850K',
      timeline: '5 months',
      status: 'delayed',
      team: 12,
      client: 'Urban Living LLC',
      startDate: '2023-11-01',
      endDate: '2024-06-01'
    },
    {
      id: 3,
      title: 'Shopping Mall Renovation',
      progress: 90,
      budget: '$650K',
      timeline: '1 month',
      status: 'on-track',
      team: 6,
      client: 'Retail Partners Inc',
      startDate: '2023-12-01',
      endDate: '2024-02-01'
    },
    {
      id: 4,
      title: 'Industrial Warehouse',
      progress: 25,
      budget: '$1.8M',
      timeline: '8 months',
      status: 'on-track',
      team: 15,
      client: 'Logistics Solutions',
      startDate: '2024-01-01',
      endDate: '2024-12-01'
    },
    {
      id: 5,
      title: 'Office Building B',
      progress: 60,
      budget: '$950K',
      timeline: '4 months',
      status: 'at-risk',
      team: 10,
      client: 'Corporate Holdings',
      startDate: '2023-09-15',
      endDate: '2024-03-15'
    },
    {
      id: 6,
      title: 'Retail Center',
      progress: 30,
      budget: '$720K',
      timeline: '6 months',
      status: 'on-track',
      team: 7,
      client: 'Shopping District Co',
      startDate: '2024-01-15',
      endDate: '2024-07-15'
    }
  ];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || project.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="projects-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1 className="page-title">Projects</h1>
            <p className="page-subtitle">Manage and track all construction projects</p>
          </div>
          <button className="btn-primary">
            <Plus size={20} />
            New Project
          </button>
        </div>

        <div className="projects-controls">
          <div className="search-container">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search projects or clients..."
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
              <option value="on-track">On Track</option>
              <option value="delayed">Delayed</option>
              <option value="at-risk">At Risk</option>
            </select>
          </div>
        </div>

        <div className="projects-stats">
          <div className="stat-card">
            <div className="stat-value">{projects.length}</div>
            <div className="stat-label">Total Projects</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">
              {projects.filter(p => p.status === 'on-track').length}
            </div>
            <div className="stat-label">On Track</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">
              {projects.filter(p => p.status === 'delayed').length}
            </div>
            <div className="stat-label">Delayed</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">
              ${projects.reduce((acc, p) => acc + parseFloat(p.budget.replace(/[$,]/g, '')), 0) / 1000}M
            </div>
            <div className="stat-label">Total Budget</div>
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card-container">
              <ProjectCard
                title={project.title}
                progress={project.progress}
                budget={project.budget}
                timeline={project.timeline}
                status={project.status as 'on-track' | 'delayed' | 'at-risk'}
                team={project.team}
              />
              <div className="project-actions">
                <button className="action-btn">
                  <MoreVertical size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;