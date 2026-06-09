import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiArrowRight, FiMail } from 'react-icons/fi';
import '../styles/global.css';

const Hero = () => {
  return (
    <section id="home" style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      paddingTop: '80px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative background elements */}
      <div style={{
        position: 'absolute',
        top: '20%',
        right: '-10%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(138, 43, 226, 0.15) 0%, transparent 70%)',
        filter: 'blur(60px)',
        zIndex: 0,
        borderRadius: '50%'
      }} />
      
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: '800px' }}
        >
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{ 
              display: 'inline-block',
              padding: '8px 16px', 
              background: 'rgba(138, 43, 226, 0.1)', 
              border: '1px solid rgba(138, 43, 226, 0.3)',
              borderRadius: '20px',
              color: 'var(--color-lavender)',
              marginBottom: '20px',
              fontSize: '0.9rem',
              fontWeight: '500'
            }}
          >
            Hello World, I'm
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{ 
              fontSize: 'clamp(3rem, 8vw, 5rem)', 
              fontWeight: '800', 
              margin: '0 0 10px 0',
              lineHeight: '1.1'
            }}
          >
            Bargavi B
          </motion.h1>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="gradient-text"
            style={{ 
              fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', 
              fontWeight: '600',
              margin: '0 0 20px 0'
            }}
          >
            AI & Machine Learning Engineer | Full-Stack Developer | Problem Solver
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={{ 
              fontSize: '1.1rem', 
              color: 'var(--color-gray-300)', 
              maxWidth: '600px',
              margin: '0 0 40px 0',
              lineHeight: '1.8'
            }}
          >
            "Building intelligent solutions that bridge Artificial Intelligence and real-world applications."
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}
          >
            <a href="#projects" className="btn btn-primary">
              View Projects <FiArrowRight />
            </a>
            <a href="#contact" className="btn btn-secondary glass-hover glass">
              Contact Me <FiMail />
            </a>
            <a href="#" className="btn" style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px', 
              color: 'var(--color-white)', 
              textDecoration: 'none',
              transition: 'color 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.color = 'var(--color-lavender)'}
            onMouseLeave={(e) => e.target.style.color = 'var(--color-white)'}
            >
              <FiDownload /> Download Resume
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
