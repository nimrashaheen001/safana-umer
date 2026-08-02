import { motion } from 'framer-motion';
import { HALLMARKS, IMAGES } from '../data.js';
import { fadeUp } from '../utils.js';

export default function Story() {
  return (
    <section className="story" id="story">
      <div className="wrap">
        <motion.div className="story-image" {...fadeUp(0)}>
          <img
            src={IMAGES.reclined}
            alt="Bride resting in gold-embroidered bridal wear beside a lit lantern"
          />
        </motion.div>

        <div>
          <motion.p className="eyebrow" {...fadeUp(0.1)}>Our Philosophy</motion.p>

          <motion.h2 className="story-heading" {...fadeUp(0.18)}>
            The art of the <span className="accent">unveiling</span>
          </motion.h2>

          <motion.p className="story-copy" {...fadeUp(0.26)}>
            A bridal look is not applied — it is revealed, the way a mirror catches light only when
            it is tilted just so. Safana Umer builds each face slowly, in conversation with your
            jewellery, your outfit, and the particular way you hold your chin when you are happy.
            Nothing here is templated to a season&apos;s trend; it is fitted to one bride, once.
          </motion.p>

          <div className="hallmarks">
            {HALLMARKS.map((h, i) => (
              <motion.div key={h.t} className="hallmark" {...fadeUp(0.3 + i * 0.08)}>
                <div className="hallmark-rule" />
                <div>
                  <div className="hallmark-title">{h.t}</div>
                  <div className="hallmark-text">{h.d}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
