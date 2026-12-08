import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers, Workflow, Sparkles, CheckCircle2 } from 'lucide-react';
import '../styles/about.css';

const PILLARS = [
  {
    id: 'architecture',
    number: '01',
    label: 'Architecture',
    icon: Layers,
    headline: 'Clean, scalable full-stack systems.',
    summary:
      'I design structured backends with Java and Spring Boot paired with responsive React interfaces and relational databases.',
    points: [
      'RESTful API design with clear separation of concerns',
      'Role-based access control and data validation with Spring Security',
      'Normalized MySQL schemas built for maintainability',
    ],
  },
  {
    id: 'automation',
    number: '02',
    label: 'Automation',
    icon: Workflow,
    headline: 'Reliable delivery through DevOps.',
    summary:
      'Trained in Software Modelling and DevOps, I focus on reducing manual friction from code commit to deployment.',
    points: [
      'Automated build and test pipelines with Jenkins',
      'Cloud fundamentals backed by AWS certification',
      'Version-controlled workflows with Git, GitHub, and Maven',
    ],
  },
  {
    id: 'ai',
    number: '03',
    label: 'AI & Growth',
    icon: Sparkles,
    headline: 'Continuous learning, practical AI.',
    summary:
      'I actively explore how AI tooling and modern engineering practices can accelerate development and create smarter apps.',
    points: [
      'Strengthening core DSA and problem-solving daily',
      'Experimenting with AI-assisted workflows and APIs',
      'Adapting quickly to new frameworks and cloud tools',
    ],
  },
];

function About() {
  const [activeId, setActiveId] = useState(PILLARS[0].id);
  const activePillar = PILLARS.find((item) => item.id === activeId) || PILLARS[0];
  const ActiveIcon = activePillar.icon;

  return (
    <section
      className="about-section"
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="about-container">
        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">GET TO KNOW ME</p>
          <h2 id="about-heading">
            About <span>Me</span>
          </h2>
          <p className="about-subtitle">
            My background, how I approach engineering, and what I bring to a team.
          </p>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <h3>Building practical software with an engineering mindset.</h3>

            <p>
              I&apos;m Jitendra Gopi Bellamkonda, a Computer Science graduate
              from KL University specializing in Software Modelling and DevOps.
            </p>

            <p>
              My core interest lies in Java backend development and full-stack
              web engineering—turning real-world requirements into clean,
              maintainable applications with Spring Boot, React, and MySQL.
            </p>

            <p>
              Beyond writing application code, I enjoy working with cloud
              infrastructure, CI/CD automation, and exploring how AI can be
              applied to solve everyday engineering problems.
            </p>

            <div className="about-status-bar">
              <div className="about-status-info">
                <span className="about-status-dot" aria-hidden="true" />
                <div>
                  <strong>Open to Opportunities</strong>
                  <span>Entry-Level SDE · Java · Full-Stack</span>
                </div>
              </div>

              <a href="#contact" className="about-cta-link">
                Let&apos;s Talk
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="about-panel"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="about-panel-header">
              <span className="about-panel-label">HOW I WORK</span>
              <span className="about-panel-step">{activePillar.number} / 03</span>
            </div>

            <div className="about-tabs" role="tablist" aria-label="Engineering pillars">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                const isActive = pillar.id === activeId;

                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    id={`tab-${pillar.id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${pillar.id}`}
                    className={`about-tab ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveId(pillar.id)}
                  >
                    <Icon size={15} aria-hidden="true" />
                    <span>{pillar.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              className="about-panel-body"
              role="tabpanel"
              id={`panel-${activePillar.id}`}
              aria-labelledby={`tab-${activePillar.id}`}
            >
              <div className="about-panel-title">
                <div className="about-panel-icon">
                  <ActiveIcon size={20} aria-hidden="true" />
                </div>
                <h4>{activePillar.headline}</h4>
              </div>

              <p className="about-panel-summary">{activePillar.summary}</p>

              <ul className="about-panel-list">
                {activePillar.points.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;