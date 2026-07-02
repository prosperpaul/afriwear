import { ShoppingCart, Menu, X } from 'lucide-react';
import { useAppSelector } from '../store/hooks';

interface HeaderProps {
  onCartClick: () => void;
  mobileMenuOpen: boolean;
  onToggleMenu: () => void;
}

export default function Header({ onCartClick, mobileMenuOpen, onToggleMenu }: HeaderProps) {
  const cartItemCount = useAppSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  );

  return (
    <header className="bg-espresso text-sand-light sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <div className="flex items-center gap-3">
            <button onClick={onToggleMenu} className="md:hidden" aria-label="Menu">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <div className="flex flex-col leading-none">
              <h1 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight">
                Afri<span className="text-gold">Wear</span>
              </h1>
              <span className="hidden sm:block text-[11px] tracking-[0.25em] uppercase text-sand/70">
                African Traditional Wear
              </span>
            </div>
          </div>

          <button
            onClick={onCartClick}
            className="relative p-2.5 hover:bg-espresso-light rounded-full transition"
            aria-label="Open cart"
          >
            <ShoppingCart size={24} />
            {cartItemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-terracotta text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </div>
      <div className="h-1.5 kente-strip" />
    </header>
  );
}
