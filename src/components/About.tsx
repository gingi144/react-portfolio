// src/components/About.tsx
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Zap, Brain } from 'lucide-react';
import type { SectionProps } from '../types';

const About = ({ setActiveSection }: SectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActiveSection('about');
        }
      },
      { threshold: 0.5 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => observer.disconnect();
  }, [setActiveSection]);

  const skills = [
    {
      icon: <Code size={32} />,
      title: 'Frontend Development',
      description: 'Building responsive and interactive web applications using React, JavaScript, and modern CSS.'
    },
    {
      icon: <Palette size={32} />,
      title: 'UI/UX Design',
      description: 'Creating intuitive and visually appealing user interfaces with a focus on user experience.'
    },
    {
      icon: <Zap size={32} />,
      title: 'Performance Optimization',
      description: 'Enhancing website speed and efficiency for better user engagement and SEO.'
    },
    {
      icon: <Brain size={32} />,
      title: 'Problem Solving',
      description: 'Analyzing complex problems and developing effective, efficient solutions.'
    }
  ];

  return (
    <section id="about" ref={sectionRef} className="about">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2>About Me</h2>
          <p>Get to know more about my skills and experience</p>
        </motion.div>
        
        <div className="about-content">
          <motion.div 
            className="about-text"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3>I create products that are more than just pretty</h3>
            <p>
              I'm a passionate frontend developer with a background in design, which allows me to 
              bridge the gap between aesthetics and functionality. With over 3 years of experience, 
              I've worked on various projects from small business websites to complex web applications.
            </p>
            <p>
              My approach combines technical expertise with creative thinking to deliver solutions 
              that not only look great but also provide exceptional user experiences and meet business goals.
            </p>
            <div className="about-stats">
              <div className="stat">
                <span className="stat-number">25+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat">
                <span className="stat-number">15+</span>
                <span className="stat-label">Happy Clients</span>
              </div>
              <div className="stat">
                <span className="stat-number">3+</span>
                <span className="stat-label">Years of Experience</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="about-skills"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3>My Skills</h3>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <motion.div 
                  key={index}
                  className="skill-card"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="skill-icon">
                    {skill.icon}
                  </div>
                  <h4>{skill.title}</h4>
                  <p>{skill.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;