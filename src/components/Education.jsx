import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiAward } from 'react-icons/fi';
import '../styles/global.css';

const Education = () => {
  return (
    <section id="education" style={{ paddingTop: '0' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <motion.div 
          className="glass glass-hover"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ 
            padding: '40px', 
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Decorative Glow */}
          <div style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '150px',
            height: '150px',
            background: 'radial-gradient(circle, rgba(138, 43, 226, 0.2) 0%, transparent 70%)',
            filter: 'blur(20px)',
            zIndex: 0
          }} />
          
          <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
              <div style={{ 
                fontSize: '2rem', 
                color: 'var(--color-neon-purple)',
                padding: '15px',
                background: 'rgba(138, 43, 226, 0.1)',
                borderRadius: '12px'
              }}>
                <FiBookOpen />
              </div>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '5px' }}>B.E CSE <span className="gradient-text">(Artificial Intelligence & Machine Learning)</span></h3>
                <p style={{ color: 'var(--color-gray-300)', fontSize: '1.1rem', marginBottom: '5px' }}>S.A Engineering College</p>
                <span style={{ 
                  display: 'inline-block',
                  padding: '4px 12px', 
                  background: 'rgba(138, 43, 226, 0.15)', 
                  color: 'var(--color-lavender)',
                  borderRadius: '20px',
                  fontSize: '0.9rem',
                  fontWeight: '500'
                }}>2023 – 2027</span>
              </div>
            </div>

            <div style={{ 
              height: '1px', 
              background: 'linear-gradient(90deg, transparent, rgba(138, 43, 226, 0.3), transparent)' 
            }} />

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
               <div style={{ 
                fontSize: '2rem', 
                color: 'var(--color-neon-purple)',
                padding: '15px',
                background: 'rgba(138, 43, 226, 0.1)',
                borderRadius: '12px'
              }}>
                <FiAward />
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--color-gray-200)', marginBottom: '5px' }}>Current CGPA</h3>
                <div style={{ fontSize: '2.5rem', fontWeight: '700', lineHeight: '1' }} className="gradient-text">
                  7.7
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
