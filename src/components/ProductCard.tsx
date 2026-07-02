import { Plus } from 'lucide-react';
import type { Product } from '../types/product';
import { useAppDispatch } from '../store/hooks';
import { addToCart } from '../store/cartSlice';
import { handleImageError } from '../utils/placeholder';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  const dispatch = useAppDispatch();

  return (
    <div
      className="group bg-white rounded-2xl shadow-sm ring-1 ring-espresso/5 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col"
      onClick={() => onSelect(product)}
    >
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          onError={(e) => handleImageError(e, product.name)}
          className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 bg-espresso/85 text-sand-light text-xs font-medium px-3 py-1 rounded-full backdrop-blur-sm">
          {product.country}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start gap-3 mb-1">
          <h3 className="font-display text-lg font-bold text-espresso leading-snug">
            {product.name}
          </h3>
          <span className="text-terracotta font-bold text-lg whitespace-nowrap">
            ${product.price}
          </span>
        </div>
        <p className="text-sm text-espresso/60 mb-4">{product.category}</p>
        <button
          onClick={(e) => {
            e.stopPropagation();
            dispatch(addToCart(product));
          }}
          className="mt-auto w-full flex items-center justify-center gap-2 bg-espresso text-sand-light py-2.5 rounded-full font-medium hover:bg-terracotta transition-colors"
        >
          <Plus size={16} /> Add to Cart
        </button>
      </div>
    </div>
  );
}
