import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const focusPoints = [
  "More Visibility",
  "More Traffic",
  "More Leads",
  "More Customers",
  "More Growth"
];

export function About() {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal direction="right">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 text-gradient">
              Driving Results Through <br />
              <span className="text-indigo-500">Digital Innovation</span>
            </h2>
            
            <div className="space-y-6 text-lg text-white/60 leading-relaxed">
              <p>
                Hi, I'm <span className="text-white font-medium">Moynul Islam</span> — a Digital Marketer focused on helping businesses grow online through smart marketing strategies.
              </p>
              <p>
                I help businesses improve visibility, attract the right audience, and convert attention into real leads and customers using SEO and social media marketing.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left">
            <div className="glass p-8 md:p-12 rounded-[2rem] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full" />
              
              <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-indigo-500" />
                Strategic Focus
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {focusPoints.map((point, index) => (
                  <ScrollReveal 
                    key={point} 
                    direction={index % 2 === 0 ? "right" : "left"} 
                    delay={index * 0.1}
                  >
                    <div className="flex items-center gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-300">
                        <CheckCircle2 size={20} />
                      </div>
                      <span className="font-medium text-white/80 group-hover:text-white transition-colors">
                        {point}
                      </span>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
