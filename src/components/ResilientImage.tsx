import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Kuroshio Kitchen',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1C1B18] via-[#141311] to-[#0E0E0D] text-[#A8A298] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#C84B31] opacity-80"
        >
          <circle cx="18" cy="18" r="16" stroke="currentColor" strokeWidth="1.2" />
          <path d="M10 18h16M18 10v16" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="font-display text-lg tracking-wide text-[#F3EFE6]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
