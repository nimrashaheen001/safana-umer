import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TESTIMONIALS } from '../data.js';
import { EASE, fadeUp } from '../utils.js';

export default function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % TESTIMONIALS.length), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="testimonials" id="words">
      <div className="wrap">
        <motion.p className="eyebrow" {...fadeUp(0)}>In Their Words</motion.p>

        <div className="quote-wrap">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <p className="quote-text">&ldquo;{TESTIMONIALS[i].q}&rdquo;</p>
              <p className="quote-name">{TESTIMONIALS[i].n}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="quote-dots">
          {TESTIMONIALS.map((_, di) => (
            <button
              key={di}
              className={'dot' + (di === i ? ' active' : '')}
              onClick={() => setI(di)}
              aria-label={'Show testimonial ' + (di + 1)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
