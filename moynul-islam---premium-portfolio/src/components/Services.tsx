import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Users, 
  Search, 
  Megaphone, 
  Target, 
  BarChart3 
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const services = [
  {
    title: "Social Media Marketing",
    description: "Organic growth strategies to build a loyal community and increase brand awareness.",
    icon: Users,
    color: "blue"
  },
  {
    title: "Facebook & Instagram Ads",
    description: "High-converting paid campaigns targeted at your ideal customers for maximum ROI.",
    icon: Megaphone,
    color: "indigo"
  },
  {
    title: "SEO Optimization",
    description: "Rank higher on Google and attract organic traffic that converts into leads.",
    icon: Search,
    color: "purple"
  },
  {
    title: "Brand Promotion",
    description: "Position your brand as an industry leader through strategic digital storytelling.",
    icon: Target,
    color: "red"
  },
  {
    title: "Digital Strategy",
    description: "Comprehensive roadmaps tailored to your business goals and market dynamics.",
    icon: TrendingUp,
    color: "green"
  },
  {
    title: "Lead Generation",
    description: "Systematic approaches to capture and nurture high-quality business prospects.",
    icon: BarChart3,
    color: "cyan"
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <ScrollReveal direction="up">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-gradient">
              Strategic <span className="text-indigo-500">Solutions</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.1}>
            <p className="text-white/60 max-w-2xl mx-auto text-lg">
              I help businesses grow through SEO, paid ads, social media marketing, and brand positioning strategies.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ScrollReveal 
              key={service.title} 
              direction={index % 2 === 0 ? "right" : "left"} 
              delay={index * 0.1}
            >
              <motion.div
                whileHover={{ y: -10 }}
                style={{ willChange: "transform, opacity" }}
                className="glass p-8 rounded-[2rem] glass-hover group relative overflow-hidden"
              >
                {/* Decorative Background Glow */}
                <div className={`absolute -top-10 -right-10 w-32 h-32 bg-${service.color}-500/10 blur-3xl rounded-full group-hover:bg-${service.color}-500/20 transition-all duration-500`} />
                
                <div className={`w-14 h-14 rounded-2xl bg-${service.color}-500/10 flex items-center justify-center text-${service.color}-500 mb-6 group-hover:scale-110 transition-transform duration-500`}>
                  <service.icon size={28} />
                </div>
                
                <h3 className="text-xl font-bold mb-4 group-hover:text-indigo-500 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-white/50 leading-relaxed group-hover:text-white/70 transition-colors">
                  {service.description}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal direction="up" delay={0.4}>
          <div className="mt-16 text-center">
            <motion.button
              onClick={() => window.location.hash = 'service-method'}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-indigo-600 text-white font-bold neon-glow hover:bg-indigo-500 transition-all"
            >
              Service Method <BarChart3 size={20} />
            </motion.button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
