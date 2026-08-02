import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { IMAGES } from '../data.js';
import { EASE } from '../utils.js';

// Each product image: its starting spot + 3D tilt in the clustered still-life,
// and the direction it flies off toward once the visitor clicks. Positions are
// in px (cluster) / vw-vh (flight) so it scales sensibly across screen sizes.
const PRODUCTS = [
  {
    src: IMAGES.productLipMascaraCompact,
    alt: 'Lipstick, mascara wand and pressed powder compact',
    width: 180,
    start: { x: -70, y: -10, rotate: -6, rotateX: 12, rotateY: -22 },
    fly: { x: '-62vw', y: '-48vh', rotate: -70, z: -260 },
    delay: 0,
  },
  {
    src: IMAGES.productRedLipstick,
    alt: 'Open red lipstick, angled',
    width: 150,
    start: { x: 90, y: -70, rotate: 10, rotateX: -14, rotateY: 26 },
    fly: { x: '60vw', y: '-54vh', rotate: 85, z: -230 },
    delay: 0.04,
  },
  {
    src: IMAGES.productSet,
    alt: 'Foundation, concealer, powder compact and brush set',
    width: 220,
    start: { x: 60, y: 60, rotate: -4, rotateX: 16, rotateY: 20 },
    fly: { x: '64vw', y: '52vh', rotate: -60, z: -300 },
    delay: 0.08,
  },
  {
    src: IMAGES.productGoldCompact,
    alt: 'Open compact of shimmering bronzer',
    width: 150,
    start: { x: -90, y: 80, rotate: 8, rotateX: -12, rotateY: -24 },
    fly: { x: '-60vw', y: '55vh', rotate: 65, z: -250 },
    delay: 0.12,
  },
];

// Phases:
//   'hold'    → products sit clustered together in 3D (tilted, perspective),
//               gently rocking, waiting for a click
//   'explode' → each product snaps outward fast and off-frame in 3D, while
//               the frosted backdrop clears to reveal the site behind
//   'gone'    → overlay removed, site fully revealed
export default function IntroLoader({ onDone }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState('hold');

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  function finish() {
    setPhase('gone');
    document.body.style.overflow = '';
    onDone && onDone();
  }

  function trigger() {
    if (phase !== 'hold') return;
    if (reduce) {
      finish();
      return;
    }
    setPhase('explode');
    setTimeout(finish, 950);
  }

  function skipEntirely(e) {
    e.stopPropagation();
    finish();
  }

  if (phase === 'gone') return null;

  return (
    <motion.div className="intro-loader" exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
      {/* Frosted "shadow" of the site sitting underneath — clears as products fly apart */}
      <motion.div
        className="intro-backdrop"
        animate={{
          backdropFilter: phase === 'explode' ? 'blur(0px)' : 'blur(34px)',
          opacity: phase === 'explode' ? 0 : 1,
        }}
        transition={{ duration: 1.1, ease: EASE }}
      />

      <div
        className="intro-clickzone"
        role="button"
        tabIndex={0}
        aria-label="Enter the Safana Umer atelier"
        onClick={trigger}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') trigger();
        }}
      >
        <div className="intro-cluster">
          {PRODUCTS.map((p, i) => (
            <motion.img
              key={i}
              src={p.src}
              alt={p.alt}
              className="intro-product"
              style={{
                width: p.width,
                marginLeft: -p.width / 2,
                marginTop: -p.width / 2,
                transformPerspective: 900,
              }}
              initial={{
                x: p.start.x,
                y: p.start.y,
                rotate: p.start.rotate,
                rotateX: p.start.rotateX,
                rotateY: p.start.rotateY,
                opacity: 0,
                scale: 0.7,
              }}
              animate={
                phase === 'hold'
                  ? {
                      x: [p.start.x, p.start.x + 6, p.start.x],
                      y: [p.start.y, p.start.y - 8, p.start.y],
                      rotate: p.start.rotate,
                      rotateX: [p.start.rotateX, p.start.rotateX - 8, p.start.rotateX],
                      rotateY: [p.start.rotateY, p.start.rotateY + 12, p.start.rotateY],
                      opacity: 1,
                      scale: 1,
                    }
                  : {
                      x: p.fly.x,
                      y: p.fly.y,
                      z: p.fly.z,
                      rotate: p.fly.rotate,
                      rotateX: 0,
                      rotateY: 0,
                      opacity: 0,
                      scale: 0.5,
                    }
              }
              transition={
                phase === 'hold'
                  ? {
                      opacity: { duration: 0.6, delay: 0.1 + i * 0.08 },
                      scale: { duration: 0.6, delay: 0.1 + i * 0.08, ease: EASE },
                      x: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 + i * 0.25 },
                      y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 + i * 0.25 },
                      rotateX: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 + i * 0.25 },
                      rotateY: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 + i * 0.25 },
                    }
                  : {
                      duration: 0.75,
                      delay: p.delay,
                      ease: [0.2, 0, 0.3, 1],
                    }
              }
            />
          ))}
        </div>

        <motion.div
          className="intro-caption"
          animate={{ opacity: phase === 'hold' ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <span className="eyebrow">Safana Umer</span>
          <motion.div
            className="intro-caption-sub"
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            Click to begin
          </motion.div>
        </motion.div>
      </div>

      <button className="intro-skip" onClick={skipEntirely}>Skip</button>
    </motion.div>
  );
}
