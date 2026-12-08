
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Calendar,
  MapPin,
  Award
} from 'lucide-react';
import '../styles/education.css';

const education = [
  {
    degree: 'Bachelor of Technology',
    field: 'Computer Science and Engineering',
    institution: 'KL University',
    location: 'Vaddeswaram, Andhra Pradesh',
    duration: '2022 – 2026',
    specialization: 'Software Modelling and DevOps',
    score: 'CGPA: 9.42',
    icon: GraduationCap
  },
  {
    degree: 'Intermediate (MPC)',
    field: 'Mathematics, Physics and Chemistry',
    institution: 'Board of Intermediate Education, Andhra Pradesh',
    location: 'Tenali, Andhra Pradesh',
    duration: '2020 – 2022',
    score: 'Percentage: 95.7%',
    icon: BookIcon
  },
  {
    degree: 'Secondary School Certificate',
    field: 'SSC',
    institution: 'Viveka Model Schools',
    location: 'Tenali, Andhra Pradesh',
    duration: '2020',
    score: 'Percentage: 94.6%',
    icon: BookIcon
  }
];

function BookIcon() {
  return <Award size={23} />;
}

function Education() {
  return (
    <section className="education-section" id="education">
      <div className="education-container">

        <motion.div
          className="education-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">MY ACADEMIC JOURNEY</p>

          <h2>
            Educational <span>Background</span>
          </h2>

          <p>
            My academic journey, from foundational education
            to my bachelor's degree in Computer Science and Engineering.
          </p>
        </motion.div>

        <div className="education-timeline">
          {education.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                className="education-card"
                key={item.degree}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <div className="timeline-dot"></div>

                <div className="education-card-content">

                  <div className="education-card-icon">
                    <Icon />
                  </div>

                  <div className="education-card-main">

                    <div className="education-card-top">
                      <span className="education-duration">
                        <Calendar size={14} />
                        {item.duration}
                      </span>

                      <span className="education-score">
                        {item.score}
                      </span>
                    </div>

                    <h3>{item.degree}</h3>

                    <p className="education-field">
                      {item.field}
                    </p>

                    <p className="education-institution">
                      {item.institution}
                    </p>

                    <p className="education-location">
                      <MapPin size={15} />
                      {item.location}
                    </p>

                    {item.specialization && (
                      <div className="education-specialization">
                        <span>Specialization</span>
                        <p>{item.specialization}</p>
                      </div>
                    )}

                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Education;
