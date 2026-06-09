import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi';
import '../styles/global.css';

const Internship = () => {
  const responsibilities = [
    'Developed responsive web interfaces',
    'Built dynamic UI components',
    'Worked with HTML, CSS, JavaScript, and React.js',
    'Enhanced user experience and accessibility'
  ];

  return (
    <section id="experience">
      <div className="section-heading">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          My <span className="gradient-text">Experience</span>
          <span className="heading-underline"></span>
        </motion.h2>
      </div>

      <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
        {/* Timeline Line */}
        <div style={{ 
          position: 'absolute', 
          left: '40px', 
          top: '0', 
          bottom: '0', 
          width: '2px', 
          background: 'linear-gradient(180deg, var(--color-neon-purple), rgba(138, 43, 226, 0.1))',
          zIndex: 0
        }} className="timeline-line" />

        <motion.div 
          className="glass glass-hover"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ 
            position: 'relative', 
            zIndex: 1, 
            marginLeft: '80px', 
            padding: '30px', 
            borderRadius: '16px' 
          }}
        >
          {/* Timeline Dot */}
          <div style={{
            position: 'absolute',
            left: '-48px',
            top: '40px',
            width: '18px',
            height: '18px',
            borderRadius: '50%',
            background: 'var(--color-neon-purple)',
            boxShadow: '0 0 15px var(--color-neon-purple)'
          }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <h3 style={{ fontSize: '1.6rem', color: 'var(--color-white)', marginBottom: '5px' }}>
                  Front-End Development Intern
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-lavender)', fontSize: '1.1rem', fontWeight: '500' }}>
                  <FiBriefcase /> Femtosoft Technologies
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '5px' }}>
                <div style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '6px', 
                  padding: '4px 12px', 
                  background: 'rgba(138, 43, 226, 0.15)', 
                  borderRadius: '20px',
                  fontSize: '0.9rem',
                  color: 'var(--color-lavender)'
                }}>
                  <FiCalendar /> June 2025
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-gray-400)', fontSize: '0.9rem' }}>
                  <FiMapPin /> Pallavaram
                </div>
              </div>
            </div>

            <div style={{ 
              height: '1px', 
              background: 'linear-gradient(90deg, rgba(138, 43, 226, 0.3), transparent)' 
            }} />

            <div>
              <h4 style={{ color: 'var(--color-gray-200)', marginBottom: '15px', fontSize: '1.1rem' }}>Responsibilities:</h4>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {responsibilities.map((item, index) => (
                  <motion.li 
                    key={index} 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    style={{ 
                      marginBottom: '12px', 
                      display: 'flex', 
                      alignItems: 'flex-start', 
                      gap: '10px',
                      color: 'var(--color-gray-300)',
                      lineHeight: '1.6'
                    }}
                  >
                    <div style={{ 
                      minWidth: '8px', 
                      height: '8px', 
                      marginTop: '8px',
                      borderRadius: '50%', 
                      background: 'var(--color-dark-purple)',
                      border: '1px solid var(--color-neon-purple)'
                    }} />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .timeline-line { left: 20px !important; }
          #experience .glass { marginLeft: 50px !important; padding: 20px !important; }
          #experience .glass > div:first-child { left: -38px !important; }
        }
      `}</style>
    </section>
  );
};

export default Internship;
