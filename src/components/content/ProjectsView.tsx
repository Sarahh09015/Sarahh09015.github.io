import React, { useState } from 'react';

// Define the properties that represent a developer project
interface Project {
  id: string;
  name: string;
  icon: string;
  tech: string[];
  description: string;
  github?: string;
  demo?: string;
  details: string;
  image?: string;
  isFuture?: boolean;
  futureProjectsList?: {
    title: string;
    badge: string;
    tech: string[];
    description: string;
    details: string;
  }[];
}

export const ProjectsView: React.FC = () => {
  // Array directory listing the projects you built and future roadmap
  const projects: Project[] = [
    {
      id: 'student-record-system',
      name: 'Student Record Microservices System',
      icon: 'fa-solid fa-graduation-cap',
      tech: ['Java 25', 'Spring Boot 4', 'Microservices', 'Docker Compose', 'Angular', 'PostgreSQL', 'API Gateway'],
      description: 'A full-stack distributed microservice architecture for managing student records, course enrollments, and grades across isolated service containers.',
      github: 'https://github.com/Sarahh09015',
      demo: 'https://github.com/Sarahh09015',
      details: 'Built with Java Spring Boot microservices (student-service, enrollment-service, grade-service) orchestrated with Docker Compose and Nginx API Gateway, communicating with PostgreSQL databases and an Angular dashboard.'
    },
    {
      id: 'retro-os-portfolio',
      name: 'WinMac OS 1.0 Retro Portfolio',
      icon: 'fa-solid fa-desktop',
      tech: ['React 18', 'TypeScript', 'Vite', 'Vanilla CSS', 'HTML5'],
      description: 'A premium, single-page scrollable developer portfolio styled after vintage Macintosh and Windows 1.0 desktop interfaces, featuring interactive retro games, calculators, and animation themes.',
      github: 'https://github.com/Sarahh09015/Sarahh09015.github.io',
      demo: 'https://github.com/Sarahh09015/Sarahh09015.github.io',
      details: 'Built with React and structured CSS variables. Features complex CSS keyframe animations (autumn falling leaves, spring petals), state-driven custom calculators, and CPU-opponent Tic-Tac-Toe.'
    },
    {
      id: 'future-projects',
      name: 'Future Projects Directory',
      icon: 'fa-solid fa-folder-open',
      tech: ['Spring Security', 'JWT Auth', 'GitHub Actions', 'Terraform (IaC)', 'Docker Registry'],
      description: 'Upcoming architecture blueprints and infrastructure deployments scheduled for integration into the enterprise system ecosystem.',
      details: 'Contains high-priority security gateway architectures and automated continuous integration pipelines.',
      isFuture: true,
      futureProjectsList: [
        {
          title: 'JWT Auth & Security Gateway',
          badge: '🌟 Essential (Enterprise Security & Token Management)',
          tech: ['Spring Security 6', 'JWT Tokens', 'OAuth2', 'Redis Token Store', 'Spring Cloud Gateway'],
          description: 'An enterprise-grade stateless authentication microservice and security gateway that handles OAuth2 user login, JWT token issuance, Role-Based Access Control (RBAC), and token blacklisting.',
          details: 'Implements Spring Security filter chains with stateless JWT authorization headers. Employs Redis for real-time token revoking, rate limiting per IP on the API gateway, and BCrypt password hashing.'
        },
        {
          title: 'Automated CI/CD Infrastructure Pipeline',
          badge: '🔄 Infrastructure (Automated Deployment & IaC Provisioning)',
          tech: ['GitHub Actions', 'Terraform (IaC)', 'Docker Registry', 'Kubernetes (k8s)', 'AWS Cloud'],
          description: 'An automated continuous integration and continuous deployment (CI/CD) pipeline built with GitHub Actions and Terraform to provision infrastructure as code and deploy containerized microservices automatically.',
          details: 'Configures GitHub Actions workflows to run automated unit/integration tests, build multi-stage Docker container images, push to container registries, and apply Terraform IaC scripts for cloud resource provisioning.'
        }
      ]
    }
  ];

  // Set the default selected project ID as state
  const [selectedId, setSelectedId] = useState<string>('student-record-system');
  
  // Resolve the full project object by looking up selectedId in our array
  const selectedProject = projects.find(p => p.id === selectedId) || projects[0];

  return (
    <div className="projects-view-container" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      
      {/* 2-Column Sidebar Layout */}
      <div className="projects-sidebar-layout" style={{ display: 'grid', gridTemplateColumns: 'minmax(200px, 1fr) 2fr', gap: '20px', minHeight: '340px' }}>
        
        {/* Left Column: Explorer Directory tree listing */}
        <div className="project-list bevel-inset" style={{ padding: '8px', background: 'var(--window-bg)', display: 'flex', flexDirection: 'column', gap: '6px', overflowY: 'auto' }}>
          <div style={{ padding: '4px 6px', fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Directories
          </div>
          
          {projects.map((project) => {
            const isSelected = project.id === selectedId;
            return (
              <button
                key={project.id}
                onClick={() => setSelectedId(project.id)}
                className={`project-list-item bevel-button ${isSelected ? 'selected' : ''}`}
                style={{ 
                  width: '100%', 
                  textAlign: 'left', 
                  justifyContent: 'flex-start',
                  padding: '8px 12px',
                  background: isSelected ? 'var(--accent-color)' : 'var(--window-frame)',
                  color: isSelected ? 'var(--text-white)' : 'var(--text-main)',
                  boxShadow: isSelected ? '0 0 0' : '2px 2px 0 var(--border-color)',
                  transform: isSelected ? 'translate(2px, 2px)' : 'none'
                }}
              >
                <i className={project.icon} style={{ marginRight: '8px' }}></i>
                <span style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>{project.name}</span>
              </button>
            );
          })}
        </div>

        {/* Right Column: File Details preview panel */}
        <div className="project-details-panel bevel-outset" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '14px', background: 'var(--window-frame)' }}>
          
          <div className="project-details-header" style={{ borderBottom: '2px solid var(--border-color)', paddingBottom: '10px' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', margin: '0' }}>
              {selectedProject.name}
            </h3>
            
            {/* Tech tag bubble row */}
            <div className="project-tech-tags" style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
              {selectedProject.tech.map(t => (
                <span key={t} className="tag" style={{ background: 'var(--window-bg)', fontSize: '0.7rem', fontWeight: '700', padding: '2px 8px', border: '1px solid var(--border-color)', borderRadius: '4px' }}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Standard Project View */}
          {!selectedProject.isFuture && (
            <>
              {selectedProject.image && (
                <div className="project-image-preview bevel-inset" style={{ height: '180px', padding: '2px', background: '#000', overflow: 'hidden', borderRadius: '6px' }}>
                  <img src={selectedProject.image} alt={selectedProject.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              )}

              <div className="project-description" style={{ fontSize: '0.85rem', lineHeight: '1.6', flexGrow: 1 }}>
                <p style={{ fontWeight: 'bold', marginBottom: '8px' }}>Description:</p>
                <p style={{ marginBottom: '12px' }}>{selectedProject.description}</p>
                <p style={{ fontWeight: 'bold', marginBottom: '4px' }}>Implementation Details:</p>
                <p>{selectedProject.details}</p>
              </div>

              {selectedProject.github && (
                <div className="project-actions" style={{ display: 'flex', gap: '12px', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
                  <a 
                    href={selectedProject.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="bevel-button"
                  >
                    <i className="fa-brands fa-github" style={{ marginRight: '6px' }}></i> Source Code
                  </a>
                </div>
              )}
            </>
          )}

          {/* Future Projects Directory View */}
          {selectedProject.isFuture && (
            <div className="future-projects-container" style={{ display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto', maxHeight: '420px', paddingRight: '4px' }}>
              <p style={{ fontSize: '0.85rem', lineHeight: '1.5', fontStyle: 'italic', color: 'var(--text-muted)' }}>
                {selectedProject.description}
              </p>

              {selectedProject.futureProjectsList?.map((fp, idx) => (
                <div key={idx} className="future-card bevel-inset" style={{ padding: '14px', background: 'var(--window-bg)', borderRadius: '6px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
                    <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', color: 'var(--accent-color)', margin: 0 }}>
                      {fp.title}
                    </h4>
                    <span style={{ fontSize: '0.7rem', fontWeight: 'bold', background: 'var(--scroll-track)', padding: '2px 8px', border: '1px solid var(--border-color)', borderRadius: '4px' }}>
                      {fp.badge}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                    {fp.tech.map(t => (
                      <span key={t} style={{ fontSize: '0.65rem', fontWeight: 'bold', background: 'var(--window-frame)', padding: '2px 6px', border: '1px solid var(--border-color)', borderRadius: '4px' }}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <div style={{ fontSize: '0.8rem', lineHeight: '1.5' }}>
                    <p style={{ fontWeight: 'bold', marginBottom: '4px' }}>Description:</p>
                    <p style={{ marginBottom: '8px' }}>{fp.description}</p>
                    <p style={{ fontWeight: 'bold', marginBottom: '4px' }}>Implementation Details:</p>
                    <p>{fp.details}</p>
                  </div>

                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};