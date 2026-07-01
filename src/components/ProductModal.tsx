import { X } from 'lucide-react';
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
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold">{product.name}</h2>
          <button onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        <div className="p-6">
          <img
            src={product.image}
            alt={product.name}
            onError={(e) => handleImageError(e, product.name)}
            className="w-full h-96 object-cover rounded-lg mb-4"
          />
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-3xl font-bold text-orange-600">${product.price}</span>
              <span className="text-gray-600">{product.country}</span>
            </div>
            <p className="text-gray-700">{product.description}</p>
            <button
              onClick={() => {
                dispatch(addToCart(product));
                onClose();
              }}
              className="w-full bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 transition font-semibold"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
