
import { motion } from 'framer-motion';
import { ArrowUp, Heart } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import '../styles/footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="footer-section">
      <div className="footer-container">

        <div className="footer-main">
          <motion.div
            className="footer-brand"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <a href="#home" className="footer-logo">
              Jitendra Gopi B<span>.</span>
            </a>

            <p>
              Java Developer | Software Engineer | DevOps Enthusiast.
              Building practical solutions and continuously learning new
              technologies.
            </p>

            <div className="footer-socials">
              <a
                href="https://github.com/BellamkondaJitendraGopi"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/bellamkonda-jitendra-gopi"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
            </div>
          </motion.div>

          <div className="footer-links">
            <h3>Quick Links</h3>

            <ul>
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-cta">
            <h3>Let's Connect</h3>
            <p>
              Have an opportunity, project, or idea? I'd be happy to
              connect and discuss it.
            </p>

            <a href="#contact" className="footer-contact-link">
              Get in Touch <span>↗</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} Jitendra Gopi Bellamkonda. All rights reserved.
          </p>

          <p className="footer-made">
            Built with <Heart size={14} fill="currentColor" /> and React
          </p>

          <a href="#home" className="footer-back-top" aria-label="Back to top">
            <ArrowUp size={18} />
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
