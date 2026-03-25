import { motion } from 'motion/react';
import { Mail, MessageSquare, Linkedin, Facebook, Instagram } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const socialLinks = [
  {
    name: "WhatsApp",
    icon: MessageSquare,
    url: "https://WA.me/8801943755833",
    color: "text-green-500",
    bg: "bg-green-500/10"
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "https://www.linkedin.com/in/moynul-islam-a9b811339/",
    color: "text-blue-500",
    bg: "bg-blue-500/10"
  },
  {
    name: "Facebook",
    icon: Facebook,
    url: "https://www.facebook.com/MoynulDigitalAgency",
    color: "text-blue-600",
    bg: "bg-blue-600/10"
  },
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://www.instagram.com/shadinmoynulislam/",
    color: "text-pink-500",
    bg: "bg-pink-500/10"
  }
];

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      {/* Decorative Light Leak */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-indigo-600/10 blur-[80px] md:blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center">
          <div className="z-10 max-w-2xl">
            <ScrollReveal direction="up">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-gradient">
                Let's Build Something <br />
                <span className="text-indigo-500">Exceptional Together</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}>
              <p className="text-white/60 text-lg mb-10 mx-auto">
                Ready to take your business to the next level? Reach out through any of these channels.
              </p>
            </ScrollReveal>

            <div className="flex flex-col items-center gap-8">
              <ScrollReveal direction="up" delay={0.2}>
                <a 
                  href="mailto:moynulislam0128@gmail.com"
                  className="flex items-center gap-4 p-6 rounded-3xl glass glass-hover w-fit group transition-all duration-500"
                >
                  <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                    <Mail size={28} />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Email Me</p>
                    <p className="text-white text-lg font-medium">moynulislam0128@gmail.com</p>
                  </div>
                </a>
              </ScrollReveal>

              <div className="flex flex-wrap justify-center gap-6 pt-4">
                {socialLinks.map((link, index) => (
                  <ScrollReveal key={link.name} direction="up" delay={0.3 + index * 0.1}>
                    <motion.a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -5 }}
                      whileTap={{ scale: 0.9 }}
                      style={{ willChange: "transform, opacity" }}
                      className={`w-16 h-16 rounded-2xl glass flex items-center justify-center ${link.color} hover:bg-white/10 transition-colors`}
                    >
                      <link.icon size={28} />
                    </motion.a>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
