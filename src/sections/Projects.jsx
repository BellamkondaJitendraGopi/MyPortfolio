import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import '../styles/projects.css';

const projects = [
  {
    number: '01',
    title: 'CampusConnect-AIOps',
    category: 'Predictive CI/CD Failure Analysis',
    description:
      'An academic DevOps capstone combining Spring Boot, Jenkins, and machine learning to analyze pipeline metrics and predict potential build and deployment failures.',
    technologies: [
      'Java',
      'Spring Boot',
      'Maven',
      'Jenkins',
      'Python',
      'Random Forest',
      'SHAP',
      'MySQL',
    ],
    highlights: [
      'Java Spring Boot application with automated Jenkins CI/CD pipeline',
      'Analyzed build duration, test failures, code churn, and dependency updates',
      'Random Forest prediction prototype with SHAP feature-importance analysis',
    ],
    status: 'DevOps & AIOps',
    github: 'https://github.com/BellamkondaJitendraGopi/CampusConnect-AIOps',
    linkLabel: 'View Repository on GitHub',
  },
  {
    number: '02',
    title: 'CampusConnect',
    category: 'Placement Management Portal',
    description:
      'A centralized placement management application connecting students, recruiters, and administrators through role-oriented workflows.',
    technologies: [
      'Java',
      'Spring Boot',
      'REST APIs',
      'MySQL',
      'React',
      'JavaScript',
      'HTML',
      'CSS',
    ],
    highlights: [
      'Role-oriented workflows for students, recruiters, and administrators',
      'Backend REST APIs and authentication built with Java and Spring Boot',
      'Persistent recruitment and application tracking backed by MySQL',
    ],
    status: 'Full-Stack Web App',
    github: 'https://github.com/BellamkondaJitendraGopi/CampusConnect-Placement_Management_System',
    linkLabel: 'View Repository on GitHub',
  },
  {
    number: '03',
    title: 'ArtVerse',
    category: 'Online Art Gallery Platform',
    description:
      'A team-based full-stack web application for showcasing and exploring artwork through an interactive digital gallery.',
    technologies: [
      'React',
      'Java',
      'Spring Boot',
      'MySQL',
      'JavaScript',
      'HTML',
      'CSS',
    ],
    highlights: [
      'Responsive gallery interface built with React components',
      'Backend services and REST endpoints powered by Spring Boot',
      'MySQL integration for artwork catalog and user workflows',
    ],
    status: 'Full-Stack Web App',
    github: 'https://github.com/BellamkondaJitendraGopi/JFSDArtVerse',
    linkLabel: 'View Repository on GitHub',
  },
  {
    number: '04',
    title: 'Personal Portfolio',
    category: 'Developer Portfolio Website',
    description:
      'A React-based developer portfolio presenting my projects, technical skills, education, certifications, and engineering journey.',
    technologies: [
      'React',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Vite',
    ],
    highlights: [
      'Modular React architecture with reusable, accessible sections',
      'Custom dark/light theme system and responsive CSS layouts',
      'Fast development and production bundling powered by Vite',
    ],
    status: 'Frontend Web App',
    github: 'https://github.com/BellamkondaJitendraGopi/BellamkondaJitendraGopi',
    linkLabel: 'View Repository on GitHub',
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">WHAT I&apos;VE BUILT</p>
          <h2>
            Featured <span>Projects</span>
          </h2>
          <p>
            A selection of projects where I&apos;ve applied my technical
            knowledge to build practical software solutions.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
            >
              <div className="project-card-top">
                <span className="project-number">{project.number}</span>
                <span className="project-status">{project.status}</span>
              </div>

              <div className="project-title-group">
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
              </div>

              <p className="project-description">{project.description}</p>

              <div className="project-highlights">
                <h4>Key Features</h4>
                <ul>
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>

              <div className="project-technologies">
                <h4>Technologies</h4>
                <div className="project-tags">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>

              <div className="project-card-footer">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-github-link"
                >
                  <span className="project-github-left">
                    <FaGithub size={17} />
                    <span>{project.linkLabel}</span>
                  </span>
                  <ArrowUpRight size={17} className="project-github-arrow" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}


export default Projects;