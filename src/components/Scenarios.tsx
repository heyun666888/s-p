import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Scenarios = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const scenarios = [
    {
      id: 'living',
      title: 'Living Room',
      description: 'The centerpiece of your space. Modular designs that fit any floor plan, creating a warm spot for family time.',
      image: '/imgs/88bc2b953785d7f5c68a6335ebfe7252.jpg',
      accent: '#5A8AAD',
    },
    {
      id: 'study',
      title: 'Reading Nook',
      description: 'The perfect spot for your favorite chair. Get lost in a book and enjoy some me-time in total comfort.',
      image: '/imgs/15598448026209d69ab6255cc6af7d96.jpg',
      accent: '#A8C5D9',
    },
    {
      id: 'bedroom',
      title: 'Bedroom',
      description: 'Extend your relaxation space. Morning coffee, evening wind-down—this is where good days start and end.',
      image: '/imgs/e589c36f93f15273bedfe040f290c678.jpg',
      accent: '#C9A87C',
    },
  ];

  return (
    <section
      id="scenarios"
      ref={ref}
      className="relative py-16 md:py-24 bg-brand-midnight/70 backdrop-blur-sm"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs tracking-[0.4em] uppercase text-white mb-2 cursor-pointer hover:scale-105 transition-transform duration-300" style={{ textShadow: '0 2px 15px rgba(0,0,0,0.6), 0 0 20px rgba(255,255,255,0.3)' }}>
            Find Your Spot
          </p>
          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-light text-white mb-2 cursor-pointer hover:scale-105 transition-transform duration-300" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.5), 0 0 20px rgba(255,255,255,0.3)' }}>
            Where It Goes
          </h2>
          <div className="w-10 h-px bg-white/40 mx-auto" />
        </motion.div>

        {/* Scenarios Grid */}
        <div className="grid md:grid-cols-3 gap-4">
          {scenarios.map((scenario, index) => (
            <motion.div
              key={scenario.id}
              className="group relative"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{
                duration: 0.8,
                delay: 0.2 + index * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden shadow-lg" style={{ height: '280px' }}>
                {/* Background Image */}
                <motion.div
                  className="absolute inset-0"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.8 }}
                >
                  <img
                    src={scenario.image}
                    alt={scenario.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="280"%3E%3Crect fill="%23E8EEF2" width="400" height="280"/%3E%3C/svg%3E';
                    }}
                  />
                </motion.div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-midnight/80 via-brand-midnight/40 to-transparent" />

                {/* Accent Line */}
                <motion.div
                  className="absolute top-0 left-0 w-px h-full"
                  style={{ backgroundColor: scenario.accent }}
                  initial={{ scaleY: 0 }}
                  animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
                  transition={{ duration: 1, delay: 0.4 + index * 0.15 }}
                />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  {/* Number */}
                  <motion.p
                    className="font-mono text-3xl font-light mb-1 cursor-pointer hover:scale-110 transition-transform duration-300"
                    style={{ color: scenario.accent, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 + index * 0.15 }}
                  >
                    0{index + 1}
                  </motion.p>

                  {/* Title */}
                  <h3 className="font-serif text-base md:text-lg text-brand-snow mb-1 cursor-pointer hover:scale-105 transition-transform duration-300" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5), 0 0 15px rgba(255,255,255,0.2)' }}>
                    {scenario.title}
                  </h3>

                  {/* Description */}
                  <motion.p
                    className="font-sans text-xs text-brand-snow/80 leading-relaxed cursor-pointer hover:scale-105 transition-transform duration-300"
                    style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5), 0 0 15px rgba(255,255,255,0.2)' }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ duration: 0.6, delay: 0.8 + index * 0.15 }}
                  >
                    {scenario.description}
                  </motion.p>

                  {/* Hover Indicator */}
                  <motion.div
                    className="mt-3 flex items-center gap-2"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.6, delay: 1 + index * 0.15 }}
                  >
                    <span
                      className="font-sans text-xs tracking-[0.2em] uppercase cursor-pointer hover:scale-105 transition-transform duration-300"
                      style={{ color: scenario.accent, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}
                    >
                      Explore
                    </span>
                    <motion.svg
                      width="20"
                      height="10"
                      viewBox="0 0 24 12"
                      fill="none"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <path
                        d="M0 6H22M22 6L17 1M22 6L17 11"
                        stroke={scenario.accent}
                        strokeWidth="1"
                      />
                    </motion.svg>
                  </motion.div>
                </div>

                {/* Border */}
                <div className="absolute inset-0 border border-brand-glacier/0 group-hover:border-brand-glacier/50 transition-colors duration-700" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Breathing Space Indicator */}
      <motion.div
        className="mt-8 text-center"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <p className="font-serif text-base italic text-white/60 cursor-pointer hover:scale-105 transition-transform duration-300" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5), 0 0 20px rgba(255,255,255,0.2)' }}>
          "Home is where you can truly relax"
        </p>
      </motion.div>
    </section>
  );
};

export default Scenarios;