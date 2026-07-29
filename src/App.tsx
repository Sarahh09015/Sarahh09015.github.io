import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { AboutView } from './components/content/AboutView';
import { SkillsView } from './components/content/SkillsView';
import { ProjectsView } from './components/content/ProjectsView';
import { ContactView } from './components/content/ContactView';
import { Calculator } from './components/content/Calculator';
import { TicTacToe } from './components/content/TicTacToe';

// Import local image assets
import pixelLightArtUrl from './assets/pixel_light_art.jpg';
import coffeeMugUrl from './assets/pixel_coffee_mug.jpg';

export default function App() {
  // BOOT CONFIG: We set the default theme to 'light' instead of 'dark'
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Synchronizes the React theme state with the document's body class list
  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('theme-dark');
    } else {
      document.body.classList.remove('theme-dark');
    }
  }, [theme]);

  const handleThemeToggle = () => {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  };

  // Generate standard 15-element arrays to map particle animation rows
  const leafCount = Array.from({ length: 15 });
  const petalCount = Array.from({ length: 15 });

  return (
    // LAYOUT UPDATE: Removed the 'paddingTop: 80px' to push the hero section back up
    <div className="app-viewport" style={{ position: 'relative', width: '100%' }}>
      
      {/* 🍂 Falling autumn leaves particle overlay for Dark Mode */}
      <div className="leaves-container">
        {leafCount.map((_, i) => {
          const delay = `${Math.random() * 8}s`;
          const left = `${Math.random() * 100}vw`;
          const size = `${Math.random() * 8 + 12}px`;
          return <div key={i} className="leaf" style={{ left, animationDelay: delay, width: size, height: size }} />;
        })}
      </div>

      {/* 🌸 Falling pink petals particle overlay for Light Mode */}
      <div className="petals-container">
        {petalCount.map((_, i) => {
          const delay = `${Math.random() * 10}s`;
          const left = `${Math.random() * 100}vw`;
          const size = `${Math.random() * 6 + 10}px`;
          return <div key={i} className="petal" style={{ left, animationDelay: delay, width: size, height: size }} />;
        })}
      </div>

      {/* Navigation Header */}
      <Navbar theme={theme} onThemeToggle={handleThemeToggle} />

      {/* Page Content Layout */}
      <main style={{ maxWidth: '960px', margin: '0 auto', padding: '0 20px', display: 'flex', flexDirection: 'column', gap: '50px', zIndex: 1, position: 'relative' }}>
        
        {/* ==========================================================
            SECTION 1: HERO (WELCOME HEADER)
            ========================================================== */}
<section id="hero" style={{ display: 'flex', flexDirection: 'row', gap: '30px', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', padding: '20px 0' }}>          
          {/* Welcome Text block */}
          <div className="hero-text-block" style={{ flex: '1', minWidth: '280px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--accent-color)', fontFamily: 'var(--font-code)' }}>
              SYSTEM BOOT: COMPLETED
            </span>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '3rem', fontWeight: '800', margin: '8px 0 16px 0', lineHeight: '1.1' }}>
              Hi, I'm <span style={{ color: 'var(--accent-color)' }}>Sarah</span>
            </h1>
            <p style={{ fontSize: '1.05rem', lineHeight: '1.6', marginBottom: '24px', maxWidth: '480px' }}>
              Welcome to my space. I construct secure backend architectures, database schemas, and microservice frameworks.
            </p>
            <div style={{ display: 'flex', gap: '14px' }}>
              <a href="#projects" className="bevel-button" style={{ background: 'var(--accent-color)', color: 'var(--text-white)' }}>
                View Projects
              </a>
              <a href="#contact" className="bevel-button">
                Get In Touch
              </a>
            </div>
          </div>

          {/* Theme-switching Graphic Card */}
          <div className="hero-visual">
            {theme === 'dark' ? (
              /* Dark Mode Cozy Coffee Mug */
              <div className="editor-window bevel-outset" style={{ width: '400px', minWidth: '400px' }}>
                <div className="editor-header">
                  <span className="editor-title">mug.exe</span>
                </div>
                <div className="editor-body bevel-inset" style={{ padding: '2px', background: '#000', height: '280px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <img 
                    src={coffeeMugUrl} 
                    alt="Pixel Cozy Coffee Mug" 
                    style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block', imageRendering: 'pixelated' }} 
                  />
                </div>
              </div>
            ) : (
              /* Light Mode Art Girl */
              <div className="editor-window bevel-outset" style={{ width: '400px', minWidth: '400px' }}>
                <div className="editor-header">
                  <div className="window-dot red"></div>
                  <div className="window-dot yellow"></div>
                  <div className="window-dot green"></div>
                  <span className="editor-title">art.jpg</span>
                </div>
                <div className="editor-body bevel-inset" style={{ padding: '2px', background: '#000', height: '280px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <img 
                    src={pixelLightArtUrl} 
                    alt="Girl at computer illustration" 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', imageRendering: 'pixelated' }} 
                  />
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ==========================================================
            SECTION 2: ABOUT ME
            ========================================================== */}
        <section id="about" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 className="section-title">About Me</h2>
          <div className="bevel-outset" style={{ padding: '20px' }}>
            <AboutView />
          </div>
        </section>

        {/* ==========================================================
            SECTION 3: TECHNICAL SKILLS
            ========================================================== */}
        <section id="skills" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 className="section-title">Technical System</h2>
          <div className="editor-window bevel-outset">
            <div className="editor-header">
              <span className="editor-title">system_diagnostics.dll</span>
            </div>
            <div className="editor-body" style={{ padding: '20px' }}>
              <SkillsView />
            </div>
          </div>
        </section>

        {/* ==========================================================
            SECTION 4: FEATURED PROJECTS
            ========================================================== */}
        <section id="projects" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 className="section-title">Featured Projects</h2>
          <ProjectsView />
        </section>

        {/* ==========================================================
            SECTION 5: ACCORDION UTILITIES (GAMES & CALC)
            ========================================================== */}
        <section id="accessories" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 className="section-title">Accessories & Utilities</h2>
          <div className="accessories-layout" style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
            
            {/* Calculator Card */}
            <div className="editor-window bevel-outset" style={{ width: '280px' }}>
              <div className="editor-header">
                <span className="editor-title">calc.exe</span>
              </div>
              <div className="editor-body" style={{ padding: '16px', background: 'var(--window-bg)' }}>
                <Calculator />
              </div>
            </div>

            {/* TicTacToe Card */}
            <div className="editor-window bevel-outset" style={{ width: '280px' }}>
              <div className="editor-header">
                <span className="editor-title">tictactoe.exe</span>
              </div>
              <div className="editor-body" style={{ padding: '16px', background: 'var(--window-bg)' }}>
                <TicTacToe />
              </div>
            </div>

          </div>
        </section>

        {/* ==========================================================
            SECTION 6: SETUP WIZARD (CONTACT)
            ========================================================== */}
      <section id="contact" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h2 className="section-title">Message Wizard</h2>
        <div className="editor-window bevel-outset" style={{ maxWidth: '500px', margin: '0 auto', width: '100%' }}>
          <div className="editor-header">
            <span className="editor-title">message_wizard.exe</span>
          </div>
          <div className="editor-body" style={{ padding: '20px', background: 'var(--window-bg)' }}>
            <ContactView />
          </div>
        </div>
      </section>

      </main>

      {/* Footer System copyright with a solid outline indicator line */}
      <footer style={{ 
        marginTop: '70px', 
        padding: '24px 0', 
        textAlign: 'center', 
        fontSize: '0.8rem', 
        color: 'var(--text-muted)', 
        fontFamily: 'var(--font-code)', 
        borderTop: '2px solid var(--border-color)', /* Retro divider line! */
        zIndex: 1, 
        position: 'relative' 
      }}>
        <p>© {new Date().getFullYear()} Sarah Hipolito. All Rights Reserved.</p>
        <p style={{ marginTop: '4px' }}>System Version: OS v1.2.0-Production</p>
      </footer>

    </div>
  );
}