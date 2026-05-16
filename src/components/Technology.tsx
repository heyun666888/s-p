import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Technology = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const steps = [
    {
      number: '01',
      title: 'Smart Compression',
      description: 'German vacuum tech shrinks your sofa to 1/3 its size while keeping it in perfect shape.',
      icon: (
        <svg viewBox="0 0 64 64" className="w-16 h-16">
          <motion.path
            d="M32 8 L32 56 M8 32 L56 32"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 2, delay: 0.5 }}
          />
          <motion.circle
            cx="32"
            cy="32"
            r="20"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          />
          <motion.path
            d="M24 32 L32 24 L40 32 L32 40 Z"
            fill="currentColor"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5, delay: 1.5 }}
          />
        </svg>
      ),
    },
    {
      number: '02',
      title: 'Safe Delivery',
      description: 'Everything comes in one compact box, right to your door. No assembly headaches, minimal damage risk.',
      icon: (
        <svg viewBox="0 0 64 64" className="w-16 h-16">
          <motion.rect
            x="12"
            y="20"
            width="40"
            height="32"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 1, delay: 0.7 }}
          />
          <motion.path
            d="M12 32 L32 24 L52 32 L32 40 Z"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1, delay: 1 }}
          />
          <motion.line
            x1="32"
            y1="40"
            x2="32"
            y2="52"
            stroke="currentColor"
            strokeWidth="1"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 0.5, delay: 1.5 }}
          />
        </svg>
      ),
    },
    {
      number: '03',
      title: 'Instant Recovery',
      description: 'Unbox it and watch it spring back in minutes. No waiting around—just instant comfort.',
      icon: (
        <svg viewBox="0 0 64 64" className="w-16 h-16">
          <motion.circle
            cx="32"
            cy="32"
            r="24"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.5, opacity: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          />
          <motion.path
            d="M20 32 C20 24 26 20 32 20 C38 20 44 24 44 32"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
          />
          <motion.path
            d="M20 32 C20 40 26 44 32 44 C38 44 44 40 44 32"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5, delay: 1.5 }}
          />
          <motion.circle
            cx="32"
            cy="32"
            r="4"
            fill="currentColor"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.5, delay: 1.8 }}
          />
        </svg>
      ),
    },
  ];

  const specs = [
    { label: 'Compression', value: '3:1' },
    { label: 'Recovery Time', value: '5 min' },
    { label: 'Size Reduction', value: '67%' },
    { label: 'Eco Materials', value: '100%' },
  ];

  return (
    <section
      id="technology"
      ref={ref}
      className="relative py-16 md:py-24 px-6 lg:px-12 bg-brand-midnight/70 backdrop-blur-sm overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(45deg, #5A8AAD 1px, transparent 1px),
            linear-gradient(-45deg, #5A8AAD 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }} />
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Section Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs tracking-[0.4em] uppercase text-white mb-2 cursor-pointer hover:scale-105 transition-transform duration-300" style={{ textShadow: '0 2px 15px rgba(0,0,0,0.6), 0 0 20px rgba(255,255,255,0.3)' }}>
            The Innovation
          </p>
          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-light text-white mb-2 cursor-pointer hover:scale-105 transition-transform duration-300" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.5), 0 0 20px rgba(255,255,255,0.3)' }}>
            Compression Tech
          </h2>
          <p className="font-sans text-xs text-white/90 max-w-2xl mx-auto cursor-pointer hover:scale-105 transition-transform duration-300" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5), 0 0 20px rgba(255,255,255,0.3)' }}>
            Revolutionary compression technology for easy shipping and instant comfort.
          </p>
          <div className="w-10 h-px bg-white/40 mx-auto mt-3" />
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              className="relative text-center py-4 cursor-pointer hover:bg-white/5 rounded-lg transition-colors duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-gradient-to-r from-white/30 to-transparent" />
              )}

              {/* Icon */}
              <div className="relative z-10 mb-2 mx-auto">
                <div className="w-10 h-10 mx-auto flex items-center justify-center text-white" style={{ filter: 'drop-shadow(0 2px 8px rgba(255,255,255,0.3))' }}>
                  {step.icon}
                </div>
              </div>

              {/* Number */}
              <p className="font-mono text-2xl font-light text-white/60 mb-1 cursor-pointer hover:scale-110 transition-transform duration-300" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5), 0 0 15px rgba(255,255,255,0.2)' }}>
                {step.number}
              </p>

              {/* Title */}
              <h3 className="font-serif text-base md:text-lg text-white mb-1 cursor-pointer hover:scale-105 transition-transform duration-300" style={{ textShadow: '0 3px 15px rgba(0,0,0,0.5), 0 0 20px rgba(255,255,255,0.3)' }}>
                {step.title}
              </h3>

              {/* Description */}
              <p className="font-sans text-xs text-white/80 leading-relaxed max-w-xs mx-auto cursor-pointer hover:scale-105 transition-transform duration-300" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5), 0 0 15px rgba(255,255,255,0.2)' }}>
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Specs Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {specs.map((spec, index) => (
            <motion.div
              key={spec.label}
              className="text-center p-2 md:p-3 border border-white/30 hover:border-white/50 transition-colors duration-500 bg-white/10 backdrop-blur-sm cursor-pointer hover:bg-white/20"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
            >
              <p className="font-mono text-lg md:text-xl text-white mb-0 cursor-pointer hover:scale-110 transition-transform duration-300" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5), 0 0 20px rgba(255,255,255,0.4)' }}>
                {spec.value}
              </p>
              <p className="font-sans text-[10px] md:text-xs tracking-[0.05em] uppercase text-white/70 leading-tight cursor-pointer hover:scale-105 transition-transform duration-300" style={{ textShadow: '0 1px 5px rgba(0,0,0,0.5), 0 0 10px rgba(255,255,255,0.2)' }}>
                {spec.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </section>
  );
};

export default Technology;