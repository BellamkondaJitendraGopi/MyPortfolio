import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import profileImg from '../assets/profile.png';

function Hero() {
  const technologies = [
    'Java',
    'Spring Boot',
    'React',
    'MySQL',
    'Jenkins',
    'AWS',
  ];

  return (
    <section className="hero-section" id="home">
      <div className="hero-container">
        {/* LEFT CONTENT */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-badge">
            <span className="status-dot"></span>
            Computer Science Graduate · 2026
          </div>

          <p className="hero-greeting">HELLO, I&apos;M</p>

          <h1>
            JITENDRA GOPI
            <span>BELLAMKONDA.</span>
          </h1>

          <h2>
            Building Software.
            <br />
            Automating Systems.
            <br />
            <span>Exploring AI.</span>
          </h2>

          <p className="hero-role">
            Java Developer <span>·</span> DevOps Enthusiast
            <span>·</span> Aspiring AI Engineer
          </p>

          <p className="hero-description">
            I build practical software applications, explore cloud and DevOps
            technologies, and continuously expand my knowledge of Artificial
            Intelligence to create meaningful solutions.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              Explore My Work
              <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="btn btn-outline">
              Let&apos;s Connect
            </a>
          </div>

          <div className="hero-socials">
            <span>FIND ME ON</span>

            <a
              href="https://github.com/BellamkondaJitendraGopi"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://linkedin.com/in/bellamkonda-jitendra-gopi"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </motion.div>

        {/* RIGHT PROFILE CARD */}
        <motion.div
          className="hero-profile-card"
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <div className="hero-photo-wrapper">
            <img
              src={profileImg}
              alt="Jitendra Gopi Bellamkonda"
            />
          </div>

          <div className="hero-card-info">
            <div className="hero-card-header">
              <div>
                <h3>Jitendra Gopi</h3>
                <p>Full-Stack &amp; DevOps Engineer</p>
              </div>
              <span className="hero-card-badge">KL University</span>
            </div>

            <div className="hero-card-location">
              <MapPin size={14} />
              <span>Andhra Pradesh, India · Open to SDE Roles</span>
            </div>

            <div className="tech-list">
              {technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="scroll-indicator"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={16} />
      </motion.a>
    </section>
  );
}

export default Hero;