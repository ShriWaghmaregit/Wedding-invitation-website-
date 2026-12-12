import React from 'react';
import { motion } from 'motion/react';

interface FloralWreathAccentProps {
  className?: string;
}

/**
 * Delicate animated botanical leaf-and-blossom spray accent
 * used to frame couple names with subtle royal floral grace.
 */
export const FloralWreathAccent: React.FC<FloralWreathAccentProps> = ({ className = '' }) => {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`flex items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 220 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-44 sm:w-52 h-8 opacity-90"
      >
        {/* Left vine */}
        <path
          d="M14 18 C46 18, 72 14, 96 17"
          stroke="#C6A266"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path d="M36 16 C42 8, 54 7, 58 14 C50 17, 42 18, 36 16 Z" fill="#96A690" opacity="0.72" />
        <path d="M62 17 C68 24, 79 25, 84 18 C76 15, 68 15, 62 17 Z" fill="#B4C2AE" opacity="0.78" />
        <circle cx="51" cy="21" r="2.2" fill="#D995AC" opacity="0.82" />

        {/* Right vine */}
        <path
          d="M206 18 C174 18, 148 14, 124 17"
          stroke="#C6A266"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path d="M184 16 C178 8, 166 7, 162 14 C170 17, 178 18, 184 16 Z" fill="#96A690" opacity="0.72" />
        <path d="M158 17 C152 24, 141 25, 136 18 C144 15, 152 15, 158 17 Z" fill="#B4C2AE" opacity="0.78" />
        <circle cx="169" cy="21" r="2.2" fill="#D995AC" opacity="0.82" />

        {/* Center rosebud emblem */}
        <circle cx="110" cy="17" r="6" fill="#F0C7D4" opacity="0.85" />
        <circle cx="110" cy="17" r="3.4" fill="#6E1423" opacity="0.82" />
        <circle cx="110" cy="17" r="1.4" fill="#E8D5AE" />
      </svg>
    </motion.div>
  );
};
