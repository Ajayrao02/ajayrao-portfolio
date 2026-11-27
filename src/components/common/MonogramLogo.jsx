import { motion } from 'framer-motion';

export function MonogramLogo({ size = 34, animate = false, className = '' }) {
  const pathVariants = animate
    ? {
        hidden: { pathLength: 0, opacity: 0 },
        visible: (delay) => ({
          pathLength: 1,
          opacity: 1,
          transition: {
            pathLength: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
            opacity: { duration: 0.2, delay },
          },
        }),
      }
    : undefined;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="14"
        fill="var(--bg-secondary)"
        stroke="var(--border-strong)"
        strokeWidth="2"
      />
      {/* Letter A */}
      <motion.path
        d="M14 46L24.5 18H29L33.5 30.5M18 36.5H29.5"
        stroke="var(--text-primary)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={pathVariants}
        initial={animate ? 'hidden' : false}
        animate={animate ? 'visible' : false}
        custom={0.05}
      />
      {/* Letter R in Electric Lime Accent */}
      <motion.path
        d="M36.5 46V18H45C49.4 18 52 20.5 52 24.8C52 28.7 49.6 31.3 45.4 31.8L52 46M36.5 32H44.5"
        stroke="var(--accent)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={pathVariants}
        initial={animate ? 'hidden' : false}
        animate={animate ? 'visible' : false}
        custom={0.22}
      />
    </svg>
  );
}
