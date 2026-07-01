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
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition cursor-pointer"
      onClick={() => onSelect(product)}
    >
      <img
        src={product.image}
        alt={product.name}
        onError={(e) => handleImageError(e, product.name)}
        className="w-full h-64 object-cover"
      />
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
          <span className="text-orange-600 font-bold">${product.price}</span>
        </div>
        <p className="text-sm text-gray-600 mb-3">
          {product.country} • {product.category}
        </p>
        <button
          onClick={(e) => {
            e.stopPropagation();
            dispatch(addToCart(product));
          }}
          className="w-full bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
