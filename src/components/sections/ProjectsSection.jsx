import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import React from 'react';
import useDeviceDetect from '../../utils/useDeviceDetect';

const projects = [
  {
    title: "Jira-like Ticketing Platform",
    desc: "A scalable enterprise ticketing system with real-time updates and complex role-based access control.",
    tags: ["React", "Java", "Spring Boot", "WebSockets"],
    link: "#",
    github: "#"
  },
  {
    title: "Data Migration Tool",
    desc: "High-performance data pipeline for migrating legacy Oracle databases to modern cloud infrastructure.",
    tags: ["Java", "Oracle SQL", "Spring Batch"],
    link: "#",
    github: "#"
  },
  {
    title: "Payroll HR Enterprise Portal",
    desc: "Comprehensive HR management dashboard featuring interactive charts and secure payroll processing.",
    tags: ["React", "Tailwind", "Java", "REST APIs"],
    link: "#",
    github: "#"
  },
  {
    title: "Selenium Automation Engine",
    desc: "Custom automation framework that reduced QA testing time by 40% across all company products.",
    tags: ["Selenium", "Java", "TestNG", "Jenkins"],
    link: "#",
    github: "#"
  }
];

function ProjectCard({ project, index }) {
  const { isMobile } = useDeviceDetect();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    if (isMobile) return;
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
      style={{ perspective: isMobile ? 'none' : 1000 }}
      className="h-full"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={!isMobile ? {
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        } : {}}
        className="group relative w-full h-full bg-black/40 backdrop-blur-md md:backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-10 overflow-hidden transition-all duration-500 hover:border-accent/30 hover:shadow-[0_20px_40px_-10px_rgba(0,229,255,0.15)] flex flex-col"
      >
        {/* Glow behind card */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
        
        {/* Card Content with 3D Pop (only on desktop) */}
        <div style={{ transform: isMobile ? "none" : "translateZ(50px)" }} className="relative z-10 flex-grow flex flex-col">
          <h3 className="text-3xl font-bold mb-4 text-white group-hover:text-accent transition-colors duration-300 drop-shadow-md">
            {project.title}
          </h3>
          <p className="text-gray-300 mb-8 flex-grow leading-relaxed text-lg">
            {project.desc}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-10">
            {project.tags.map((tag, i) => (
              <span key={i} className="text-xs font-bold px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-200 tracking-wider shadow-inner">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex gap-8 items-center border-t border-white/10 pt-6">
            <a href={project.link} className="flex items-center gap-2 text-sm font-bold text-white hover:text-accent transition-colors group/link">
              <ExternalLink className="w-5 h-5 group-hover/link:scale-110 transition-transform" /> 
              <span className="link-sweep">Live Demo</span>
            </a>
            <a href={project.github} className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-white transition-colors group/link">
              <Github className="w-5 h-5 group-hover/link:scale-110 transition-transform" /> 
              <span className="link-sweep">Source Code</span>
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  return (
    <section className="w-full min-h-screen py-32 px-4 md:px-20 lg:px-40 flex flex-col justify-center relative z-10">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-24"
        >
          <p className="text-accent text-sm font-bold tracking-[0.3em] uppercase mb-6">Portfolio</p>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Work</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
