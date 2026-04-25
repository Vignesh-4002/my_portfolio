import { motion } from 'framer-motion';
import { Code2, Database, Layout, Server, Settings, Zap } from 'lucide-react';

const skills = [
  { icon: <Server className="w-6 h-6" />, title: "Java Enterprise", desc: "Building scalable backend systems and APIs." },
  { icon: <Layout className="w-6 h-6" />, title: "React Engineering", desc: "Crafting immersive, high-performance UIs." },
  { icon: <Zap className="w-6 h-6" />, title: "Spring Boot", desc: "Robust microservices and RESTful APIs." },
  { icon: <Database className="w-6 h-6" />, title: "Oracle SQL", desc: "Complex queries and database architecture." },
  { icon: <Settings className="w-6 h-6" />, title: "Selenium", desc: "End-to-end testing and automation engines." },
  { icon: <Code2 className="w-6 h-6" />, title: "UI Obsession", desc: "Pixel-perfect, motion-rich experiences." },
];

export default function AboutSection() {
  return (
    <section className="w-full min-h-screen flex items-center justify-center py-32 px-4 md:px-20 relative z-10">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* Text Side */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-accent text-sm font-bold tracking-[0.3em] uppercase mb-6">About Me</p>
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-10 leading-tight tracking-tight">
              Engineering <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-yellow-200 to-accent">Excellence.</span>
            </h2>
            <div className="space-y-6 text-gray-300 text-lg md:text-xl leading-relaxed">
              <p>
                I don't just write code; I architect solutions. With a deep foundation in Java backend systems and a passion for modern frontend experiences, I bridge the gap between heavy data processing and beautiful user interfaces.
              </p>
              <p>
                My philosophy is simple: technology should be powerful, reliable, and invisible to the user. Every line of code I write is aimed at delivering <strong className="text-white font-bold tracking-wide">business value</strong> and an <strong className="text-white font-bold tracking-wide">unforgettable user experience</strong>.
              </p>
            </div>
            
            <div className="mt-14 flex gap-16 border-t border-white/10 pt-10">
              <div>
                <h4 className="text-5xl font-bold text-white mb-2 drop-shadow-lg">5+</h4>
                <p className="text-sm text-gray-400 font-bold uppercase tracking-[0.2em]">Years Exp</p>
              </div>
              <div>
                <h4 className="text-5xl font-bold text-white mb-2 drop-shadow-lg">20+</h4>
                <p className="text-sm text-gray-400 font-bold uppercase tracking-[0.2em]">Projects</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Grid Side */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
          {/* Abstract background glow behind grid */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 blur-[50px] md:blur-[100px] pointer-events-none rounded-full" />
          
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-black/30 backdrop-blur-md md:backdrop-blur-xl border border-white/5 rounded-2xl p-6 hover:border-accent/30 transition-all duration-300 group hover:-translate-y-1 md:hover:-translate-y-2 hover:shadow-[0_10px_20px_rgba(0,0,0,0.5)] md:hover:shadow-[0_15px_30px_rgba(0,0,0,0.5)]"
            >
              <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center mb-6 text-primary group-hover:text-accent group-hover:bg-accent/10 transition-colors duration-300">
                {skill.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-white group-hover:text-accent transition-colors">{skill.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
