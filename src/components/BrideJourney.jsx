import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { IMAGES } from '../data.js';
import { fadeUp } from '../utils.js';

const FRAMES = [
  { src: IMAGES.mirrorGaze, t: 'The First Glance' },
  { src: IMAGES.sitar, t: 'The Sitar Bride' },
  { src: IMAGES.reclined, t: 'An Unhurried Hour' },
  { src: IMAGES.veiledLight, t: 'Veiled in Gold Light' },
  { src: IMAGES.necklaceDetail, t: 'Kundan & Emerald' },
];

export default function BrideJourney() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['2%', '-62%']);

  return (
    <section className="journey-wrap" ref={ref}>
      <div className="journey-sticky">
        <div className="journey-heading">
          <motion.p className="eyebrow" {...fadeUp(0)}>The Bride, in Motion</motion.p>
          <motion.h2 {...fadeUp(0.1)}>A morning, told in five frames</motion.h2>
        </div>

        <motion.div className="journey-track" style={{ x }}>
          {FRAMES.map((f) => (
            <div className="journey-item" key={f.t}>
              <img src={f.src} alt={f.t} loading="lazy" />
              <span className="journey-caption">{f.t}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
