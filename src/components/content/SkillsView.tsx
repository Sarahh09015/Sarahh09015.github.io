import React from 'react';

// Data shape for individual technology skills with vector icons
interface SkillItem {
  name: string;
  iconClass: string;
}

interface SkillCategory {
  title: string;
  skills: SkillItem[];
}

export const SkillsView: React.FC = () => {
  // Your organized technical stack categorized into 5 groups
  const categories: SkillCategory[] = [
    {
      title: 'Backend & Architecture',
      skills: [
        { name: 'Java 25', iconClass: 'devicon-java-plain colored' },
        { name: 'Spring Boot 4', iconClass: 'devicon-spring-original colored' },
        { name: 'Spring Security', iconClass: 'devicon-spring-original colored' },
        { name: 'Python', iconClass: 'devicon-python-plain colored' },
        { name: 'Django', iconClass: 'devicon-django-plain colored' },
        { name: 'REST APIs', iconClass: 'fa-solid fa-network-wired' },
        { name: 'Microservices', iconClass: 'fa-solid fa-cubes' },
      ],
    },
    {
      title: 'DevOps & Containers',
      skills: [
        { name: 'Docker', iconClass: 'devicon-docker-plain colored' },
        { name: 'Docker Compose', iconClass: 'devicon-docker-plain colored' },
        { name: 'Nginx (API Gateway)', iconClass: 'devicon-nginx-original colored' },
        { name: 'Maven', iconClass: 'devicon-maven-plain colored' },
      ],
    },
    {
      title: 'Frontend',
      skills: [
        { name: 'Angular', iconClass: 'devicon-angularjs-plain colored' },
        { name: 'TypeScript', iconClass: 'devicon-typescript-plain colored' },
        { name: 'HTML5', iconClass: 'devicon-html5-plain colored' },
        { name: 'CSS3', iconClass: 'devicon-css3-plain colored' },
      ],
    },
    {
      title: 'Databases',
      skills: [
        { name: 'PostgreSQL', iconClass: 'devicon-postgresql-plain colored' },
        { name: 'MySQL', iconClass: 'devicon-mysql-plain colored' },
        { name: 'SQL', iconClass: 'fa-solid fa-database' },
      ],
    },
    {
      title: 'Tools',
      skills: [
        { name: 'Git', iconClass: 'devicon-git-plain colored' },
        { name: 'VS Code', iconClass: 'devicon-vscode-plain colored' },
        { name: 'IntelliJ IDEA', iconClass: 'devicon-intellij-plain colored' },
        { name: 'Google Colab', iconClass: 'devicon-python-plain colored' },
      ],
    },
  ];

  return (
    <div className="skills-view" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {categories.map((cat) => (
        <div key={cat.title} className="skill-category-block">
          
          {/* Category Header */}
          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1rem',
              fontWeight: '800',
              borderBottom: '2px solid var(--border-color)',
              paddingBottom: '6px',
              marginBottom: '14px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
            }}
          >
            {cat.title}
          </h3>

          {/* Grid layout of technology badges */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
              gap: '12px',
            }}
          >
            {cat.skills.map((skill) => (
              <div
                key={skill.name}
                className="skill-badge-card bevel-outset"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 14px',
                  borderRadius: '6px',
                  background: 'var(--window-bg)',
                  fontSize: '0.85rem',
                  fontWeight: '700',
                }}
              >
                {/* Official Brand Vector Logo */}
                <i className={skill.iconClass} style={{ fontSize: '1.4rem', minWidth: '24px', textAlign: 'center' }}></i>
                <span>{skill.name}</span>
              </div>
            ))}
          </div>

        </div>
      ))}
    </div>
  );
};