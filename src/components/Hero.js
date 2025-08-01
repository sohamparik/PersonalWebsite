import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';
import './Hero.css';

const Hero = () => {
  const { personal } = portfolioData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-particles"></div>
      </div>
      
      <div className="container">
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero-text" variants={itemVariants}>
            <motion.h1 className="hero-title" variants={itemVariants}>
              Hi, I'm <span className="name-highlight">{personal.name}</span>
            </motion.h1>
            
            <motion.h2 className="hero-subtitle" variants={itemVariants}>
              {personal.title}
            </motion.h2>
            
            <motion.p className="hero-description" variants={itemVariants}>
              {personal.subtitle}
            </motion.p>
            
            <motion.div className="hero-buttons" variants={itemVariants}>
              <a href="#contact" className="btn btn-primary">
                Get In Touch
              </a>
              <a href="/resume.pdf" className="btn btn-secondary" download>
                <FaDownload /> Download Resume
              </a>
            </motion.div>
            
            <motion.div className="hero-social" variants={itemVariants}>
              <a href={personal.github} target="_blank" rel="noopener noreferrer" className="social-link">
                <FaGithub />
              </a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">
                <FaLinkedin />
              </a>
              <a href={`mailto:${personal.email}`} className="social-link">
                <FaEnvelope />
              </a>
            </motion.div>
          </motion.div>
          
          <motion.div className="hero-visual" variants={itemVariants}>
            <div className="hero-image">
              <div className="image-placeholder">
                <div className="tech-icons">
                  <span className="tech-icon">🐳</span>
                  <span className="tech-icon">☁️</span>
                  <span className="tech-icon">⚙️</span>
                  <span className="tech-icon">🔧</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
