import { motion } from 'motion/react';
import { ScrollReveal } from './ScrollReveal';

const skills = [
  "SEO",
  "Social Media Marketing",
  "Facebook & Instagram Ads",
  "Brand Promotion",
  "Lead Generation",
  "Digital Strategy",
  "Content Marketing",
  "Email Marketing",
  "Google Ads",
  "Analytics"
];

const clients = [
  { name: "Ehsaan Mart", url: "#" },
  { name: "Zafir Toure", url: "#" },
  { name: "The School", url: "#" },
  { name: "Rakib Hossain", url: "#" }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Skills */}
          <div>
            <ScrollReveal direction="right">
              <h2 className="text-3xl font-display font-bold mb-10 flex items-center gap-4">
                <span className="text-indigo-500">01.</span> Core Expertise
              </h2>
            </ScrollReveal>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <ScrollReveal 
                  key={skill} 
                  direction={index % 2 === 0 ? "right" : "left"} 
                  delay={index * 0.05}
                >
                  <span className="px-6 py-3 rounded-2xl glass text-sm font-medium hover:border-indigo-500/50 hover:text-indigo-400 transition-all cursor-default block">
                    {skill}
                  </span>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Experience & Clients */}
          <div>
            <div className="mb-12">
              <ScrollReveal direction="left">
                <h2 className="text-3xl font-display font-bold mb-4 flex items-center gap-4">
                  <span className="text-indigo-500">02.</span> Professional Journey
                </h2>
              </ScrollReveal>
              <ScrollReveal direction="left" delay={0.1}>
                <p className="text-4xl md:text-5xl font-bold text-gradient mb-4">
                  3+ Years of Experience
                </p>
              </ScrollReveal>
              <ScrollReveal direction="left" delay={0.2}>
                <p className="text-white/50 text-lg">
                  Delivering high-impact digital marketing solutions for diverse businesses.
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal direction="up" delay={0.3}>
              <h3 className="text-sm uppercase tracking-[0.2em] font-bold text-white/30 mb-6">Trusted By</h3>
            </ScrollReveal>
            <div className="grid grid-cols-2 gap-4">
              {clients.map((client, index) => (
                <ScrollReveal 
                  key={client.name} 
                  direction={index % 2 === 0 ? "right" : "left"} 
                  delay={0.4 + index * 0.1}
                >
                  <motion.a
                    href={client.url}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    style={{ willChange: "transform, opacity" }}
                    className="glass p-6 rounded-2xl flex items-center justify-center text-center font-bold text-white/70 hover:text-indigo-500 hover:border-indigo-500/30 transition-all w-full"
                  >
                    {client.name}
                  </motion.a>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
