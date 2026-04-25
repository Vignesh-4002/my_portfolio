import { motion } from 'framer-motion';
import { ArrowRight, Download, Briefcase } from 'lucide-react';

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
        delayChildren: 0.5,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0, filter: 'blur(10px)' },
    visible: {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: { duration: 1.5, ease: [0.6, 0.01, -0.05, 0.95] },
    },
  };

  return (
    <div className="relative w-full h-screen flex flex-col justify-center items-center px-4 md:px-20 lg:px-40">
      
      {/* Background sweep glow for atmospheric depth */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 3, ease: "easeOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vw] md:w-[60vw] md:h-[60vw] bg-gradient-to-tr from-primary/10 to-accent/5 rounded-full blur-[120px] pointer-events-none" 
      />

      <motion.div
        className="text-center z-10 max-w-4xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p 
          variants={itemVariants}
          className="text-accent uppercase tracking-[0.4em] text-xs md:text-sm font-bold mb-6"
        >
          Creative Developer & UI Innovator
        </motion.p>
        
        <motion.h1 
          variants={itemVariants}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-tight drop-shadow-2xl"
        >
          Vignesh <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Vinod</span>
        </motion.h1>
        
        <motion.p 
          variants={itemVariants}
          className="text-gray-300 text-lg md:text-xl lg:text-2xl font-light mb-12 max-w-2xl mx-auto leading-relaxed drop-shadow-lg"
        >
          I build scalable enterprise systems, immersive digital products, automation tools, and premium web experiences.
        </motion.p>
        
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 pointer-events-auto"
        >
          <button className="btn-premium group">
            <span className="relative z-10 font-bold tracking-wide">View Projects</span>
            <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button className="group px-8 py-4 bg-transparent border border-white/10 hover:border-primary/50 hover:bg-white/5 rounded-full transition-all flex items-center gap-3 hover:-translate-y-1 hover:shadow-[0_10px_30px_-10px_rgba(0,229,255,0.2)]">
            <Briefcase className="w-5 h-5 text-primary" />
            <span className="font-bold tracking-wide">Hire Me</span>
          </button>

          <button className="group px-6 py-4 bg-transparent flex items-center gap-2">
            <Download className="w-5 h-5 text-gray-400 group-hover:text-accent transition-colors" />
            <span className="link-sweep">Resume</span>
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
