import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaPhone,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
} from 'react-icons/fa';
import '../styles/contact.css';

const contactInfo = [
  {
    icon: <FaPhone />,
    label: 'Phone',
    value: '9884479875',
    href: 'tel:9884479875',
  },
  {
    icon: <FaEnvelope />,
    label: 'Email',
    value: 'bargavibb2306@gmail.com',
    href: 'mailto:bargavibb2306@gmail.com',
  },
  {
    icon: <FaGithub />,
    label: 'GitHub',
    value: 'github.com/Bargavi2306',
    href: 'https://github.com/Bargavi2306',
  },
  {
    icon: <FaLinkedin />,
    label: 'LinkedIn',
    value: 'LinkedIn Profile',
    href: '#',
  },
];

const socialLinks = [
  { icon: <FaGithub />, href: 'https://github.com/Bargavi2306', label: 'GitHub' },
  { icon: <FaLinkedin />, href: '#', label: 'LinkedIn' },
  { icon: <FaEnvelope />, href: 'mailto:bargavibb2306@gmail.com', label: 'Email' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Thank you, ${formData.name}! Your message has been received. I'll get back to you soon.`
    );
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <motion.div
          className="contact-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="contact-title">Get In Touch</h2>
          <div className="contact-title-underline" />
        </motion.div>

        <div className="contact-content">
          {/* Left - Contact Info */}
          <motion.div
            className="contact-info-col"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {contactInfo.map((item, index) => (
              <motion.a
                href={item.href}
                className="contact-info-card"
                key={index}
                variants={itemVariants}
                whileHover={{ x: 8, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                <div className="contact-info-icon">{item.icon}</div>
                <div className="contact-info-text">
                  <span className="contact-info-label">{item.label}</span>
                  <span className="contact-info-value">{item.value}</span>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            className="contact-form-col"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-group">
                <label htmlFor="contact-name" className="contact-form-label">
                  Name
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  className="contact-form-input"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="contact-form-group">
                <label htmlFor="contact-email" className="contact-form-label">
                  Email
                </label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  className="contact-form-input"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="contact-form-group">
                <label htmlFor="contact-message" className="contact-form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="contact-form-input contact-form-textarea"
                  placeholder="Your message..."
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <motion.button
                type="submit"
                className="contact-form-submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Social Icons Row */}
        <motion.div
          className="contact-socials"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {socialLinks.map((social, index) => (
            <motion.a
              key={index}
              href={social.href}
              className="contact-social-link"
              aria-label={social.label}
              target={social.href.startsWith('http') ? '_blank' : undefined}
              rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              whileHover={{ y: -4, scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
