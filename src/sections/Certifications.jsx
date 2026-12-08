import { motion } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck } from 'lucide-react';
import '../styles/certifications.css';

const certifications = [
  {
    id: 1,
    name: 'AWS Certified Cloud Practitioner',
    code: 'CLF-C02',
    issuer: 'Amazon Web Services',
    description:
      'Foundational certification covering AWS cloud concepts, core services, security, architecture, and pricing.',
    url: 'https://www.credly.com/badges/7e0517cc-55ef-4853-b5fd-64004456e07c/public_url',
  },
  {
    id: 2,
    name: 'Red Hat Certified Enterprise Application Developer',
    code: 'EX183',
    issuer: 'Red Hat',
    description:
      'Performance-based credential validating enterprise Java backend development, RESTful services, persistence, and security.',
    url: 'https://www.credly.com/go/PQ58vUHk',
  },
  {
    id: 3,
    name: 'Multicloud Network Associate',
    code: 'ACE Multicloud',
    issuer: 'Aviatrix · Credly Verified',
    description:
      'Credential demonstrating core multicloud networking architecture, routing, and cloud security principles.',
    url: 'https://www.credly.com/badges/8d9725d1-e735-4f44-a6d1-e8e3d276ce0c',
  },
  {
    id: 4,
    name: 'Automation RPA',
    code: 'RPA',
    issuer: 'Automation Anywhere',
    description:
      'Credential validating workflow automation design, bot development, and process optimization fundamentals.',
    url: 'https://certificates.automationanywhere.com/1ed44578-40b2-4144-900e-a94ebd731df3#acc.ty1jSJUG',
  },
];

function Certifications() {
  return (
    <section className="certifications-section" id="certifications">
      <div className="certifications-container">
        <motion.div
          className="certifications-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">MY ACHIEVEMENTS</span>

          <h2>
            Professional <span>Certifications</span>
          </h2>

          <p>
            Credentials and certifications that reflect my commitment
            to continuous learning and professional development.
          </p>
        </motion.div>

        <div className="certifications-grid">
          {certifications.map((cert, index) => (
            <motion.article
              className="certification-card"
              key={cert.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
            >
              <div className="certification-card-top">
                <div className="certification-badge">
                  <Award size={27} />
                </div>

                <span className="certification-code">{cert.code}</span>
              </div>

              <div className="certification-card-content">
                <h3>{cert.name}</h3>

                <p className="certification-issuer">{cert.issuer}</p>

                <p className="certification-description">{cert.description}</p>
              </div>

              <div className="certification-card-footer">
                <span className="certification-verified">
                  <ShieldCheck size={17} />
                  Verified Credential
                </span>

                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certification-verify-link"
                >
                  Verify <ExternalLink size={15} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;