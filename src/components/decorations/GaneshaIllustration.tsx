import React from 'react';
import { motion } from 'motion/react';

interface GaneshaIllustrationProps {
  className?: string;
}

/**
 * Refined royal fine-line Lord Ganesha invocation illustration
 * Crafted in antique rose-gold, dusty rose, and soft charcoal tones on warm ivory.
 */
export const GaneshaIllustration: React.FC<GaneshaIllustrationProps> = ({ className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={`inline-flex items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 220 230"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-36 h-38 sm:w-44 sm:h-46 md:w-48 md:h-50"
        role="img"
        aria-label="Sacred Lord Ganesha illustration"
      >
        <defs>
          <linearGradient id="ganesha-stroke" x1="25%" y1="10%" x2="75%" y2="95%">
            <stop offset="0%" stopColor="#C78391" />
            <stop offset="50%" stopColor="#A66B77" />
            <stop offset="100%" stopColor="#8A7D78" />
          </linearGradient>
          <radialGradient id="ganesha-halo" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor="#D995AC" stopOpacity="0.16" />
            <stop offset="70%" stopColor="#F0C7B5" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#FAF8F2" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft luminous mandala aura */}
        <circle cx="110" cy="108" r="88" fill="url(#ganesha-halo)" />
        <circle
          cx="110"
          cy="108"
          r="76"
          stroke="#D9D0C5"
          strokeWidth="0.9"
          strokeDasharray="2 5"
        />
        <circle cx="110" cy="108" r="68" stroke="#D9D0C5" strokeWidth="0.7" opacity="0.75" />

        {/* Ornamental Crown / Mukut */}
        <path
          d="M110 24 C107 31, 102 36, 98 41 C103 40, 117 40, 122 41 C118 36, 113 31, 110 24 Z"
          stroke="url(#ganesha-stroke)"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <circle cx="110" cy="20" r="2.2" fill="#C78391" />
        <path
          d="M92 50 C96 42, 124 42, 128 50"
          stroke="url(#ganesha-stroke)"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M86 60 C94 52, 126 52, 134 60"
          stroke="url(#ganesha-stroke)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M88 64 C98 59, 122 59, 132 64"
          stroke="#C78391"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.75"
        />

        {/* Graceful Sweeping Ears */}
        <path
          d="M84 72 C62 66, 46 80, 49 102 C51 119, 64 128, 77 124 C73 116, 74 106, 78 99"
          stroke="url(#ganesha-stroke)"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M78 82 C65 81, 58 91, 60 103 C62 111, 68 116, 73 115"
          stroke="#C78391"
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.65"
        />
        <path
          d="M136 72 C158 66, 174 80, 171 102 C169 119, 156 128, 143 124 C147 116, 146 106, 142 99"
          stroke="url(#ganesha-stroke)"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M142 82 C155 81, 162 91, 160 103 C158 111, 152 116, 147 115"
          stroke="#C78391"
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.65"
        />

        {/* Forehead & Sacred Tilak */}
        <path
          d="M84 70 C89 62, 131 62, 136 70"
          stroke="url(#ganesha-stroke)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Tilak lines */}
        <path d="M104 74 C108 77, 112 77, 116 74" stroke="#C91432" strokeWidth="1.3" strokeLinecap="round" opacity="0.8" />
        <path d="M106 79 C109 81, 111 81, 114 79" stroke="#C91432" strokeWidth="1.2" strokeLinecap="round" opacity="0.75" />
        <circle cx="110" cy="84" r="2.1" fill="#C91432" opacity="0.85" />

        {/* Serene Eyes */}
        <path d="M90 92 C95 88, 101 89, 103 93" stroke="#302A2B" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
        <path d="M117 93 C119 89, 125 88, 130 92" stroke="#302A2B" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />

        {/* Flowing Sacred Trunk curving gently to the left (Vamamukhi) */}
        <path
          d="M104 97 C101 112, 99 126, 95 137 C91 148, 82 152, 76 146 C71 141, 74 133, 81 134 C86 135, 86 141, 82 142"
          stroke="url(#ganesha-stroke)"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M118 97 C120 113, 117 132, 109 144 C101 155, 88 159, 77 154"
          stroke="url(#ganesha-stroke)"
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* Delicate Tusks */}
        <path
          d="M93 114 C87 118, 82 121, 78 122"
          stroke="url(#ganesha-stroke)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M126 114 C132 119, 137 121, 141 120"
          stroke="url(#ganesha-stroke)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Shoulders & Seated Royal Form */}
        <path
          d="M78 126 C64 137, 62 154, 72 164 C84 176, 136 176, 148 164 C158 154, 156 137, 142 126"
          stroke="url(#ganesha-stroke)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Decorative Necklace / Garland Arc */}
        <path
          d="M84 138 C98 150, 122 150, 136 138"
          stroke="#C78391"
          strokeWidth="1.2"
          strokeDasharray="2 3.5"
          strokeLinecap="round"
        />

        {/* Lotus Pedestal at Base */}
        <g stroke="url(#ganesha-stroke)" strokeWidth="1.4" strokeLinejoin="round">
          <path d="M110 176 C103 185, 103 194, 110 201 C117 194, 117 185, 110 176 Z" fill="#FAF8F2" />
          <path d="M104 179 C91 182, 85 190, 92 199 C100 195, 104 188, 104 179 Z" />
          <path d="M116 179 C129 182, 135 190, 128 199 C120 195, 116 188, 116 179 Z" />
          <path d="M90 183 C76 183, 68 189, 73 197 C82 197, 89 191, 90 183 Z" />
          <path d="M130 183 C144 183, 152 189, 147 197 C138 197, 131 191, 130 183 Z" />
        </g>

        {/* Fine filigree base flourish */}
        <path
          d="M62 208 H94 M126 208 H158"
          stroke="#D9D0C5"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <circle cx="110" cy="208" r="2.2" fill="#C78391" />
        <circle cx="101" cy="208" r="1.2" fill="#D9D0C5" />
        <circle cx="119" cy="208" r="1.2" fill="#D9D0C5" />
      </svg>
    </motion.div>
  );
};
