import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

const PETAL_COLORS = ['#F472B6', '#34D399', '#FBBF24', '#FB7185', '#6EE7B7'];

export const PetalFall: React.FC = () => {
  const reducedMotion = useReducedMotion();

  const petals = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(i * 17 + 4) % 96}%`,
        size: 10 + (i % 4) * 3,
        duration: 8 + (i % 5) * 1.8,
        delay: (i % 6) * 0.75,
        drift: i % 2 === 0 ? 36 + (i % 3) * 14 : -(34 + (i % 3) * 14),
        rotateEnd: i % 2 === 0 ? 320 : -300,
        color: PETAL_COLORS[i % PETAL_COLORS.length],
        opacity: 0.45 + (i % 3) * 0.14,
      })),
    []
  );

  if (reducedMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      aria-hidden="true"
    >
      {petals.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -40, x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: ['0vh', '108vh'],
            x: [0, p.drift, p.drift * 0.35],
            rotate: [0, p.rotateEnd],
            opacity: [0, p.opacity, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: p.left,
            top: -24,
            width: p.size,
            height: p.size * 1.35,
          }}
        >
          {/* Delicate rose petal SVG */}
          <svg
            viewBox="0 0 20 28"
            fill="none"
            className="h-full w-full drop-shadow-[0_2px_4px_rgba(58,11,24,0.18)]"
          >
            <path
              d="M10 1C15.5 4.5 19 11.5 17 19C15.5 24 12.5 26.5 10 27C7.5 26.5 4.5 24 3 19C1 11.5 4.5 4.5 10 1Z"
              fill={p.color}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};
