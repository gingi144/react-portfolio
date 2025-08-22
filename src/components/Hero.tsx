// src/components/Hero.tsx
import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronDown, Github, Linkedin, Mail, Download, Sparkles } from 'lucide-react';
import type { SectionProps } from '../types';
import Iridescence from './Iridescence';

// Import your profile picture (replace with your actual image path)
import profileImage from '../assets/images/profile.jpg';

const Hero = ({ setActiveSection }: SectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.5 });
  const [isDownloading, setIsDownloading] = useState(false);
  
  useEffect(() => {
    if (isInView) {
      setActiveSection('home');
    }
  }, [isInView, setActiveSection]);

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadResume = () => {
    setIsDownloading(true);
    // Simulate download process
    setTimeout(() => {
      // Replace with your actual resume download logic
      const link = document.createElement('a');
      link.href = '/resume.pdf'; // Path to your resume
      link.download = 'Mambo_Stallone_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setIsDownloading(false);
    }, 1500);
  };

  // Animation variants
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
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="home" ref={sectionRef} className="hero">
      <Iridescence 
        color={[0.5, 0.8, 1.0]} 
        speed={0.8} 
        amplitude={0.15} 
        mouseReact={true} 
      />
      
      {/* Animated background elements */}
      <div className="floating-shapes">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="floating-shape"
            animate={{
              y: [0, -15, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
          />
        ))}
      </div>

      <div className="container">
        <div className="hero-content-wrapper">
          {/* Profile Image Section */}
          <motion.div 
            className="hero-image-container"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="image-wrapper">
              <img 
                src={profileImage} 
                alt="Mambo Stallone" 
                className="profile-image"
              />
              <motion.div 
                className="image-border"
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            </div>
            <motion.div 
              className="status-indicator"
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <div className="pulse-dot" />
              <span>Available for work</span>
            </motion.div>
          </motion.div>

          {/* Text Content Section */}
          <motion.div
            className="hero-content"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="welcome-badge">
              <Sparkles size={16} />
              <span>Welcome to my portfolio</span>
            </motion.div>

            <motion.h1 className="hero-title" variants={itemVariants}>
              Hi, I'm <span className="gradient-text">Mambo Stallone</span>
            </motion.h1>

            <motion.h2 
              className="hero-subtitle"
              variants={itemVariants}
            >
              <span className="typing-text">Frontend Developer</span> & <span className="typing-text">UI Designer</span>
            </motion.h2>

            <motion.p 
              className="hero-description"
              variants={itemVariants}
            >
              I create beautiful, functional websites and applications with modern technologies. 
              Currently focused on React development and user experience design with over 3 years of professional experience.
            </motion.p>

            <motion.div 
              className="hero-actions"
              variants={itemVariants}
            >
              <motion.a 
                href="#projects" 
                className="btn btn-primary"
                whileHover={{ y: -3 }}
                whileTap={{ y: 0 }}
              >
                View My Work
              </motion.a>
              <motion.a 
                href="#contact" 
                className="btn btn-secondary"
                whileHover={{ y: -3 }}
                whileTap={{ y: 0 }}
              >
                Get In Touch
              </motion.a>
              <motion.button 
                className="btn btn-outline"
                onClick={handleDownloadResume}
                disabled={isDownloading}
                whileHover={{ y: -3 }}
                whileTap={{ y: 0 }}
              >
                {isDownloading ? (
                  <>Downloading...</>
                ) : (
                  <>
                    <Download size={18} />
                    Resume
                  </>
                )}
              </motion.button>
            </motion.div>

            <motion.div 
              className="hero-stats"
              variants={itemVariants}
            >
              <div className="stat">
                <span className="stat-number">15+</span>
                <span className="stat-label">Projects</span>
              </div>
              <div className="stat">
                <span className="stat-number">3+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat">
                <span className="stat-number">10+</span>
                <span className="stat-label">Happy Clients</span>
              </div>
            </motion.div>

            <motion.div 
              className="hero-social"
              variants={itemVariants}
            >
              <motion.a 
                href="https://github.com" 
                aria-label="GitHub" 
                target="_blank" 
                rel="noopener noreferrer"
                whileHover={{ y: -5, scale: 1.1 }}
              >
                <Github size={24} />
              </motion.a>
              <motion.a 
                href="https://linkedin.com" 
                aria-label="LinkedIn" 
                target="_blank" 
                rel="noopener noreferrer"
                whileHover={{ y: -5, scale: 1.1 }}
              >
                <Linkedin size={24} />
              </motion.a>
              <motion.a 
                href="mailto:your.email@example.com" 
                aria-label="Email"
                whileHover={{ y: -5, scale: 1.1 }}
              >
                <Mail size={24} />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        <motion.button 
          className="scroll-indicator"
          onClick={scrollToAbout}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          whileHover={{ y: 5 }}
          aria-label="Scroll to about section"
        >
          <ChevronDown size={24} />
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;