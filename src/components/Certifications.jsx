import React from 'react';
import { motion } from 'framer-motion';
import { FaDatabase, FaLightbulb, FaPython, FaCertificate } from 'react-icons/fa';
import { SiKotlin } from 'react-icons/si';
import '../styles/certifications.css';

const certifications = [
  {
    icon: <FaDatabase />,
    name: 'Introduction to SQL',
    issuer: 'Simplilearn',
  },
  {
    icon: <FaLightbulb />,
    name: 'Product Discovery',
    issuer: 'Product School',
  },
  {
    icon: <FaPython />,
    name: 'Python for Beginners',
    issuer: 'Infosys Springboard',
  },
  {
    icon: <FaCertificate />,
    name: 'Mepro Pearson Level 9',
    issuer: 'Pearson',
  },
  {
    icon: <SiKotlin />,
    name: 'Kotlin Programming',
    issuer: 'JetBrains Academy',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const Certifications = () => {
  return (
    <section id="certifications" className="certifications-section">
      <div className="certifications-container">
        <motion.div
          className="certifications-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="certifications-title">Certifications</h2>
          <div className="certifications-title-underline" />
        </motion.div>

        <motion.div
          className="certifications-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {certifications.map((cert, index) => (
            <motion.div
              className="cert-card"
              key={index}
              variants={cardVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <div className="cert-card-shine" />
              <div className="cert-icon-wrapper">
                <div className="cert-icon-circle">
                  {cert.icon}
                </div>
              </div>
              <h3 className="cert-name">{cert.name}</h3>
              <p className="cert-issuer">{cert.issuer}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
