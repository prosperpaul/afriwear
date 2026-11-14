'use client';

import { useEffect, useRef } from 'react';
import { placeholderImage } from '../utils/placeholder';

interface ProductImageProps {
  src: string;
  name: string;
  className?: string;
}

// Product photo that falls back to a branded "photo coming soon" tile.
// With server rendering the browser can finish (and fail) loading the image
// before React attaches onError, so we also check once after mount.
export default function ProductImage({ src, name, className }: ProductImageProps) {
  const ref = useRef<HTMLImageElement>(null);

  const showFallback = (img: HTMLImageElement) => {
    img.onerror = null;
    img.src = placeholderImage(name);
  };

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) showFallback(img);
  });

  return (
    <img
      ref={ref}
      src={src}
      alt={name}
      onError={(e) => showFallback(e.currentTarget)}
      className={className}
    />
  );
}
