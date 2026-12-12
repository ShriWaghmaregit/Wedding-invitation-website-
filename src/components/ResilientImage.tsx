import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

/**
 * Resilient image component enforcing referrerPolicy="no-referrer" and
 * providing a refined warm-ivory luxury fallback if an image ever fails to load.
 */
export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Jayvardhan & Anushka',
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FAF8F2] via-[#F4EAE3] to-[#EDD9DF] text-[#8A7D78] p-6 text-center ${className}`}
      >
        <span className="font-[var(--font-display)] text-2xl italic text-[#302A2B]">
          {fallbackTitle}
        </span>
        <span className="mt-2 font-[var(--font-label)] text-[10px] tracking-[0.22em] uppercase text-[#8A7D78]">
          14th December 2026
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
