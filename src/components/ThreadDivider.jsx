import { motion } from 'framer-motion';

export default function ThreadDivider() {
  return (
    <div className="thread-divider" aria-hidden="true">
      <svg viewBox="0 0 400 24" preserveAspectRatio="none" className="thread-svg">
        <defs>
          <linearGradient id="threadGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(200,162,92,0)" />
            <stop offset="50%" stopColor="rgba(231,205,154,0.9)" />
            <stop offset="100%" stopColor="rgba(200,162,92,0)" />
          </linearGradient>
        </defs>
        <motion.path
          d="M0,12 C100,2 150,22 200,12 C250,2 300,22 400,12"
          fill="none"
          stroke="url(#threadGradient)"
          strokeWidth="1.4"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
    </div>
  );
}
