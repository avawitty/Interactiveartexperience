import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface ChromaticButtonProps {
  children: ReactNode;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
}

export default function ChromaticButton({ children, onClick, className = '', style = {}, disabled = false }: ChromaticButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`relative overflow-hidden ${className}`}
      style={style}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
    >
      {/* Content */}
      <span className="relative z-10">{children}</span>

      {/* Chromatic Aberration Layer - Red */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'rgba(255, 0, 0, 0.15)',
          mixBlendMode: 'screen',
          opacity: 0,
        }}
        whileHover={{
          opacity: [0, 1, 0],
          x: [-2, 2, -2],
        }}
        transition={{
          duration: 0.3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Chromatic Aberration Layer - Cyan */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'rgba(0, 255, 255, 0.15)',
          mixBlendMode: 'screen',
          opacity: 0,
        }}
        whileHover={{
          opacity: [0, 1, 0],
          x: [2, -2, 2],
        }}
        transition={{
          duration: 0.3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.15,
        }}
      />

      {/* Glass Reflection */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, transparent 50%, rgba(255, 255, 255, 0.1) 100%)',
          opacity: 0,
        }}
        whileHover={{
          opacity: [0, 0.5, 0],
          x: ['-100%', '100%'],
        }}
        transition={{
          duration: 0.6,
          ease: "easeInOut"
        }}
      />
    </motion.button>
  );
}
