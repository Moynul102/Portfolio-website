import { motion } from 'motion/react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="z-10">
          <ScrollReveal direction="right">
            <div className="inline-flex items-center px-3 py-1 rounded-full glass mb-6 text-xs font-medium tracking-wider text-indigo-400 uppercase">
              Digital Marketing Expert
            </div>
          </ScrollReveal>
          
          <ScrollReveal direction="right" delay={0.1}>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-6 text-gradient">
              Turn Your Online Presence <br />
              <span className="text-indigo-500">Into Real Business Growth</span>
            </h1>
          </ScrollReveal>
          
          <ScrollReveal direction="right" delay={0.2}>
            <p className="text-lg md:text-xl text-white/60 mb-10 max-w-xl leading-relaxed">
              I’m <span className="text-white font-medium">MD Moynul Islam</span> — I help businesses and startups grow online through SEO, Social Media Marketing, and high-converting digital strategies.
            </p>
          </ScrollReveal>
          
          <ScrollReveal direction="right" delay={0.3}>
            <div className="flex flex-wrap gap-4">
              <motion.a
                href="https://WA.me/8801943755833"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full bg-indigo-600 text-white font-semibold flex items-center gap-2 neon-glow hover:bg-indigo-500 transition-colors"
              >
                Hire Me <ArrowRight size={18} />
              </motion.a>
              
              <motion.a
                href="#portfolio"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full glass text-white font-semibold hover:bg-white/10 transition-colors"
              >
                View My Work
              </motion.a>
            </div>
          </ScrollReveal>
        </div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ willChange: "transform, opacity" }}
          className="relative flex justify-center items-center"
        >
          <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px]">
            {/* Rotating Neon Border */}
            <div className="absolute inset-[-4px] rounded-full overflow-hidden">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_270deg,#6366f1_360deg)] opacity-100"
              />
            </div>
            
            {/* Animated Neon Rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-2 border-indigo-500/30 rounded-full blur-[2px] hidden md:block"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[-10px] border border-blue-500/20 rounded-full blur-[1px] hidden md:block"
            />
            
            {/* Pulsing Glow */}
            <motion.div
              animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
              style={{ willChange: "transform, opacity" }}
              className="absolute inset-0 bg-indigo-500/20 rounded-full blur-[60px]"
            />

            {/* Image Container */}
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/10 glass p-2 z-10">
              <img 
                src="https://i.postimg.cc/F15JXKR2/profile-pic.png" 
                alt="MD Moynul Islam"
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              style={{ willChange: "transform, opacity" }}
              className="absolute -top-4 -right-4 glass p-4 rounded-2xl flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center text-green-400">
                <ExternalLink size={20} />
              </div>
              <div>
                <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Experience</p>
                <p className="text-sm font-bold">3+ Years</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-white to-transparent" />
        <span className="text-[10px] uppercase tracking-[0.2em] font-medium">Scroll</span>
      </motion.div>
    </section>
  );
}
