import { motion } from 'framer-motion';
import { ArrowRight, Download, Briefcase } from 'lucide-react';

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.5,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] },
    },
  };

  return (
    <div className="w-full h-screen flex flex-col justify-center items-center px-4 md:px-20 lg:px-40">
      <motion.div
        className="text-center z-10 max-w-4xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p 
          variants={itemVariants}
          className="text-accent uppercase tracking-[0.3em] text-sm md:text-base font-semibold mb-4"
        >
          Creative Developer & UI Innovator
        </motion.p>
        
        <motion.h1 
          variants={itemVariants}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
        >
          Vignesh <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Vinod</span>
        </motion.h1>
        
        <motion.p 
          variants={itemVariants}
          className="text-gray-400 text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          I build scalable enterprise systems, immersive digital products, automation tools, and premium web experiences.
        </motion.p>
        
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pointer-events-auto"
        >
          <button className="group relative px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-full overflow-hidden transition-all hover:bg-white/10 hover:border-accent/50 flex items-center gap-2">
            <span className="relative z-10 font-medium">View Projects</span>
            <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
          
          <button className="group px-8 py-4 bg-transparent border border-white/10 hover:border-primary/50 rounded-full transition-all flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-primary" />
            <span className="font-medium">Hire Me</span>
          </button>

          <button className="group px-8 py-4 bg-transparent hover:text-accent transition-colors flex items-center gap-2">
            <Download className="w-4 h-4" />
            <span className="font-medium underline decoration-white/20 underline-offset-4 group-hover:decoration-accent/50">Resume</span>
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
