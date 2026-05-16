import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const TransitionSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const scrollToPhilosophy = () => {
    const element = document.getElementById('philosophy');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-[50vh] overflow-hidden">
      {/* Semi-transparent overlay to blend with background */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.1) 50%, transparent 100%)'
      }} />

      {/* Floating geometric shapes - Aurora style */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {/* Central flowing line */}
        <motion.div
          className="absolute left-1/2 top-0 w-px h-full"
          initial={{ scaleY: 0, opacity: 0 }}
          animate={isVisible ? { scaleY: 1, opacity: 0.4 } : {}}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="w-full h-full bg-gradient-to-b from-white/60 via-green-400/30 to-white/60" />
        </motion.div>

        {/* Floating geometric shapes */}
        <motion.div
          className="absolute left-1/3 top-1/4"
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <div className="w-32 h-32 border border-white/30 rounded-full" />
        </motion.div>

        <motion.div
          className="absolute right-1/4 top-1/3"
          animate={{
            y: [0, -15, 0],
            opacity: [0.25, 0.5, 0.25],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        >
          <div className="w-24 h-24 border border-white/25 rounded-full" />
        </motion.div>

        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2"
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.2, 0.4, 0.2],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <div className="w-40 h-40 border border-white/20 rounded-full" />
        </motion.div>

        {/* Connecting dots pattern */}
        <div className="absolute left-1/4 top-1/2 -translate-y-1/2 flex gap-8">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-white/60"
              animate={{
                y: [0, -15, 0],
                opacity: [0.4, 0.8, 0.4],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.4,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        <div className="absolute right-1/3 top-1/2 -translate-y-1/2 flex gap-6">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-green-300/70"
              animate={{
                y: [0, 12, 0],
                opacity: [0.5, 0.9, 0.5],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: i * 0.3,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        {/* Breathing pulse element */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <div className="w-64 h-64 rounded-full bg-white/10 blur-2xl" />
        </motion.div>
      </motion.div>

      {/* Click to scroll indicator */}
      <motion.button
        onClick={scrollToPhilosophy}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 cursor-pointer bg-transparent border-none"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
        transition={{ duration: 1, delay: 1 }}
      >
        <span
          className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/80"
          style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}
        >
          Explore
        </span>
        <motion.div
          className="w-px h-6 bg-white/60"
          animate={{
            scaleY: [0, 1, 0],
            originY: 0,
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
        {/* Down arrow indicator */}
        <motion.svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          className="text-white/60"
          animate={{ y: [0, 5, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <path
            d="M12 5v14M5 12l7 7 7-7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      </motion.button>
    </section>
  );
};

export default TransitionSection;