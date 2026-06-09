import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import '../styles/projects.css';

const projects = [
  {
    number: '01',
    title: 'AI Resume Analyzer',
    description:
      'Built using MERN Stack and AI APIs to analyze resumes, extract skills, compare job descriptions, and provide intelligent scoring and feedback.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'AI APIs'],
    liveLink: '#',
    githubLink: '#',
  },
  {
    number: '02',
    title: 'AI Fake News Detection',
    description:
      'Developed using MERN Stack and AI/ML APIs to detect misinformation using NLP analysis and classify news as real or fake with confidence scores.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'NLP APIs'],
    liveLink: '#',
    githubLink: '#',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <motion.div
          className="projects-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="projects-title">Projects</h2>
          <div className="projects-title-underline" />
        </motion.div>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {projects.map((project, index) => (
            <motion.div
              className="project-card-wrapper"
              key={index}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <div className="project-card">
                <div className="project-card-border-anim" />
                <div className="project-card-inner">
                  <div className="project-accent-strip" />
                  <div className="project-card-content">
                    <div className="project-number-row">
                      <span className="project-number">{project.number}</span>
                    </div>
                    <h3 className="project-card-title">{project.title}</h3>
                    <p className="project-card-description">
                      {project.description}
                    </p>
                    <div className="project-tech-badges">
                      {project.tech.map((tech, i) => (
                        <motion.span
                          className="project-tech-badge"
                          key={i}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + i * 0.07, duration: 0.3 }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                    <div className="project-card-buttons">
                      <motion.a
                        href={project.liveLink}
                        className="project-btn project-btn-primary"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        <FaExternalLinkAlt className="project-btn-icon" />
                        Live Demo
                      </motion.a>
                      <motion.a
                        href={project.githubLink}
                        className="project-btn project-btn-secondary"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        <FaGithub className="project-btn-icon" />
                        GitHub
                      </motion.a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
