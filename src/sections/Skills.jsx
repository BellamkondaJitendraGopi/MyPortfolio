import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Globe,
  Database,
  Cloud,
  Wrench,
  Layers,
} from 'lucide-react';
import '../styles/skills.css';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'backend', label: 'Backend & Data' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'devops', label: 'Cloud & DevOps' },
  { id: 'tools', label: 'Tools' },
];

const SKILL_GROUPS = [
    {
      title: 'Programming Languages',
      category: 'backend',
      subtitle: 'Core OOP, data structures & scripting',
      icon: Code2,
      skills: [
        { name: 'Java', core: true },
        { name: 'JavaScript', core: true },
        { name: 'C', core: false },
      ],
    },
    {
      title: 'Backend Development',
      category: 'backend',
      subtitle: 'Scalable APIs & enterprise services',
      icon: Layers,
      skills: [
        { name: 'Spring Boot', core: true },
        { name: 'REST APIs', core: true },
        { name: 'Spring Security', core: true },
      ],
    },
    {
      title: 'Frontend Development',
      category: 'frontend',
      subtitle: 'Responsive, component-driven UIs',
      icon: Globe,
      skills: [
        { name: 'React', core: true },
        { name: 'HTML5', core: false },
        { name: 'CSS3', core: false },
      ],
    },
    {
      title: 'Databases',
      category: 'backend',
      subtitle: 'Schema design & relational queries',
      icon: Database,
      skills: [
        { name: 'MySQL', core: true },
        { name: 'SQLite', core: false },
      ],
    },
    {
      title: 'Cloud & DevOps',
      category: 'devops',
      subtitle: 'CI/CD pipelines & cloud foundations',
      icon: Cloud,
      skills: [
        { name: 'AWS', core: true },
        { name: 'Jenkins', core: true },
        { name: 'Git', core: true },
        { name: 'GitHub', core: true },
      ],
    },
    {
      title: 'Development Tools',
      category: 'tools',
      subtitle: 'Build automation & daily workflow',
      icon: Wrench,
      skills: [
        { name: 'VS Code', core: true },
        { name: 'Eclipse', core: true },
        { name: 'IntelliJ IDEA', core: false },
      ],
    },
  ];

function Skills() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleGroups =
    activeFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.category === activeFilter);

  return (
    <section
      className="skills-section"
      id="skills"
      aria-labelledby="skills-heading"
    >
      <div className="skills-container">
        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">MY TECHNICAL EXPERTISE</p>
          <h2 id="skills-heading">
            Skills & <span>Technologies</span>
          </h2>
          <p>
            Technologies and tools I use to build full-stack applications,
            automate workflows, and deploy reliable software.
          </p>
        </motion.div>

        <div
          className="skills-filter-bar"
          role="group"
          aria-label="Filter skills by category"
        >
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={`skills-filter-btn ${
                activeFilter === filter.id ? 'active' : ''
              }`}
              aria-pressed={activeFilter === filter.id}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {visibleGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                className="skill-card"
                key={group.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <div className="skill-card-header">
                  <div className="skill-icon">
                    <Icon size={22} aria-hidden="true" />
                  </div>

                  <div className="skill-card-title-group">
                    <h3>{group.title}</h3>
                    <p>{group.subtitle}</p>
                  </div>

                  <span className="skill-count">
                    {group.skills.length}
                  </span>
                </div>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span
                      className={`skill-tag ${skill.core ? 'is-core' : ''}`}
                      key={skill.name}
                    >
                      {skill.core && (
                        <span className="core-dot" aria-hidden="true" />
                      )}
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="skills-legend">
          <span className="core-dot" aria-hidden="true" />
          Highlighted items represent my primary project stack.
        </p>
      </div>
    </section>
  );
}

export default Skills;