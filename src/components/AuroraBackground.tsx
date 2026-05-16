import { motion } from 'framer-motion';

const AuroraBackground = () => {
  // Fixed background - no parallax
  const fixedStyle = {
    transform: 'translateY(0)',
    willChange: 'transform',
  };

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      {/* Nordic Aurora with Mountains Background */}
      <motion.div
        className="absolute inset-0"
        style={fixedStyle}
      >
        {/* Main Background Image - User's Aurora Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/imgs/aurora-mountain.jpg')`,
            filter: 'brightness(0.75) contrast(1.1) saturate(1.05)',
          }}
        />

        {/* Dark Overlay for content readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-brand-ice/85" />
      </motion.div>

      {/* Bottom transition gradient - smooth blend to white sections */}
      <div className="absolute bottom-0 left-0 right-0 h-[40vh] bg-gradient-to-t from-brand-ice to-transparent pointer-events-none" />
    </div>
  );
};

export default AuroraBackground;