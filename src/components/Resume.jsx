import React from 'react';
import '../styles/Resume.css';
import resumePdf from '../assets/Aaryesh_Namdeo_Resume.pdf';

function Resume() {
  return (
    <div className="container content-panel panel-detail panel-resume">
      <div className="section-header section-header-compact resume-section-title">
        <div className="eyebrow">Resume</div>
        <h2>Education, projects, skills, and certifications.</h2>
        <p>B.Tech Computer Science · Python · Data &amp; AI · MERN Stack</p>
      </div>

      <div className="resume-container">

        {/* ── SUMMARY ── */}
        <div className="resume-summary">
          <div className="resume-summary-avatar">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" /></svg>
          </div>
          <div className="resume-summary-body">
            <h3>Aaryesh Namdeo</h3>
            <span className="resume-summary-role">
              Computer Science & Engineering Student · Python, Data & AI Application Development · MERN Stack
            </span>
            <p>
              Computer Science student with hands-on experience shipping a deployed, production-grade
              platform (VaultNotes) end-to-end, a strong working command of Python for data manipulation
              (Pandas, NumPy) and SQL, and a strong interest in applied AI, actively learning Machine
              Learning, LLMs, prompt engineering and RAG. Comfortable owning a feature from database
              schema to UI. Seeking the Applied AI Engineer Graduate Program to apply this foundation to
              real-world, data-driven AI solutions.
            </p>
            <div className="resume-summary-meta">
              <div className="resume-meta-item">
                <svg viewBox="0 0 24 24"><path d="M12 21s6-5.2 6-11a6 6 0 0 0-12 0c0 5.8 6 11 6 11Z" /><circle cx="12" cy="10" r="2" /></svg>
                <span>Indore, Madhya Pradesh</span>
              </div>
              <div className="resume-meta-item">
                <svg viewBox="0 0 24 24"><path d="M4 6h16v12H4z" /><path d="m4 7 8 6 8-6" /></svg>
                <span>aaryesh364@gmail.com</span>
              </div>
              <div className="resume-meta-item">
                <svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.09 4.18 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.72c.12.8.29 1.56.5 2.31a2 2 0 0 1-.45 1.94L8.9 9.9a16 16 0 0 0 6 6l1.92-1.92a2 2 0 0 1 1.94-.45c.75.21 1.51.38 2.31.5A2 2 0 0 1 22 16.92z" /></svg>
                <span>+91 72489 79986</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── TWO COLUMNS: Education + Projects ── */}
        <div className="resume-grid">

          {/* EDUCATION */}
          <div>
            <h3 className="resume-col-title">Education</h3>
            <div className="resume-timeline">

              <div className="tl-item">
                <div className="tl-card">
                  <div className="tl-badge">
                    <svg viewBox="0 0 24 24"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>
                    2022 — 2027 (Expected)
                  </div>
                  <h4>B.Tech — Computer Science & Engineering</h4>
                  <span className="tl-institution">
                    Shri Vaishnav Vidyapeeth Vishwavidyalaya, Indore
                  </span>
                  <p>
                    4th Year · CGPA: 7.6 / 10.0<br />
                    Focused on Python, applied AI and machine learning, full-stack development, data structures &
                    algorithms, DBMS, operating systems, and computer networks.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* PROJECTS */}
          <div>
            <h3 className="resume-col-title">Projects</h3>
            <div className="resume-timeline">

              <div className="tl-item">
                <div className="tl-card">
                  <div className="tl-badge">
                    <svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
                    React · Vite · Supabase · Zustand · Tailwind CSS · Framer Motion
                  </div>
                  <h4>VaultNotes — Full-Stack Realtime Collaboration Platform</h4>
                  <span className="tl-institution">vaultnotes-seven.vercel.app</span>
                  <ul>
                    <li>Architected and deployed a live realtime platform with encrypted public/private Vaults, live chat and social feeds, running in production.</li>
                    <li>Stabilized realtime sync by cutting redundant API calls; added role-based access, optimistic UI and a TipTap rich-text editor.</li>
                  </ul>
                </div>
              </div>

              <div className="tl-item">
                <div className="tl-card">
                  <div className="tl-badge">
                    <svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
                    JavaScript · Chrome Extension APIs · DOM
                  </div>
                  <h4>FocusForge — Productivity Chrome Extension</h4>
                  <span className="tl-institution">github.com/iamaaryesh-n/focusforge</span>
                  <ul>
                    <li>Filters distracting YouTube content based on user-defined focus intent in real time.</li>
                    <li>Optimized detection across videos, playlists, and Shorts using efficient DOM monitoring and lightweight filtering logic.</li>
                  </ul>
                </div>
              </div>

              <div className="tl-item">
                <div className="tl-card">
                  <div className="tl-badge">
                    <svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
                    Python · Flask · SQLite · pdfplumber
                  </div>
                  <h4>Smart Campus Timetable Management System</h4>
                  <span className="tl-institution">github.com/iamaaryesh-n/SmartCampus</span>
                  <ul>
                    <li>Converted unstructured PDF timetables into structured database records using regex-based parsing.</li>
                    <li>Built REST APIs with Flask and SQLite, paired with a responsive frontend.</li>
                  </ul>
                </div>
              </div>


              <div className="tl-item">
                <div className="tl-card">
                  <div className="tl-badge">
                    <svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
                    Python · Scikit-learn · FastAPI · React · PostgreSQL · Docker
                  </div>
                  <h4>Heart Screening Aid — Heart Disease Risk Screening Web App</h4>
                  <span className="tl-institution">heart-risk-system.vercel.app · github.com/iamaaryesh-n/heart-risk-system</span>
                  <ul>
                    <li>Built and deployed a screening prototype estimating coronary artery disease likelihood with logistic regression (held-out ROC AUC 0.83–0.87 on UCI data).</li>
                    <li>Developed role-based access, account lockout, PDF lab-report value extraction and patient risk trend charts.</li>
                    <li>Containerized with Docker and set up GitHub Actions to run 71 automated backend tests on every push.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── TECHNICAL SKILLS ── */}
        <div className="resume-skills">
          <h3 className="resume-col-title">Technical Skills</h3>
          <div className="skills-grid">

            <div className="skill-card">
              <h4>Languages</h4>
              <div className="skill-tags">
                {['Python', 'C++', 'SQL', 'JavaScript'].map(t => (
                  <span key={t} className="skill-tag">{t}</span>
                ))}
              </div>
            </div>

            <div className="skill-card">
              <h4>AI / ML</h4>
              <div className="skill-tags">
                {['TensorFlow', 'Scikit-learn', 'OpenCV', 'Grad-CAM', 'NLP'].map(t => (
                  <span key={t} className="skill-tag">{t}</span>
                ))}
              </div>
            </div>

            <div className="skill-card">
              <h4>LLMs & Agentic AI</h4>
              <div className="skill-tags">
                {['LLMs', 'LangChain', 'LangGraph', 'Agentic AI', 'Prompt Engineering', 'RAG'].map(t => (
                  <span key={t} className="skill-tag">{t}</span>
                ))}
              </div>
            </div>

            <div className="skill-card">
              <h4>Cloud & Tools</h4>
              <div className="skill-tags">
                {['Azure AI Services', 'AWS', 'Docker', 'FastAPI', 'Flask', 'Git', 'GitHub', 'REST APIs'].map(t => (
                  <span key={t} className="skill-tag">{t}</span>
                ))}
              </div>
            </div>

            <div className="skill-card">
              <h4>Core CS</h4>
              <div className="skill-tags">
                {['DSA', 'OOP', 'Operating Systems', 'DBMS', 'Computer Networks'].map(t => (
                  <span key={t} className="skill-tag">{t}</span>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* ── CERTIFICATIONS ── */}
        <div className="resume-certs">
          <h3 className="resume-col-title">Certifications</h3>
          <div className="cert-list">
            {[
              { name: 'SQL — Basic',        issuer: 'HackerRank · Verified' },
              { name: 'SQL — Intermediate', issuer: 'HackerRank · Verified' },
              { name: 'SQL — Advanced',     issuer: 'HackerRank · Verified' },
            ].map(cert => (
              <div className="cert-item" key={cert.name}>
                <div className="cert-icon">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="8" r="6" />
                    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                  </svg>
                </div>
                <div>
                  <div className="cert-name">{cert.name}</div>
                  <div className="cert-issuer">{cert.issuer}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── DOWNLOAD ── */}
        <div className="resume-download-wrap">
          <a
            className="resume-download-btn"
            href={resumePdf}
            download="Aaryesh_Namdeo_Resume.pdf"
          >
            <svg viewBox="0 0 24 24">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            Download Full Resume
          </a>
        </div>

      </div>
    </div>
  );
}

export default Resume;