import { motion } from 'motion/react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <h2 className="text-2xl font-bold font-display tracking-tight">
              Moynul<span className="text-indigo-500">.</span>
            </h2>
            <p className="text-sm text-gray-400 max-w-xs text-center md:text-left">
              Helping businesses grow through strategic digital marketing and high-converting campaigns.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="#hero" className="hover:text-indigo-500 transition-colors">Home</a>
              <a href="#about" className="hover:text-indigo-500 transition-colors">About</a>
              <a href="#services" className="hover:text-indigo-500 transition-colors">Services</a>
              <a href="#portfolio" className="hover:text-indigo-500 transition-colors">Portfolio</a>
              <a href="#reviews" className="hover:text-indigo-500 transition-colors">Reviews</a>
              <a href="#admin" className="text-white/5 hover:text-indigo-500/20 transition-colors text-[10px]">Admin</a>
            </div>
            <p className="text-xs text-gray-500">
              © {currentYear} Moynul Islam. All rights reserved.
            </p>
          </div>
        </div>
      </div>
      
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
    </footer>
  );
}
