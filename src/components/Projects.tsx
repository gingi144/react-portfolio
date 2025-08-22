// src/components/Projects.tsx
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import type { SectionProps } from '../types';

// Importing placeholder images (you would replace these with your actual images)
const placeholderImage1 = 'https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80';
const placeholderImage2 = 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80';
const placeholderImage3 = 'https://images.unsplash.com/photo-1581276879432-15e50529f34b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80';

const Projects = ({ setActiveSection }: SectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActiveSection('projects');
        }
      },
      { threshold: 0.5 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => observer.disconnect();
  }, [setActiveSection]);

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured online store with product filtering, cart functionality, and secure checkout.',
      image: placeholderImage1,
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      githubUrl: '#',
      liveUrl: '#'
    },
    {
      title: 'Task Management App',
      description: 'A productivity application for managing tasks with drag-and-drop functionality and team collaboration.',
      image: placeholderImage2,
      technologies: ['React', 'Firebase', 'Material UI', 'Redux'],
      githubUrl: '#',
      liveUrl: '#'
    },
    {
      title: 'Weather Dashboard',
      description: 'Real-time weather application with 5-day forecasts, location search, and interactive maps.',
      image: placeholderImage3,
      technologies: ['React', 'OpenWeather API', 'Chart.js', 'Geolocation'],
      githubUrl: '#',
      liveUrl: '#'
    }
  ];

  return (
    <section id="projects" ref={sectionRef} className="projects">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2>My Projects</h2>
          <p>Check out some of my recent work</p>
        </motion.div>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              className="project-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="project-image">
                <img 
                  src={project.image} 
                  alt={project.title}
                  onError={(e) => {
                    // Fallback in case the image fails to load
                    e.currentTarget.src = 'https://via.placeholder.com/400x250?text=Project+Image';
                  }}
                />
                <div className="project-overlay">
                  <div className="project-links">
                    <a href={project.githubUrl} aria-label="GitHub" target="_blank" rel="noopener noreferrer">
                      <Github size={20} />
                    </a>
                    <a href={project.liveUrl} aria-label="Live Demo" target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                
                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;