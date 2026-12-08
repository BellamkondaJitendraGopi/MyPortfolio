
import { useState } from 'react';
import { motion } from 'framer-motion';
import '../styles/contact.css';
import {
  Mail,
  MapPin,
  ArrowUpRight,
  Send
} from 'lucide-react';

import {
  FaGithub,
  FaLinkedin
} from 'react-icons/fa';


const EMAIL = '2200031918cseh@gmail.com';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const subject = `Portfolio Contact - ${formData.name}`;

    const body = `
Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}
    `;

    const mailtoLink =
      `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">GET IN TOUCH</p>

          <h2>Let's Start a <span>Conversation</span></h2>

          <p>
            Have an opportunity, a project idea, or simply want to connect?
            I'd be happy to hear from you.
          </p>
        </motion.div>

        <div className="contact-content">

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Let's connect.</h3>

            <p className="contact-info-description">
              I'm interested in entry-level software engineering
              opportunities, development projects, and connecting
              with people in technology.
            </p>

            <a
              href={`mailto:${EMAIL}`}
              className="contact-info-item"
            >
              <div className="contact-info-icon">
                <Mail size={21} />
              </div>

              <div>
                <span>Email me</span>
                <p>{EMAIL}</p>
              </div>

              <ArrowUpRight size={18} />
            </a>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <MapPin size={21} />
              </div>

              <div>
                <span>Location</span>
                <p>Andhra Pradesh, India</p>
              </div>
            </div>

            <div className="contact-socials">
              <span>Find me online</span>

              <a
                href="https://github.com/BellamkondaJitendraGopi"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub size={21} />
              </a>

              <a
                href="https://linkedin.com/in/bellamkonda-jitendra-gopi"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={21} />
              </a>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <h3>Send me a message</h3>

            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input
                type="text"
                id="contact-name"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Your Email</label>
              <input
                type="email"
                id="contact-email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              Send Message
              <Send size={17} />
            </button>
          </motion.form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
