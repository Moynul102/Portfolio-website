import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import { useEffect, useState, useRef } from 'react';

export function Background() {
  const [trail, setTrail] = useState<{ x: number, y: number, id: number }[]>([]);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 200, mass: 0.5 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const checkTouch = () => {
      setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };
    checkTouch();

    if (isTouchDevice) return;

    let id = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 400);
      mouseY.set(e.clientY - 400);
      setTrail(prev => [{ x: e.clientX, y: e.clientY, id: id++ }, ...prev].slice(0, 8));
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isTouchDevice, mouseX, mouseY]);

  return (
    <div ref={containerRef} className="fixed inset-0 -z-10 bg-[#050505] overflow-hidden">
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{ 
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Glowing Blobs */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{ willChange: "transform, opacity" }}
        className="absolute top-[-10%] right-[-10%] w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-indigo-600/10 md:bg-indigo-600/20 blur-[80px] md:blur-[120px] rounded-full"
      />
      <motion.div
        animate={{
          x: [0, -80, 0],
          y: [0, 100, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{ willChange: "transform, opacity" }}
        className="absolute bottom-[-10%] left-[-10%] w-[250px] h-[250px] md:w-[500px] md:h-[500px] bg-blue-600/10 md:bg-blue-600/20 blur-[80px] md:blur-[120px] rounded-full"
      />
      
      {!isTouchDevice && (
        <>
          <motion.div
            animate={{
              x: [0, 50, 0],
              y: [0, -50, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{ willChange: "transform, opacity" }}
            className="absolute top-[40%] left-[20%] w-[400px] h-[400px] bg-indigo-600/10 blur-[100px] rounded-full"
          />
          <motion.div
            animate={{
              x: [0, -30, 0],
              y: [0, 60, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{ willChange: "transform, opacity" }}
            className="absolute top-[20%] right-[30%] w-[350px] h-[350px] bg-indigo-600/15 blur-[100px] rounded-full"
          />

          {/* Cursor Glow */}
          <motion.div
            className="absolute pointer-events-none w-[800px] h-[800px] bg-white/[0.03] blur-[150px] rounded-full"
            style={{
              x: glowX,
              y: glowY,
              willChange: "transform, opacity"
            }}
          />

          {/* Cursor Trail */}
          {trail.map((point, i) => (
            <motion.div
              key={point.id}
              initial={{ opacity: 0.2, scale: 1 }}
              animate={{ opacity: 0, scale: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute pointer-events-none w-4 h-4 bg-indigo-500/30 blur-md rounded-full"
              style={{ left: point.x - 8, top: point.y - 8 }}
            />
          ))}
        </>
      )}

      {/* Noise Texture */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}
