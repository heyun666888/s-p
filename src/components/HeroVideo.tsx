import { motion } from 'framer-motion';

const HeroVideo = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Content Layer */}
      <div className="absolute inset-0">
        {/* Subtle dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-transparent" />

        {/* Floating aurora particles */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute w-2 h-2 rounded-full bg-green-400/40"
            style={{ top: '15%', left: '20%' }}
            animate={{
              y: [0, -40, 0],
              x: [0, 20, 0],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute w-3 h-3 rounded-full bg-purple-400/30"
            style={{ top: '25%', right: '25%' }}
            animate={{
              y: [0, -30, 0],
              x: [0, -15, 0],
              opacity: [0.25, 0.6, 0.25],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 3,
            }}
          />
          <motion.div
            className="absolute w-2 h-2 rounded-full bg-cyan-400/35"
            style={{ top: '35%', left: '40%' }}
            animate={{
              y: [0, -35, 0],
              opacity: [0.35, 0.7, 0.35],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 5,
            }}
          />
          <motion.div
            className="absolute w-1.5 h-1.5 rounded-full bg-green-300/50"
            style={{ top: '45%', right: '35%' }}
            animate={{
              y: [0, -25, 0],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 2,
            }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
        {/* Main Title */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
        >
          {/* Subtitle */}
          <motion.p
            className="font-sans text-xs md:text-sm tracking-[0.5em] uppercase text-white/80 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Premium Compressed Sofas
          </motion.p>

          {/* Main Brand Name - WHITE with shadow for visibility */}
          <motion.h1
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-light tracking-[0.15em] text-white mb-6"
            style={{
              textShadow: '0 2px 20px rgba(0,0,0,0.5), 0 4px 40px rgba(0,0,0,0.3)',
            }}
            initial={{ opacity: 0, y: 40, letterSpacing: '0.5em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '0.15em' }}
            transition={{ duration: 1.5, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            ULTI ONE
          </motion.h1>

          {/* Tagline - White for contrast */}
          <motion.p
            className="font-serif text-xl md:text-2xl text-white/90 italic"
            style={{
              textShadow: '0 2px 10px rgba(0,0,0,0.4)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.2 }}
          >
            Pure comfort, inspired by Arctic serenity
          </motion.p>
        </motion.div>

        {/* Breathing Element */}
        <motion.div
          className="absolute bottom-32 flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
        >
          <motion.div
            className="w-px h-16 bg-gradient-to-b from-white/60 to-transparent"
            animate={{
              scaleY: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2.5 }}
      >
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/60">
          Scroll
        </span>
        <motion.div
          className="w-px h-8 bg-white/40"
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
      </motion.div>

      {/* Decorative Corner Elements - Light theme with white borders */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l border-t border-white/30" />
      <div className="absolute top-8 right-8 w-16 h-16 border-r border-t border-white/30" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-l border-b border-white/30" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r border-b border-white/30" />
    </section>
  );
};

export default HeroVideo;