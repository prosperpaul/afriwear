import { X, ShoppingBag } from 'lucide-react';
import type { Product } from '../types/product';
import { useAppDispatch } from '../store/hooks';
import { addToCart } from '../store/cartSlice';
import { handleImageError } from '../utils/placeholder';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const dispatch = useAppDispatch();

  return (
    <div
      className="fixed inset-0 bg-espresso/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-sand-light rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden shadow-2xl grid md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64 md:h-auto">
          <img
            src={product.image}
            alt={product.name}
            onError={(e) => handleImageError(e, product.name)}
            className="w-full h-full object-cover"
          />
          <button
            onClick={onClose}
            className="md:hidden absolute top-3 right-3 bg-espresso/70 text-sand-light rounded-full p-2"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-7 flex flex-col overflow-y-auto">
          <div className="flex justify-between items-start">
            <span className="text-xs font-medium uppercase tracking-wider text-terracotta">
              {product.country} · {product.category}
            </span>
            <button onClick={onClose} className="hidden md:block text-espresso/50 hover:text-espresso" aria-label="Close">
              <X size={22} />
            </button>
          </div>

          <h2 className="font-display text-3xl font-bold text-espresso mt-2">{product.name}</h2>
          <p className="text-3xl font-bold text-terracotta mt-3">${product.price}</p>
          <p className="text-espresso/70 leading-relaxed mt-4">{product.description}</p>

          <button
            onClick={() => {
              dispatch(addToCart(product));
              onClose();
            }}
            className="mt-8 w-full flex items-center justify-center gap-2 bg-terracotta hover:bg-terracotta-dark text-white py-3.5 rounded-full font-semibold transition"
          >
            <ShoppingBag size={18} /> Add to Cart
          </button>
          <p className="text-xs text-espresso/50 text-center mt-3">
            Handcrafted by African artisans · Ships from the vendor's country
          </p>
        </div>
      </div>
    </div>
  );
}
