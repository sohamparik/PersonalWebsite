import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import './Skills.css';

const Skills = () => {
  const { skills } = portfolioData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1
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

  const SkillCategory = ({ title, skillsList, delay = 0 }) => (
    <motion.div 
      className="skill-category"
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ delay }}
    >
      <h3 className="category-title">{title}</h3>
      <div className="skills-list">
        {skillsList.map((skill, index) => (
          <motion.div 
            key={skill.name} 
            className="skill-item"
            variants={itemVariants}
            transition={{ delay: delay + (index * 0.1) }}
          >
            <div className="skill-header">
              <span className="skill-icon">{skill.icon}</span>
              <span className="skill-name">{skill.name}</span>
              <span className="skill-percentage">{skill.level}%</span>
            </div>
            <div className="skill-bar">
              <motion.div 
                className="skill-progress"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: delay + (index * 0.1) }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            Technical Skills
          </motion.h2>
          
          <motion.p className="section-subtitle" variants={itemVariants}>
            Technologies and tools I work with to build scalable infrastructure and automate workflows
          </motion.p>
          
          <div className="skills-grid">
            <SkillCategory 
              title="Cloud Platforms" 
              skillsList={skills.cloud} 
              delay={0}
            />
            <SkillCategory 
              title="DevOps Tools" 
              skillsList={skills.devops} 
              delay={0.2}
            />
            <SkillCategory 
              title="Infrastructure" 
              skillsList={skills.infrastructure} 
              delay={0.4}
            />
            <SkillCategory 
              title="Programming" 
              skillsList={skills.programming} 
              delay={0.6}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
