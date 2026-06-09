import React from 'react';
import { motion } from 'framer-motion';
import { FaPython, FaHtml5, FaReact, FaJs } from 'react-icons/fa';
import { SiVite, SiMysql } from 'react-icons/si';
import { FiMonitor, FiUsers, FiMessageSquare, FiSettings } from 'react-icons/fi';
import '../styles/global.css';

const SkillCategory = ({ title, skills }) => {
  return (
    <div style={{ marginBottom: '40px' }}>
      <h3 style={{ 
        color: 'var(--color-white)', 
        fontSize: '1.5rem', 
        marginBottom: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
      }}>
        {title}
      </h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        {skills.map((skill, index) => (
          <motion.div 
            key={index}
            className="glass glass-hover"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '15px' }}
          >
            <div style={{ 
              fontSize: '2rem', 
              color: 'var(--color-neon-purple)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '50px',
              height: '50px',
              background: 'rgba(138, 43, 226, 0.1)',
              borderRadius: '12px'
            }}>
              {skill.icon}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontWeight: '500' }}>{skill.name}</span>
                <span style={{ color: 'var(--color-lavender)' }}>{skill.level}%</span>
              </div>
              <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                  style={{ height: '100%', background: 'linear-gradient(90deg, var(--color-dark-purple), var(--color-neon-purple))', borderRadius: '3px' }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  const programmingSkills = [
    { name: 'Python', level: 85, icon: <FaPython /> },
    { name: 'SQL', level: 80, icon: <SiMysql /> },
    { name: 'HTML', level: 90, icon: <FaHtml5 /> },
  ];

  const frontendSkills = [
    { name: 'React.js', level: 80, icon: <FaReact /> },
    { name: 'Vite', level: 75, icon: <SiVite /> },
    { name: 'JavaScript', level: 85, icon: <FaJs /> },
    { name: 'Responsive Design', level: 90, icon: <FiMonitor /> },
  ];

  const softSkills = [
    { name: 'Communication', level: 90, icon: <FiMessageSquare /> },
    { name: 'Problem Solving', level: 85, icon: <FiSettings /> },
    { name: 'Team Collaboration', level: 95, icon: <FiUsers /> },
  ];

  return (
    <section id="skills">
      <div className="section-heading">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          My <span className="gradient-text">Skills</span>
          <span className="heading-underline"></span>
        </motion.h2>
        <p>A showcase of my technical and interpersonal abilities.</p>
      </div>

      <div>
        <SkillCategory title="Programming" skills={programmingSkills} />
        <SkillCategory title="Frontend Development" skills={frontendSkills} />
        <SkillCategory title="Soft Skills" skills={softSkills} />
      </div>
    </section>
  );
};

export default Skills;
