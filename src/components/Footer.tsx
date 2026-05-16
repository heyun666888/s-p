import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'Instagram',
      href: '#',
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="18" cy="6" r="1" fill="currentColor" />
        </svg>
      ),
    },
    {
      name: 'Twitter',
      href: '#',
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 4l11.5 16h4.5L8.5 4H4z" />
          <path d="M4 20l7-9.5M20 4l-7 9.5" />
        </svg>
      ),
    },
    {
      name: 'Pinterest',
      href: '#',
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v12M8 14c0-2 2-4 4-4s4 2 4 4-2 4-4 6" />
        </svg>
      ),
    },
  ];

  const footerLinks = [
    {
      title: 'Shop',
      links: [
        { name: 'Armchairs', href: '#products' },
        { name: 'Sectionals', href: '#products' },
        { name: 'New Arrivals', href: '#' },
        { name: 'Best Sellers', href: '#' },
      ],
    },
    {
      title: 'About',
      links: [
        { name: 'Our Story', href: '#philosophy' },
        { name: 'Our Design', href: '#philosophy' },
        { name: 'Technology', href: '#technology' },
        { name: 'Journal', href: '#' },
      ],
    },
    {
      title: 'Support',
      links: [
        { name: 'Shipping Info', href: '#' },
        { name: 'Returns', href: '#' },
        { name: 'Care Guide', href: '#details' },
        { name: 'FAQ', href: '#' },
      ],
    },
  ];

  return (
    <footer className="relative bg-brand-midnight/70 backdrop-blur-sm py-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-16 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-serif text-3xl tracking-widest text-white mb-6 inline-block"
              whileHover={{ scale: 1.02 }}
            >
              ULTI ONE
            </motion.a>
            <p className="font-sans text-sm text-white/80 leading-relaxed mb-8 max-w-sm">
              We're all about blending Scandinavian minimalism with Japanese wabi-sabi vibes.
              Creating spaces that breathe—because home should feel like a hug.
            </p>

            {/* Social Links */}
            <div className="flex gap-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  className="text-white/70 hover:text-white transition-colors duration-300"
                  whileHover={{ y: -3 }}
                  title={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((column) => (
            <div key={column.title}>
              <h4 className="font-mono text-xs tracking-[0.3em] uppercase text-white/70 mb-6">
                {column.title}
              </h4>
              <ul className="space-y-4">
                {column.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="font-sans text-sm text-white/80 hover:text-white transition-colors duration-300"
                      onClick={(e) => {
                        if (link.href.startsWith('#')) {
                          e.preventDefault();
                          const element = document.querySelector(link.href);
                          if (element) {
                            element.scrollIntoView({ behavior: 'smooth' });
                          }
                        }
                      }}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="font-sans text-xs text-white/60">
              © {currentYear} ULTI ONE. Made with care.
            </p>

            {/* Legal Links */}
            <div className="flex gap-8">
              <a href="#" className="font-sans text-xs text-white/60 hover:text-white transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="font-sans text-xs text-white/60 hover:text-white transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="font-sans text-xs text-white/60 hover:text-white transition-colors duration-300">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {/* Floating Logo */}
      <motion.div
        className="absolute bottom-8 right-8 opacity-[0.03] pointer-events-none"
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <span className="font-serif text-9xl tracking-widest text-white">
          U
        </span>
      </motion.div>
    </footer>
  );
};

export default Footer;