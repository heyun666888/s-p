import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', message: '' });

    // Reset after 5 seconds
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-32 md:py-48 lg:py-64 px-6 lg:px-12 bg-brand-midnight/70 backdrop-blur-sm"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs tracking-[0.4em] uppercase text-white mb-6" style={{ textShadow: '0 2px 15px rgba(0,0,0,0.6)' }}>
            Get in Touch
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>
            Let's Talk
          </h2>
          <p className="font-sans text-base md:text-lg text-white/80 max-w-xl mx-auto" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
            We're all about blending Scandinavian minimalism with Japanese wabi-sabi vibes. Creating spaces that breathe—because home should feel like a hug.
          </p>
          <div className="w-16 h-px bg-white/40 mx-auto mt-8" />
        </motion.div>

        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="space-y-8"
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Name & Email Row */}
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <label className="block font-mono text-xs tracking-[0.2em] uppercase text-white/70 mb-4">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="input-field"
                placeholder="What's your name?"
              />
            </div>
            <div>
              <label className="block font-mono text-xs tracking-[0.2em] uppercase text-white/70 mb-4">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="input-field"
                placeholder="Your email address"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block font-mono text-xs tracking-[0.2em] uppercase text-white/70 mb-4">
              Phone
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="input-field"
              placeholder="Phone number (optional)"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block font-mono text-xs tracking-[0.2em] uppercase text-white/70 mb-4">
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              className="input-field resize-none"
              placeholder="Tell us what you're looking for or any questions you have"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <motion.button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full md:w-auto relative overflow-hidden"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <AnimatePresence mode="wait">
                {isSubmitting ? (
                  <motion.span
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center justify-center gap-2"
                  >
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Sending...
                  </motion.span>
                ) : submitted ? (
                  <motion.span
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center justify-center gap-2"
                  >
                    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Sent!
                  </motion.span>
                ) : (
                  <motion.span
                    key="default"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    Send Message
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </motion.form>

        {/* Contact Info */}
        <motion.div
          className="mt-24 grid md:grid-cols-3 gap-12 text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-white/70 mb-4">
              Email
            </p>
            <p className="font-sans text-white">
              hello@ultione.com
            </p>
          </div>
          <div>
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-white/70 mb-4">
              Phone
            </p>
            <p className="font-sans text-white">
              1-800-ULTI-ONE
            </p>
          </div>
          <div>
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-white/70 mb-4">
              Hours
            </p>
            <p className="font-sans text-white">
              Mon-Fri: 9am - 6pm EST
            </p>
          </div>
        </motion.div>
      </div>

      {/* Background Decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]">
          <motion.div
            className="absolute inset-0 border border-brand-frost/10 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute inset-16 border border-brand-frost/5 rounded-full"
            animate={{ rotate: -360 }}
            transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      </div>
    </section>
  );
};

export default Contact;