import { useState } from 'react'
import './App.css'

const currentYear = new Date().getFullYear()

const skills = [
  'GenAI / LLM',
  'Azure AI Search',
  'RAG',
  'Document Intelligence',
  'BPM',
  'Azure AKS',
  'Azure Functions',
  'Python',
  'SQL',
  'ETL',
  'Snowflake',
  'Azure Synapse',
  'Power BI',
  'Tableau',
  'Great Expectations',
  'DBT-style modeling',
  'Agile',
  'Jira',
  'GitHub',
]

const experience = [
  {
    company: 'State of Virginia',
    meta: 'Full-time · Jul 2024 – Present · Remote',
    summary:
      'Intelligent automation and AI delivery across cloud-native and enterprise BPM environments.',
    bullets: [
      'Integrated GenAI/LLM, Azure AI Search/RAG, and document-intelligence services into BPM workflows to improve straight-through processing.',
      'Built and operationalized cloud-native AI services using AKS and Azure Functions with monitoring, alerts, resilience, and support runbooks.',
      'Led PoCs and pilots, then transitioned validated solutions into production with governance and cost controls.',
      'Established reusable intelligent-automation standards across BPM, ODM, RPA, APIs, toolkits, templates, and logging frameworks.',
      'Modernized legacy workflows through phased migration and BAW upgrades, including performance tuning and reliability improvements.',
      'Reduced targeted workflow cycle time by approximately 40–60% and improved priority-workflow SLA attainment to over 98%.',
      'Contributed to approximately $5M in annual run-rate savings and supported 40+ automations with more than $1M in cumulative annual savings.',
    ],
  },
  {
    company: 'Cognizant',
    meta: 'Full-time · May 2022 – Jun 2024 · Bengaluru, India · Hybrid',
    summary:
      'Data engineering and analytics delivery with a business-facing stakeholder and Agile delivery component.',
    bullets: [
      'Architected SQL- and Python-based ETL pipelines for multi-source sales, inventory, and logistics datasets, improving analytics reliability by 30%.',
      'Built scalable transformation workflows using Snowflake-compatible schemas and optimized SQL models.',
      'Implemented Great Expectations-based validation for completeness, freshness, and accuracy, reducing reporting defects by 40%.',
      'Automated Python data processing, cutting manual preparation effort by 35%, and improved demand-planning accuracy by 20%.',
      'Optimized SQL and materialized datasets, reducing dashboard latency by 45%.',
      'Delivered analytics-ready datasets to Power BI and Tableau and supported Azure Synapse and DBT-style transformation patterns.',
      'Partnered with business stakeholders, translating reporting and forecasting needs into prioritized deliverables using Agile and Jira.',
    ],
  },
  {
    company: 'Zoho',
    meta: 'Full-time · May 2020 – Dec 2021 · India · On-site',
    summary:
      'Software and technology delivery in a collaborative product and engineering environment.',
    bullets: [
      'Contributed to assigned software and technology delivery activities.',
      'Collaborated with engineering and business stakeholders to resolve issues and meet delivery requirements.',
      'Participated in planning, testing, documentation, and release-support activities.',
    ],
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}>
          MK
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <p className="eyebrow">Intelligent Automation · Data · AI</p>
          <h1>Mohith Kalsapura Shamasundar</h1>
          <p className="hero-copy">
            Building practical AI, automation, and analytics solutions that connect
            technology with measurable business outcomes.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#experience">View experience</a>
            <a
              className="button secondary"
              href="https://github.com/mohithdasgowda007-oss"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
          <div className="hero-stats">
            <div><strong>40–60%</strong><span>cycle-time reduction</span></div>
            <div><strong>98%+</strong><span>SLA attainment</span></div>
            <div><strong>40+</strong><span>automations enabled</span></div>
          </div>
        </section>

        <section className="section" id="about">
          <p className="section-label">About</p>
          <div className="about-grid">
            <h2>Technology delivery with a business lens.</h2>
            <p>
              My work spans intelligent automation, GenAI/LLM integration, cloud-native
              services, data engineering, analytics, and operational reliability.
              I combine hands-on engineering with stakeholder collaboration, Agile
              delivery practices, Jira-based tracking, governance, and measurable
              outcomes.
            </p>
          </div>
        </section>

        <section className="section" id="skills">
          <p className="section-label">Core skills</p>
          <h2>Technology and delivery capabilities</h2>
          <div className="skill-grid">
            {skills.map((skill) => <span key={skill}>{skill}</span>)}
          </div>
        </section>

        <section className="section" id="experience">
          <p className="section-label">Experience</p>
          <h2>Professional experience</h2>
          <div className="experience-list">
            {experience.map((role) => (
              <article className="experience-card" key={role.company}>
                <div className="experience-heading">
                  <h3>{role.company}</h3>
                  <p>{role.meta}</p>
                </div>
                <p className="summary">{role.summary}</p>
                <ul>
                  {role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact" id="contact">
          <p className="section-label">Connect</p>
          <h2>Let’s connect</h2>
          <p>
            View my repositories or connect with me through LinkedIn.
          </p>
          <div className="hero-actions">
            <a
              className="button primary"
              href="https://github.com/mohithdasgowda007-oss"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="button secondary"
              href="https://www.linkedin.com/in/mohith-kalsapura-shamasundar"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </section>
      </main>

      <footer>
        <span>© {currentYear} Mohith Kalsapura Shamasundar</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App
