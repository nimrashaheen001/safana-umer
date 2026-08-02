import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { IMAGES } from '../data.js';
import { EASE } from '../utils.js';
import MagneticButton from './MagneticButton.jsx';

const PARTICLES = [
  { top: '14%', left: '8%', size: 5, delay: 0 },
  { top: '30%', left: '42%', size: 3, delay: 1.2 },
  { top: '62%', left: '18%', size: 4, delay: 2.1 },
  { top: '78%', left: '48%', size: 3, delay: 0.6 },
  { top: '20%', left: '58%', size: 4, delay: 1.8 },
];

const titleContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.25 } },
};

const titleLetter = {
  hidden: { y: 40, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: EASE } },
};

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['0%', '22%']);

  const letters = 'Safana Umer'.split('');

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const tiltXs = useSpring(tiltX, { stiffness: 80, damping: 16, mass: 0.6 });
  const tiltYs = useSpring(tiltY, { stiffness: 80, damping: 16, mass: 0.6 });

  useEffect(() => {
    const isFine = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (!isFine || reduce) return;
    const onMove = (e) => {
      const px = e.clientX / window.innerWidth - 0.5;
      const py = e.clientY / window.innerHeight - 0.5;
      tiltY.set(px * 18);
      tiltX.set(py * -18);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [reduce, tiltX, tiltY]);

  const floatAnim = reduce ? { y: 0 } : { y: [0, -14, 0] };
  const floatTransition = reduce
    ? { duration: 0 }
    : { duration: 6, repeat: Infinity, ease: 'easeInOut' };

  return (
    <section className="hero" id="top" ref={ref}>
      {PARTICLES.map((p, i) => (
        <div
          key={i}
          className="particle"
          style={{
            top: p.top,
            left: p.left,
            width: p.size + 'px',
            height: p.size + 'px',
            animationDelay: p.delay + 's',
          }}
        />
      ))}

      <div className="wrap">
        <div>
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Safana Umer &middot; Bridal Atelier, Islamabad
          </motion.p>

          <motion.h1
            className="hero-title"
            variants={titleContainer}
            initial="hidden"
            animate="visible"
          >
            {letters.map((ch, i) => (
              <motion.span key={i} variants={titleLetter} className="letter">
                {ch === ' ' ? '\u00A0' : ch}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            className="hero-tagline"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            Bridal makeup, hairstyling and jewellery styling, composed{' '}
            <em>for the way your day will actually move</em> — not just for how it will photograph.
          </motion.p>

          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            <MagneticButton href="#book" className="btn-gold">Reserve Your Date</MagneticButton>
            <MagneticButton href="#atelier" className="btn-ghost">View the Atelier</MagneticButton>
          </motion.div>
        </div>

        <div className="hero-visual">
          <motion.div
            className="mirror-frame"
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.1, delay: 0.4, ease: EASE }}
            style={{ rotateX: tiltXs, rotateY: tiltYs, transformPerspective: 1000 }}
          >
            <motion.div animate={floatAnim} transition={floatTransition} style={{ width: '100%', height: '100%' }}>
              <motion.img
                src={IMAGES.mirrorGaze}
                alt="Bride glancing into a hand mirror, in bridal jewellery"
                style={{ y }}
              />
              <div className="mirror-glint" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="scroll-cue">
        <span>Scroll</span>
        <div className="line" />
      </div>
    </section>
  );
}
