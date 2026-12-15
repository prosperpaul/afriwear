'use client';

import { Heart } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleWishlist } from '@/store/wishlistSlice';

interface Props {
  slug: string;
  name: string;
  // "icon": round button over a photo. "pill": button with a label.
  variant?: 'icon' | 'pill';
  className?: string;
}

export default function WishlistButton({ slug, name, variant = 'icon', className = '' }: Props) {
  const dispatch = useAppDispatch();
  const saved = useAppSelector((s) => s.wishlist.slugs.includes(slug));
  const toggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(slug));
  };

  if (variant === 'pill') {
    return (
      <button
        type="button"
        onClick={toggle}
        aria-pressed={saved}
        className={`h-11 px-4 rounded-full font-label-md text-label-md flex items-center justify-center gap-2 transition-colors ${
          saved
            ? 'bg-primary-fixed text-primary'
            : 'bg-surface-container-high hover:bg-surface-container-highest text-on-surface'
        } ${className}`}
      >
        <Heart size={18} className={saved ? 'fill-primary text-primary' : ''} />
        {saved ? 'Saved to wishlist' : 'Save to wishlist'}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      className={`w-10 h-10 rounded-full bg-surface/90 backdrop-blur-md shadow-sm flex items-center justify-center hover:scale-110 transition-transform ${className}`}
    >
      <Heart size={19} className={saved ? 'fill-primary text-primary' : 'text-on-surface'} />
    </button>
  );
}
