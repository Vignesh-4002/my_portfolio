import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Instagram, Terminal, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function ContactSection() {
  const [text, setText] = useState('');
  const fullText = "vignesh.connect()";

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 150);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="w-full min-h-screen py-32 px-4 flex flex-col justify-center items-center relative z-10">
      
      <div className="max-w-4xl w-full">
        {/* Terminal UI */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-[#0A0A0A] border border-[#222] rounded-xl overflow-hidden shadow-[0_0_20px_rgba(0,229,255,0.05)] md:shadow-[0_0_50px_rgba(0,229,255,0.05)]"
        >
          {/* Terminal Header */}
          <div className="bg-[#111] border-b border-[#222] px-4 py-3 flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
            </div>
            <div className="ml-4 flex items-center gap-2 text-xs text-gray-500 font-mono">
              <Terminal className="w-3 h-3" /> bash - root@vignesh
            </div>
          </div>

          {/* Terminal Body */}
          <div className="p-8 md:p-12 font-mono text-sm md:text-base">
            <div className="mb-8">
              <span className="text-green-500">root@vignesh</span>
              <span className="text-white">:</span>
              <span className="text-accent">~</span>
              <span className="text-white">$ </span>
              <span className="text-gray-200 font-bold">{text}</span>
              <motion.span 
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                className="inline-block w-2.5 h-5 bg-accent ml-1 align-middle shadow-[0_0_10px_rgba(0,229,255,0.8)]"
              />
            </div>

            <div className="space-y-6 text-gray-400">
              <h3 className="text-2xl md:text-3xl text-white font-sans font-bold tracking-tight">Ready to build something exceptional?</h3>
              <p className="font-sans text-lg md:text-xl leading-relaxed max-w-2xl text-gray-300">
                I'm currently open for new opportunities, freelance projects, and collaborations. Let's engineer your next digital experience.
              </p>
              
              <div className="pt-10 border-t border-[#222] flex flex-wrap gap-4 mt-4">
                <a href="mailto:hello@example.com" className="btn-premium">
                  <span className="relative z-10 font-bold tracking-wide text-white">Initialize Contract</span>
                  <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform text-white" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Social Links below terminal */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-12 flex justify-center gap-6"
        >
          {[
            { icon: <Mail />, label: "Email", href: "#" },
            { icon: <Linkedin />, label: "LinkedIn", href: "#" },
            { icon: <Github />, label: "GitHub", href: "#" },
            { icon: <Instagram />, label: "Instagram", href: "#" },
          ].map((social, index) => (
            <a 
              key={index}
              href={social.href}
              className="text-gray-500 hover:text-accent hover:drop-shadow-[0_0_10px_rgba(0,229,255,0.8)] transition-all duration-300 transform hover:-translate-y-1"
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-8 text-xs text-gray-600 font-mono tracking-widest uppercase">
        System.exit(0) // © {new Date().getFullYear()} Vignesh Vinod
      </div>
    </section>
  );
}
