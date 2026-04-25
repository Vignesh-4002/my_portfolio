import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const timeline = [
  { year: "2023 - Present", role: "Full Stack Engineer", company: "Enterprise Solutions Inc.", desc: "Leading development of a Jira-like Ticketing Platform and Data Migration Tools using React and Java." },
  { year: "2021 - 2023", role: "Java Developer", company: "Tech Corp", desc: "Built robust backend services for a Payroll HR Enterprise Portal using Spring Boot and Oracle SQL." },
  { year: "2020 - 2021", role: "Frontend Developer", company: "Creative Agency", desc: "Delivered premium client websites and optimized UI workflows." },
];

export default function ExperienceTimeline() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="w-full min-h-screen py-32 px-4 md:px-20 flex flex-col justify-center items-center relative z-10">
      <div className="max-w-4xl w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-24 text-center"
        >
          <p className="text-primary text-sm font-bold tracking-[0.3em] uppercase mb-6">Experience</p>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-500">Journey</span>
          </h2>
        </motion.div>

        <div className="relative ml-4 md:ml-8">
          {/* Animated Background Line */}
          <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-white/10" />
          
          {/* Animated Foreground Line */}
          <motion.div 
            style={{ height: lineHeight }}
            className="absolute left-0 top-0 w-[2px] bg-gradient-to-b from-primary via-accent to-transparent -ml-[0.5px] shadow-[0_0_15px_rgba(0,229,255,0.8)]" 
          />

          {timeline.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="mb-16 pl-12 relative group"
            >
              {/* Pulse Node Container */}
              <div className="absolute -left-[7px] top-1.5 flex items-center justify-center">
                <div className="absolute w-6 h-6 rounded-full bg-accent/20 animate-ping" />
                <div className="w-3.5 h-3.5 rounded-full bg-background border-2 border-accent relative z-10 group-hover:bg-accent transition-colors duration-300 shadow-[0_0_10px_rgba(0,229,255,0.5)]" />
              </div>
              
              {/* Content Card */}
              <div className="bg-black/30 backdrop-blur-md border border-white/5 rounded-2xl p-8 hover:border-white/15 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">{item.role}</h3>
                  <span className="text-accent text-sm font-mono tracking-widest mt-2 md:mt-0 bg-accent/10 px-3 py-1 rounded-full border border-accent/20">{item.year}</span>
                </div>
                <h4 className="text-gray-400 text-sm font-semibold uppercase tracking-wider mb-6">{item.company}</h4>
                <p className="text-gray-300 leading-relaxed text-lg">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
