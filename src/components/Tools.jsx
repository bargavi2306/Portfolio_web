import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaDatabase, FaFileExcel, FaFilePowerpoint } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import '../styles/global.css';

const Tools = () => {
  const toolsList = [
    { name: 'VS Code', icon: <VscVscode /> },
    { name: 'GitHub', icon: <FaGithub /> },
    { name: 'SQLyog', icon: <FaDatabase /> },
    { name: 'Excel', icon: <FaFileExcel /> },
    { name: 'PowerPoint', icon: <FaFilePowerpoint /> }
  ];

  return (
    <section id="tools" style={{ paddingTop: '0' }}>
      <div className="section-heading">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          My <span className="gradient-text">Tools</span>
          <span className="heading-underline"></span>
        </motion.h2>
      </div>

      <div style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        justifyContent: 'center', 
        gap: '30px',
        maxWidth: '900px',
        margin: '0 auto'
      }}>
        {toolsList.map((tool, index) => (
          <motion.div
            key={index}
            className="glass glass-hover"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, type: 'spring', stiffness: 200 }}
            whileHover={{ y: -10, scale: 1.05 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              width: '140px',
              height: '140px',
              gap: '15px',
              borderRadius: '20px'
            }}
          >
            <div style={{ fontSize: '3rem', color: 'var(--color-lavender)' }}>
              {tool.icon}
            </div>
            <span style={{ fontWeight: '500', fontSize: '1rem' }}>{tool.name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Tools;
