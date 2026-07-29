import React from 'react';
import profileUrl from '../../assets/profile.jpg';

export const AboutView: React.FC = () => {
  return (
    <div className="about-view-layout" style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
      
      {/* Left Column: Larger Profile Photo window card */}
      <div className="editor-window bevel-outset profile-window-card">
        <div className="editor-header">
          <span className="editor-title">profile.jpg</span>
        </div>
        <div className="editor-body bevel-inset profile-image-frame">
          <img src={profileUrl} alt="Sarah Hipolito" />
        </div>
      </div>

      {/* Right Column: Bio description text and statistics grid */}
      <div className="about-content-right" style={{ flex: '1', minWidth: '280px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="about-title-block">
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', color: 'var(--text-main)', margin: '0' }}>DevPortfolio v2.0</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 'bold', margin: '4px 0 0 0' }}>
            System OS Architecture: React / TypeScript
          </p>
        </div>

        <div className="about-text" style={{ fontSize: '0.9rem', lineHeight: '1.6', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <p>
            Computer Science graduate actively transitioning into backend, 
            with a focus on containerized microservices and API security.
          </p>
          <p>
                Backend & Security: Designing structured REST controllers and implementing JWT filters.
                DevOps & Containers: Configuring multi-service orchestrations using Docker Compose and Nginx.
            </p>
            <p>
                My Approach: Building clean, scalable foundations and viewing every debug session as an opportunity to grow.
          </p>
        </div>

        {/* 4-Card Statistics Grid */}
        <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '12px', marginTop: '8px' }}>
          <div className="stat-card bevel-outset" style={{ padding: '12px', textAlign: 'center', background: 'var(--scroll-track)' }}>
            <div className="stat-value" style={{ fontSize: '1.6rem', fontWeight: 'bold', color: 'var(--accent-color)', fontFamily: 'var(--font-heading)' }}>3+</div>
            <div className="stat-desc" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: '4px' }}>Core Languages</div>
          </div>
          
          <div className="stat-card bevel-outset" style={{ padding: '12px', textAlign: 'center', background: 'var(--scroll-track)' }}>
            <div className="stat-value" style={{ fontSize: '1.6rem', fontWeight: 'bold', color: 'var(--accent-color)', fontFamily: 'var(--font-heading)' }}>10+</div>
            <div className="stat-desc" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: '4px' }}>Projects Built</div>
          </div>
          
          <div className="stat-card bevel-outset" style={{ padding: '12px', textAlign: 'center', background: 'var(--scroll-track)' }}>
            <div className="stat-value" style={{ fontSize: '1.6rem', fontWeight: 'bold', color: 'var(--accent-color)', fontFamily: 'var(--font-heading)' }}>3.4.x</div>
            <div className="stat-desc" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: '4px' }}>Spring Boot v.</div>
          </div>
          
          <div className="stat-card bevel-outset" style={{ padding: '12px', textAlign: 'center', background: 'var(--scroll-track)' }}>
            <div className="stat-value" style={{ fontSize: '1.6rem', fontWeight: 'bold', color: 'var(--accent-color)', fontFamily: 'var(--font-heading)' }}>100%</div>
            <div className="stat-desc" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: '4px' }}>Aesthetic Focus</div>
          </div>
        </div>
      </div>

    </div>
  );
};