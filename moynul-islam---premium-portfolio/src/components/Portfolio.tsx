import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const projects = [
  {
    title: "E-commerce Growth",
    category: "SEO & Ads",
    image: "https://i.postimg.cc/V6GDPp3X/Gemini-Generated-Image-ugyjfpugyjfpugyj.png",
    link: "#"
  },
  {
    title: "Brand Positioning",
    category: "Digital Strategy",
    image: "https://i.postimg.cc/sfbbBGNT/Screenshot-60.jpg",
    link: "#"
  },
  {
    title: "Social Media Campaign",
    category: "Marketing",
    image: "https://i.postimg.cc/66zNZjnt/work3.jpg",
    link: "#"
  },
  {
    title: "Lead Gen System",
    category: "Performance",
    image: "https://i.postimg.cc/Y2LswqCj/Screenshot-53.jpg",
    link: "#"
  }
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <ScrollReveal direction="right">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-gradient">
                Featured <span className="text-indigo-500">Work</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="right" delay={0.1}>
              <p className="text-white/60 max-w-xl text-lg">
                A selection of projects where I've helped businesses achieve significant growth and visibility.
              </p>
            </ScrollReveal>
          </div>
          
          <ScrollReveal direction="left" delay={0.2}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full glass text-sm font-bold hover:bg-white/10 transition-all"
            >
              View All Projects
            </motion.button>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ScrollReveal 
              key={project.title} 
              direction={index % 2 === 0 ? "right" : "left"} 
              delay={index * 0.1} 
              width="100%"
            >
              <motion.div
                whileHover={{ y: -10 }}
                style={{ willChange: "transform, opacity" }}
                className="group relative aspect-[16/10] rounded-[2.5rem] overflow-hidden glass w-full"
              >
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                  <div className="translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-indigo-500 text-sm font-bold uppercase tracking-widest mb-2">{project.category}</p>
                    <h3 className="text-3xl font-bold mb-6">{project.title}</h3>
                    <a 
                      href={project.link}
                      className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-indigo-500 hover:text-white transition-colors"
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal direction="up" delay={0.4}>
          <div className="mt-16 text-center">
            <motion.a
              href="https://drive.google.com/drive/folders/16RMeG5wfJ75WRlxapJz7GH7VsrEMoPzb?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-indigo-600 text-white font-bold neon-glow hover:bg-indigo-500 transition-all"
            >
              More Work <ExternalLink size={20} />
            </motion.a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
