import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, Rocket, Search, Share2, Target } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { useEffect } from 'react';

export function ServiceMethod() {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const steps = [
    {
      title: "🔹 Step 1: Audience Research & Strategy Setup",
      icon: Search,
      content: "First, I deeply research your target audience—who they are, what they want, and where they spend time online. Based on that, I create a complete digital marketing strategy tailored to your business goals.",
      details: [
        "Market & competitor analysis",
        "Platform selection (Facebook, Instagram, Google, YouTube, TikTok)",
        "Funnel planning (awareness → engagement → conversion)"
      ],
      footer: "This step ensures we don’t waste budget and target the right people from the start."
    },
    {
      title: "🔹 Step 2: Content & Social Media Growth",
      icon: Share2,
      content: "Next, I optimize and manage your social media presence to build trust and engagement.",
      details: [
        "Create high-quality content strategy (branding + storytelling + value content)",
        "Manage platforms like Facebook, Instagram, YouTube & TikTok",
        "Design posts, reels, and short-form videos",
        "Build audience engagement and brand authority"
      ],
      footer: "This stage focuses on making your brand look professional and attractive so people trust you before buying."
    },
    {
      title: "🔹 Step 3: Paid Ads & Lead Generation System",
      icon: Rocket,
      content: "Once everything is ready, I scale your business using paid advertising and lead generation systems.",
      details: [
        "Facebook & Instagram Ads",
        "Google Ads & YouTube Ads",
        "TikTok Ads",
        "Retargeting campaigns (bringing back interested users)",
        "Lead generation funnels for consistent sales"
      ],
      footer: "Here, the goal is simple: 👉 Drive targeted traffic, 👉 Generate qualified leads, 👉 Convert them into paying customers."
    }
  ];

  return (
    <div className="min-h-screen py-24 px-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full -z-10" />

      <div className="max-w-4xl mx-auto">
        <ScrollReveal direction="down">
          <button 
            onClick={() => window.location.hash = ''}
            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-12 group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </button>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-8 text-gradient">
            My Service <span className="text-indigo-500">Method</span>
          </h1>
          <p className="text-xl text-white/60 mb-16 leading-relaxed">
            Hi! 👋 Let me quickly walk you through how I handle digital marketing and generate real results for businesses like yours. I usually follow a simple 3-step process:
          </p>
        </ScrollReveal>

        <div className="space-y-12 mb-20">
          {steps.map((step, index) => (
            <ScrollReveal key={index} direction="up" delay={0.2 + index * 0.15}>
              <div className="glass p-8 md:p-12 rounded-[3rem] relative overflow-hidden group">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/5 blur-3xl rounded-full group-hover:bg-indigo-500/10 transition-all" />
                
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 shrink-0">
                    <step.icon size={32} />
                  </div>
                  
                  <div className="space-y-6">
                    <h2 className="text-2xl md:text-3xl font-bold text-white/90">{step.title}</h2>
                    <p className="text-white/60 leading-relaxed text-lg">{step.content}</p>
                    
                    <div className="space-y-3">
                      <p className="font-bold text-indigo-400 uppercase tracking-widest text-xs">This includes:</p>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {step.details.map((detail, i) => (
                          <li key={i} className="flex items-start gap-3 text-white/50">
                            <CheckCircle2 size={18} className="text-indigo-500 shrink-0 mt-1" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="pt-6 border-t border-white/5">
                      <p className="text-white/40 italic">{step.footer}</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal direction="up" delay={0.4}>
          <div className="glass p-12 rounded-[3rem] text-center bg-indigo-600/5 border-indigo-500/20">
            <Target className="mx-auto text-indigo-500 mb-6" size={48} />
            <h2 className="text-3xl font-bold mb-6">💼 My Core Services</h2>
            <p className="text-lg text-white/70 mb-8 leading-relaxed">
              SEO | Social Media Marketing | Paid Ads Management<br />
              Brand Promotion | Lead Generation | Full Digital Marketing Strategy
            </p>
            <p className="text-xl font-medium text-white/90 mb-10">
              I don't just run ads or post content — I build a complete system that helps your business grow consistently 🚀
            </p>
            <p className="text-white/60">
              Let me know if you'd like me to analyze your business and suggest a custom plan!
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.hash = 'contact'}
              className="mt-12 px-10 py-5 rounded-2xl bg-indigo-600 text-white font-bold neon-glow hover:bg-indigo-500 transition-all"
            >
              Get Started Now
            </motion.button>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
