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
    <header className="bg-orange-600 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <button onClick={onToggleMenu} className="md:hidden">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <h1 className="text-xl sm:text-2xl font-bold">AfriWear</h1>
          </div>

          <button
            onClick={onCartClick}
            className="relative p-2 hover:bg-orange-700 rounded-lg transition"
          >
            <ShoppingCart size={24} />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-white text-orange-600 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
