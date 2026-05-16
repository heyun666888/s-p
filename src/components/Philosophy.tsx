import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const Philosophy = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hasAnimated, setHasAnimated] = useState(false);

  // Smooth scroll to this section when triggered
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100 && !hasAnimated) {
        const element = document.getElementById('philosophy');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          setHasAnimated(true);
        }
      }
    };

    // Check on mount in case user scrolled before this component loaded
    setTimeout(() => {
      if (window.scrollY > 100) {
        const element = document.getElementById('philosophy');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          setHasAnimated(true);
        }
      }
    }, 100);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [hasAnimated]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <section
      id="philosophy"
      ref={ref}
      className="relative py-32 md:py-48 lg:py-64 px-6 lg:px-12 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, transparent 0%, rgba(232,238,242,0.15) 30%, rgba(232,238,242,0.4) 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            className="order-2 lg:order-1"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <motion.p
              variants={itemVariants}
              className="font-mono text-xs tracking-[0.4em] uppercase text-white mb-8 cursor-pointer hover:scale-105 transition-transform duration-300"
              style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5), 0 0 20px rgba(255,255,255,0.3)' }}
            >
              Our Philosophy
            </motion.p>

            <motion.h2
              variants={itemVariants}
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-8 cursor-pointer hover:scale-105 transition-transform duration-300"
            >
              <span className="text-white">less is </span>
              <span className="text-green-300 italic">more</span>
            </motion.h2>

            <motion.div
              variants={itemVariants}
              className="w-16 h-px bg-white/40 mb-8"
            />

            <motion.p
              variants={itemVariants}
              className="font-sans text-base md:text-lg leading-relaxed mb-6 cursor-pointer hover:scale-105 transition-transform duration-300"
              style={{ color: 'rgba(255,255,255,0.9)', textShadow: '0 1px 5px rgba(0,0,0,0.4), 0 0 20px rgba(255,255,255,0.3)' }}
            >
              At ULTI ONE, we believe real luxury is not about excess—it is about the right amount of restraint.
              We blend Scandinavian minimalism with Japanese wabi-sabi aesthetics to create living spaces that actually breathe.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="font-sans text-base md:text-lg leading-relaxed mb-12 cursor-pointer hover:scale-105 transition-transform duration-300"
              style={{ color: 'rgba(255,255,255,0.85)', textShadow: '0 1px 5px rgba(0,0,0,0.4), 0 0 20px rgba(255,255,255,0.3)' }}
            >
              Every ULTI ONE sofa redefines quality living. The touch of wide-wale corduroy, the freedom of modular design,
              the convenience of compression technology—we are reinventing what home means.
            </motion.p>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-8"
            >
              <div>
                <p className="font-mono text-3xl md:text-4xl text-black mb-2 cursor-pointer hover:scale-110 transition-transform duration-300">15+</p>
                <p className="font-sans text-xs tracking-[0.2em] uppercase text-black/70 cursor-pointer hover:scale-105 transition-transform duration-300">
                  Years
                </p>
              </div>
              <div>
                <p className="font-mono text-3xl md:text-4xl text-black mb-2 cursor-pointer hover:scale-110 transition-transform duration-300">50K+</p>
                <p className="font-sans text-xs tracking-[0.2em] uppercase text-black/70 cursor-pointer hover:scale-105 transition-transform duration-300">
                  Happy Homes
                </p>
              </div>
              <div>
                <p className="font-mono text-3xl md:text-4xl text-black mb-2 cursor-pointer hover:scale-110 transition-transform duration-300">∞</p>
                <p className="font-sans text-xs tracking-[0.2em] uppercase text-black/70 cursor-pointer hover:scale-105 transition-transform duration-300">
                  Comfort
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Visual Element */}
          <motion.div
            className="order-1 lg:order-2 relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          >
            {/* Abstract geometric composition - Arctic style */}
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Main circle */}
              <motion.div
                className="absolute inset-8 rounded-full border border-white/40"
                animate={{
                  scale: [1, 1.02, 1],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />

              {/* Inner elements */}
              <motion.div
                className="absolute inset-16 rounded-full bg-white/20"
                animate={{
                  opacity: [0.2, 0.5, 0.2],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />

              {/* Center accent */}
              <motion.div
                className="absolute inset-24 rounded-full bg-gradient-to-br from-white/20 to-transparent"
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />

              {/* Floating elements */}
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className={`absolute w-2 h-2 rounded-full bg-white/70`}
                  style={{
                    top: `${20 + i * 20}%`,
                    left: `${30 + (i % 2) * 40}%`,
                  }}
                  animate={{
                    y: [0, -10, 0],
                    opacity: [0.4, 0.9, 0.4],
                  }}
                  transition={{
                    duration: 3 + i,
                    repeat: Infinity,
                    delay: i * 0.5,
                    ease: 'easeInOut',
                  }}
                />
              ))}

              {/* Decorative lines */}
              <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-white/20 to-transparent" />
              <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;