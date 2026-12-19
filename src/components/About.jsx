import React from 'react';
import Self from '../assets/Self.png';

function About() {
  return (
    <div className="container content-panel panel-detail panel-about">
      <div className="section-header about-section-title">
        <h2>About</h2>
        <p>CSE Student | Python, Data &amp; AI Application Development | MERN Stack</p>
      </div>
      <section className="about-panel">
        <div className="about-main-card">
          <div className="about-visual-card">
            <div className="about-portrait">
              <img
                className="about-photo"
                src={Self}
                alt="Aaryesh Namdeo"
                onError={(event) => {
                  event.currentTarget.style.display = 'none';
                  const fallback = event.currentTarget.parentElement?.querySelector('.about-photo-fallback');
                  if (fallback) fallback.style.display = 'grid';
                }}
              />
              <div className="about-photo-fallback">
                <div className="about-photo-monogram">AN</div>
                <div className="about-photo-note">Drop your photograph in <span>public/about-photo.jpg</span> or <span>uploads/about-photo.jpg</span></div>
              </div>
            </div>
          </div>

          <article className="about-copy-card">
            <h3>CSE Student | Python, Data &amp; AI Application Development | MERN Stack</h3>
            <p className="about-intro">
              I am a fourth-year Computer Science Engineering student at Shri Vaishnav Vidyapeeth Vishwavidyalaya (SVVV), Indore, with hands-on experience shipping a deployed, production-grade platform end-to-end. I enjoy owning a feature from database schema to UI and solving real-world problems through technology.
            </p>

            <p className="about-body">
              I have a strong working command of Python for data manipulation (Pandas, NumPy) and SQL, alongside full-stack development with the MERN stack. I am actively learning Machine Learning, LLMs, prompt engineering and RAG, and I applied this foundation in my Heart Screening Aid project, a risk-screening web app built with Scikit-learn, FastAPI and React.
            </p>

            <p className="about-body">
              I am passionate about continuous learning, problem solving, and building impactful digital experiences. My goal is to grow as an applied AI and software engineer, strengthen my engineering fundamentals, and contribute to real-world, data-driven solutions while collaborating with talented teams.
            </p>
          </article>
        </div>

        <div className="about-details-card">
          <div className="about-fact-grid">
            <div className="fact-row"><strong>Birthday:</strong> 06 February 2004</div>
            <div className="fact-row"><strong>Age:</strong> 22</div>
            <div className="fact-row"><strong>Phone:</strong> +91 7248979986</div>
            <div className="fact-row"><strong>City:</strong> Indore, Madhya Pradesh, India</div>
            <div className="fact-row"><strong>Degree:</strong> B.Tech (Computer Science Engineering)</div>
            <div className="fact-row"><strong>Availability:</strong> Open to Internships, Graduate Roles &amp; Collaborations</div>
            <div className="fact-row"><strong>Email:</strong> <a href="mailto:aaryesh364@gmail.com">aaryesh364@gmail.com</a></div>
          </div>

          <div className="about-interests">
            <div className="interests-title">Key Interests</div>
            <ul>
              <li>Applied AI &amp; Machine Learning</li>
              <li>LLMs, RAG &amp; Agentic AI</li>
              <li>MERN Stack Development</li>
              <li>Data Structures &amp; Algorithms</li>
              <li>Cloud Computing</li>
              <li>Problem Solving</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;