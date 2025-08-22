// src/components/Footer.tsx
import { motion } from 'framer-motion';
import { Heart, Github, Linkedin, Twitter, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <motion.div 
          className="footer-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="footer-brand">
            <h3>Portfolio</h3>
            <p>Creating digital experiences that users love</p>
          </div>
          
          <div className="footer-links">
            <div className="footer-column">
              <h4>Navigation</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h4>Follow Me</h4>
              <ul>
                <li><a href="https://github.com" aria-label="GitHub" target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub</a></li>
                <li><a href="https://linkedin.com" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><Linkedin size={16} /> LinkedIn</a></li>
                <li><a href="https://twitter.com" aria-label="Twitter" target="_blank" rel="noopener noreferrer"><Twitter size={16} /> Twitter</a></li>
                <li><a href="mailto:your.email@example.com" aria-label="Email"><Mail size={16} /> Email</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h4>Contact Info</h4>
              <ul>
                <li>your.email@example.com</li>
                <li>+1 (234) 567-8901</li>
                <li>San Francisco, CA</li>
              </ul>
            </div>
          </div>
        </motion.div>
        
        <div className="footer-bottom">
          <p>
            Made with <Heart size={14} fill="currentColor" /> by Your Name • © {currentYear} All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;