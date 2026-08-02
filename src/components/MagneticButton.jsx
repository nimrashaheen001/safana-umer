import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * A button/link that gently "pulls" toward the cursor when hovered,
 * and snaps back with a spring when the cursor leaves.
 */
export default function MagneticButton({ href, className, children, strength = 22, onClick }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    setPos({ x: (relX / rect.width) * strength, y: (relY / rect.height) * strength });
  };

  const onMouseLeave = () => setPos({ x: 0, y: 0 });

  return (
    <motion.a
      ref={ref}
      href={href}
      className={className}
      onClick={onClick}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 12, mass: 0.4 }}
      whileTap={{ scale: 0.94 }}
    >
      {children}
    </motion.a>
  );
}
