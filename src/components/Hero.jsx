import React, { useState, useEffect, useRef } from 'react';
import portfolioImage from '../assets/avtar.png';

function Hero({ openSection }) {
  const roles = [
    'Python · Data & AI Developer',
    'Engineering Student · AI Builder',
    'MERN · Python · ML · RAG',
    'Building real-world systems',
  ];

  const [displayText, setDisplayText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const current = roles[roleIndex % roles.length];

    if (!isDeleting) {
      if (displayText.length < current.length) {
        timeoutRef.current = setTimeout(() => {
          setDisplayText(current.slice(0, displayText.length + 1));
        }, 90);
      } else {
        // Pause at end before deleting
        timeoutRef.current = setTimeout(() => setIsDeleting(true), 1200);
      }
    } else {
      if (displayText.length > 0) {
        timeoutRef.current = setTimeout(() => {
          setDisplayText(current.slice(0, displayText.length - 1));
        }, 40);
      } else {
        setIsDeleting(false);
        setRoleIndex((i) => i + 1);
      }
    }

    return () => clearTimeout(timeoutRef.current);
  }, [displayText, isDeleting, roleIndex]);
  return (
    <div className="container hero-grid content-panel panel-home">
      <div className="hero-copy">
        <div className="hero-badge" aria-label="Open to Internships, Graduate Roles & Collaborations">
          <span className="hero-badge-icon" aria-hidden="true">🌸</span>
          <span>Open to Internships &amp; Graduate Roles</span>
        </div>
        <h1 className="hero-title">
          <span className="hero-intro">Hi, I'm</span>
          <span className="hero-name">Aaryesh Namdeo</span>
        </h1>
        <div className="hero-subtitle" aria-live="polite">
          <span>{displayText}</span>
          <span className="typing-caret" aria-hidden="true" />
        </div>
        <p className="hero-desc">I’m a fourth-year Computer Science Engineering student who builds and ships full-stack and AI-powered applications, from database schema to UI. I work with Python, SQL and the MERN stack, and I’m actively exploring Machine Learning, LLMs and RAG to build practical, data-driven solutions.</p>
        <div className="cta-row">
          <button className="btn" type="button" onClick={() => openSection('projects')}>
            View Projects
          </button>
          <button className="btn secondary" type="button" onClick={() => openSection('contact')}>
            Get In Touch
          </button>
        </div>
        {/* Stats cards removed as requested */}
      </div>

      <div className="portrait-panel portrait-panel-image">
        <div className="portrait-frame portrait-frame-image">
          <img className="portrait-image" src={portfolioImage} alt="Aaryesh Namdeo" />
        </div>
        {/* portrait meta removed per request */}
      </div>
    </div>
  );
}

export default Hero;