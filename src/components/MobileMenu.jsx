import { AnimatePresence, motion } from 'framer-motion';
import { NAV_LINKS } from '../data.js';
import { EASE } from '../utils.js';

export default function MobileMenu({ open, setOpen }) {
  const links = [...NAV_LINKS, { href: '#book', label: 'Book' }];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="mobile-menu"
          initial={{ opacity: 0, clipPath: 'circle(0% at 100% 0%)' }}
          animate={{ opacity: 1, clipPath: 'circle(150% at 100% 0%)' }}
          exit={{ opacity: 0, clipPath: 'circle(0% at 100% 0%)' }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {links.map((l, i) => (
            <motion.a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.07, duration: 0.5, ease: EASE }}
            >
              {l.label}
            </motion.a>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
