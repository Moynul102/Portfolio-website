import { motion } from 'motion/react';
import { Users, Megaphone, Search, Target, TrendingUp, BarChart3 } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const reasons = [
  {
    title: "Social Media Marketing & Organic Growth",
    icon: Users,
    description: "Building authentic connections and sustainable growth."
  },
  {
    title: "Facebook & Instagram Ads",
    icon: Megaphone,
    description: "Precision targeting for maximum conversion rates."
  },
  {
    title: "SEO Optimization",
    icon: Search,
    description: "Dominating search results with data-driven strategies."
  },
  {
    title: "Brand Promotion",
    icon: Target,
    description: "Elevating your brand voice in a crowded digital space."
  },
  {
    title: "Digital Strategy",
    icon: TrendingUp,
    description: "Future-proof roadmaps for long-term business success."
  },
  {
    title: "Lead Generation",
    icon: BarChart3,
    description: "Turning interest into high-quality business opportunities."
  }
];

export function WhyChooseMe() {
  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <ScrollReveal direction="up">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-gradient">
              Why <span className="text-indigo-500">Choose Me</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.1}>
            <p className="text-white/60 max-w-2xl mx-auto">
              I combine technical expertise with creative strategy to deliver measurable growth for your business.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <ScrollReveal 
              key={reason.title} 
              direction={index % 2 === 0 ? "right" : "left"} 
              delay={index * 0.1}
            >
              <motion.div
                whileHover={{ scale: 1.02, y: -5 }}
                className="glass p-8 rounded-[2rem] glass-hover group border-indigo-500/0 hover:border-indigo-500/20 transition-all duration-500 relative overflow-hidden"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 mb-6 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-500">
                  <reason.icon size={24} />
                </div>
                <h3 className="text-lg font-bold mb-3 group-hover:text-indigo-500 transition-colors">
                  {reason.title}
                </h3>
                <p className="text-sm text-white/40 leading-relaxed">
                  {reason.description}
                </p>
                
                {/* Animated Glow on Hover */}
                <div className="absolute inset-0 bg-indigo-500/0 group-hover:bg-indigo-500/[0.02] transition-colors duration-500 rounded-[2rem]" />
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
