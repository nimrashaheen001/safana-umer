import { motion, useMotionValue, useSpring } from 'framer-motion';
import { GALLERY } from '../data.js';
import { EASE, fadeUp } from '../utils.js';

function GalleryItem({ g, i, setLightbox }) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 200, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 200, damping: 20 });

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 14);
    rotateX.set(py * -14);
  };

  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      className={'g-item ' + g.cls}
      style={{ rotateX: springX, rotateY: springY, transformPerspective: 800 }}
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={() => setLightbox(g)}
    >
      <img src={g.src} alt={g.t} loading="lazy" />
      <div className="g-caption">
        <div className="t">{g.t}</div>
        <div className="s">{g.s}</div>
      </div>
    </motion.div>
  );
}

export default function Gallery({ setLightbox }) {
  return (
    <section className="gallery" id="atelier">
      <div className="wrap">
        <div className="section-head">
          <motion.p className="eyebrow" {...fadeUp(0)}>The Atelier</motion.p>
          <motion.h2 {...fadeUp(0.08)}>Moments, unposed</motion.h2>
        </div>

        <div className="gallery-grid">
          {GALLERY.map((g, i) => (
            <GalleryItem key={g.t} g={g} i={i} setLightbox={setLightbox} />
          ))}
        </div>
      </div>
    </section>
  );
}
