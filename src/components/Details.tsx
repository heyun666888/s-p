import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Details = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const materials = [
    {
      title: 'Wide-Wale Corduroy',
      description: "Premium corduroy fabric that's soft to touch, breathable, and built to last through everyday use.",
      icon: (
        <svg viewBox="0 0 48 48" className="w-12 h-12">
          <path
            d="M4 12 L44 12 M4 18 L44 18 M4 24 L44 24 M4 30 L44 30 M4 36 L44 36"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      title: 'High-Resilience Foam',
      description: "45D high-density foam that bounces back. No sinking, no flattening—just lasting support.",
      icon: (
        <svg viewBox="0 0 48 48" className="w-12 h-12">
          <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="2" fill="none" />
          <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="2" fill="none" />
          <circle cx="24" cy="24" r="2" fill="currentColor" />
        </svg>
      ),
    },
    {
      title: 'Solid Wood Frame',
      description: "FSC-certified hardwood that keeps its shape for 20+ years. Strong, sustainable, reliable.",
      icon: (
        <svg viewBox="0 0 48 48" className="w-12 h-12">
          <rect x="8" y="16" width="32" height="20" stroke="currentColor" strokeWidth="2" fill="none" />
          <line x1="8" y1="26" x2="40" y2="26" stroke="currentColor" strokeWidth="1" />
        </svg>
      ),
    },
    {
      title: 'Precision Stitching',
      description: "Craftsman-level sewing where every stitch counts. Clean edges that hold up year after year.",
      icon: (
        <svg viewBox="0 0 48 48" className="w-12 h-12">
          <path
            d="M12 36 L36 12 M12 12 L36 36 M24 12 L24 36 M12 24 L36 24"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="details"
      ref={ref}
      className="relative py-32 md:py-48 lg:py-64 px-6 lg:px-12 bg-brand-midnight/70 backdrop-blur-sm"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs tracking-[0.4em] uppercase text-white mb-6 cursor-pointer hover:scale-105 transition-transform duration-300" style={{ textShadow: '0 2px 15px rgba(0,0,0,0.6), 0 0 20px rgba(255,255,255,0.3)' }}>
            Built to Last
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6 cursor-pointer hover:scale-105 transition-transform duration-300" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.5), 0 0 20px rgba(255,255,255,0.3)' }}>
            Craftsmanship
          </h2>
          <div className="w-16 h-px bg-white/40 mx-auto" />
        </motion.div>

        {/* Materials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {materials.map((material, index) => (
            <motion.div
              key={material.title}
              className="group text-center p-8 border border-brand-glacier/30 hover:border-brand-arctic/50 transition-colors duration-500 bg-brand-snow/50"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{
                duration: 1,
                delay: 0.2 + index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -5 }}
            >
              {/* Icon */}
              <div className="mb-6 mx-auto text-white group-hover:text-white/80 transition-colors duration-500" style={{ filter: 'drop-shadow(0 2px 8px rgba(255,255,255,0.3))' }}>
                {material.icon}
              </div>

              {/* Title */}
              <h3 className="font-serif text-xl text-white mb-4 cursor-pointer hover:scale-105 transition-transform duration-300" style={{ textShadow: '0 3px 15px rgba(0,0,0,0.5), 0 0 15px rgba(255,255,255,0.2)' }}>
                {material.title}
              </h3>

              {/* Description */}
              <p className="font-sans text-sm text-white/80 leading-relaxed cursor-pointer hover:scale-105 transition-transform duration-300" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5), 0 0 15px rgba(255,255,255,0.2)' }}>
                {material.description}
              </p>
            </motion.div>
          ))}
        </div>

        
        {/* Care Instructions */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h3 className="font-serif text-2xl md:text-3xl text-white mb-8 cursor-pointer hover:scale-105 transition-transform duration-300" style={{ textShadow: '0 3px 15px rgba(0,0,0,0.5), 0 0 20px rgba(255,255,255,0.3)' }}>
            Care Instructions
          </h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="p-6 border border-white/30 bg-white/10 backdrop-blur-sm cursor-pointer hover:bg-white/20 transition-colors duration-500">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-white mb-2 cursor-pointer hover:scale-105 transition-transform duration-300" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5), 0 0 15px rgba(255,255,255,0.2)' }}>
                Cleaning
              </p>
              <p className="font-sans text-sm text-white/80 cursor-pointer hover:scale-105 transition-transform duration-300" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5), 0 0 15px rgba(255,255,255,0.2)' }}>
                Removable covers—dry clean or gentle machine wash
              </p>
            </div>
            <div className="p-6 border border-white/30 bg-white/10 backdrop-blur-sm cursor-pointer hover:bg-white/20 transition-colors duration-500">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-white mb-2 cursor-pointer hover:scale-105 transition-transform duration-300" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5), 0 0 15px rgba(255,255,255,0.2)' }}>
                Watch Out
              </p>
              <p className="font-sans text-sm text-white/80 cursor-pointer hover:scale-105 transition-transform duration-300" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5), 0 0 15px rgba(255,255,255,0.2)' }}>
                Keep away from direct sunlight to prevent fading
              </p>
            </div>
            <div className="p-6 border border-white/30 bg-white/10 backdrop-blur-sm cursor-pointer hover:bg-white/20 transition-colors duration-500">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-white mb-2 cursor-pointer hover:scale-105 transition-transform duration-300" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5), 0 0 15px rgba(255,255,255,0.2)' }}>
                Maintenance
              </p>
              <p className="font-sans text-sm text-white/80 cursor-pointer hover:scale-105 transition-transform duration-300" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5), 0 0 15px rgba(255,255,255,0.2)' }}>
                Rotate cushions regularly for even wear
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Details;