import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiCpu, FiGlobe, FiTarget } from 'react-icons/fi';
import '../styles/global.css';

const About = () => {
  const foundations = [
    { icon: <FiCode />, title: 'Programming' },
    { icon: <FiCpu />, title: 'AI/ML Concepts' },
    { icon: <FiGlobe />, title: 'Web Development' },
    { icon: <FiTarget />, title: 'Data Structures' }
  ];

  const passions = [
    'Building intelligent applications',
    'Solving real-world problems',
    'Learning emerging technologies',
    'Creating impactful user experiences'
  ];

  return (
    <section id="about">
      <div className="section-heading">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          About <span className="gradient-text">Me</span>
          <span className="heading-underline"></span>
        </motion.h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', alignItems: 'start' }}>
        <motion.div 
          className="glass glass-hover"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          style={{ padding: '30px' }}
        >
          <p style={{ fontSize: '1.1rem', color: 'var(--color-gray-200)', marginBottom: '20px', lineHeight: '1.8' }}>
            Motivated and enthusiastic Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning.
          </p>
          <h3 style={{ color: 'var(--color-lavender)', marginBottom: '15px', fontSize: '1.2rem' }}>Passionate about:</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {passions.map((item, index) => (
              <li key={index} style={{ 
                marginBottom: '10px', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '10px',
                color: 'var(--color-gray-300)'
              }}>
                <div style={{ 
                  width: '6px', 
                  height: '6px', 
                  borderRadius: '50%', 
                  background: 'var(--color-neon-purple)' 
                }} />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 style={{ color: 'var(--color-lavender)', marginBottom: '20px', fontSize: '1.2rem' }}>Strong foundation in:</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
            {foundations.map((item, index) => (
              <motion.div 
                key={index}
                className="glass glass-hover"
                whileHover={{ y: -5 }}
                style={{ 
                  padding: '20px', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center',
                  textAlign: 'center',
                  gap: '15px'
                }}
              >
                <div style={{ 
                  fontSize: '2rem', 
                  color: 'var(--color-neon-purple)',
                  padding: '15px',
                  background: 'rgba(138, 43, 226, 0.1)',
                  borderRadius: '50%'
                }}>
                  {item.icon}
                </div>
                <span style={{ fontWeight: '500', color: 'var(--color-gray-200)' }}>{item.title}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
