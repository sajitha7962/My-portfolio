import { useState } from 'react';
import { ImageOff } from 'lucide-react';

/**
 * Reusable image component with lazy loading and graceful plum-themed fallback
 * when an image file has not been placed yet.
 */
export default function SmartImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
  loading = 'lazy',
  ...props
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#190D24] border border-[#493451] text-center p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-xl bg-[#25102F] border border-[#493451] flex items-center justify-center mb-3 text-[#DB2777]">
          <ImageOff className="w-6 h-6" />
        </div>
        <p className="text-sm font-semibold text-white">
          {fallbackTitle || alt}
        </p>
        {fallbackSubtitle && (
          <p className="text-xs text-[#C4B5FD] mt-1 max-w-xs">
            {fallbackSubtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setHasError(true)}
      className={className}
      {...props}
    />
  );
}
