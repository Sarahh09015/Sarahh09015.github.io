import React from 'react';
import profileUrl from '../assets/profile.jpg';

interface NavbarProps {
  theme: 'light' | 'dark';
  onThemeToggle: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, onThemeToggle }) => {
  return (
    <header className="navbar-container">
      
      {/* 1. LEFT COLUMN: Avatar photo & Brand title */}
      <div className="navbar-brand">
        <img src={profileUrl} alt="Sarah Avatar" className="navbar-avatar" />
        <span>Sarah's Portfolio</span>
      </div>

      {/* 2. MIDDLE COLUMN: Center-aligned navigation links & GitHub logo */}
      <nav className="navbar-links">
        <a href="#about" className="navbar-link">About</a>
        <a href="#skills" className="navbar-link">Skills</a>
        <a href="#projects" className="navbar-link">Projects</a>
        <a href="#accessories" className="navbar-link">Utilities</a>
        <a href="#contact" className="navbar-link">Contact</a>
        
        {/* GitHub link directly inside the center navigation */}
        <a 
          href="https://github.com/Sarahh09015" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="navbar-link"
          title="GitHub Portfolio"
          aria-label="GitHub Portfolio"
          style={{ display: 'inline-flex', alignItems: 'center' }}
        >
          <i className="fa-brands fa-github" style={{ fontSize: '1.2rem' }}></i>
        </a>
      </nav>

      {/* 3. RIGHT COLUMN: Right-aligned sliding switch */}
      <div className="theme-switch-wrapper">
        <span>Mode</span>
        <label className="theme-switch">
          <input
            type="checkbox"
            checked={theme === 'dark'}
            onChange={onThemeToggle}
            aria-label="Toggle dark mode"
          />
          <span className="slider">
            <span className="slider-icons">
              <i className="fa-regular fa-sun" style={{ color: '#E5A93C' }}></i>
              <i className="fa-regular fa-moon" style={{ color: '#C8A9F2' }}></i>
            </span>
          </span>
        </label>
      </div>

    </header>
  );
};