import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { IMAGES } from '../data.js';

export default function FaceFocus() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 1.55]);
  const vignette = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.55, 0.88]);

  const cap1 = useTransform(scrollYProgress, [0, 0.15, 0.32, 0.42], [0, 1, 1, 0]);
  const cap2 = useTransform(scrollYProgress, [0.38, 0.48, 0.65, 0.75], [0, 1, 1, 0]);
  const cap3 = useTransform(scrollYProgress, [0.72, 0.85, 1], [0, 1, 1]);

  return (
    <section className="face-focus-wrap" ref={ref}>
      <div className="face-focus-sticky">
        <motion.img
          className="face-focus-img"
          src={IMAGES.veiledLight}
          alt="Close portrait of the bride's face, gold jewellery catching candlelight"
          style={{ scale }}
        />
        <motion.div className="face-focus-vignette" style={{ opacity: vignette }} />

        <div className="face-focus-eyebrow">
          <span className="eyebrow">The Focus</span>
        </div>

        <motion.p className="face-focus-caption" style={{ opacity: cap1 }}>
          The eyes, kohl-lined, catch the light first.
        </motion.p>
        <motion.p className="face-focus-caption" style={{ opacity: cap2 }}>
          Every stone is set to sit exactly where it was measured.
        </motion.p>
        <motion.p className="face-focus-caption" style={{ opacity: cap3 }}>
          This is the face you will wear on your wedding morning.
        </motion.p>
      </div>
    </section>
  );
}
