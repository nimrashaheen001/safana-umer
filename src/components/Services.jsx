import { motion } from 'framer-motion';
import { SERVICES } from '../data.js';
import { EASE, fadeUp } from '../utils.js';

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="section-head">
          <motion.p className="eyebrow" {...fadeUp(0)}>The Repertoire</motion.p>
          <motion.h2 {...fadeUp(0.08)}>Four disciplines, one sitting</motion.h2>
          <motion.p {...fadeUp(0.14)}>
            Every booking moves through the same unhurried sequence — so your wedding morning is
            the calmest part of your wedding, not the most rushed.
          </motion.p>
        </div>

        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.n}
              className="service-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
              whileHover={{ y: -6 }}
            >
              <div className="service-num">{s.n}</div>
              <div>
                <div className="service-title">{s.title}</div>
                <div className="service-text">{s.text}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
