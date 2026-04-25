import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import React from 'react';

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
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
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
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group relative w-full h-full bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 overflow-hidden transition-colors hover:border-white/20 flex flex-col"
      >
        {/* Glow behind card */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        
        {/* Card Content with 3D Pop */}
        <div style={{ transform: "translateZ(50px)" }} className="relative z-10 flex-grow flex flex-col">
          <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-accent transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-gray-400 mb-6 flex-grow leading-relaxed">
            {project.desc}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag, i) => (
              <span key={i} className="text-xs font-semibold px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 tracking-wide">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex gap-6 items-center">
            <a href={project.link} className="flex items-center gap-2 text-sm font-bold text-white hover:text-accent transition-colors group/link">
              <ExternalLink className="w-4 h-4 group-hover/link:scale-110 transition-transform" /> Live Demo
            </a>
            <a href={project.github} className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-white transition-colors group/link">
              <Github className="w-4 h-4 group-hover/link:scale-110 transition-transform" /> Source Code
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
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <p className="text-accent text-sm font-bold tracking-[0.2em] uppercase mb-4">Portfolio</p>
          <h2 className="font-display text-5xl md:text-7xl font-bold">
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
