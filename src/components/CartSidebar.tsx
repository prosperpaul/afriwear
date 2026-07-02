import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { updateQuantity, removeFromCart } from '../store/cartSlice';
import { handleImageError } from '../utils/placeholder';

interface CartSidebarProps {
  onClose: () => void;
}

export default function CartSidebar({ onClose }: CartSidebarProps) {
  const dispatch = useAppDispatch();
  const cart = useAppSelector((state) => state.cart.items);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 bg-espresso/60 backdrop-blur-sm z-50" onClick={onClose}>
      <div
        className="absolute right-0 top-0 h-full w-full sm:w-[26rem] bg-sand-light shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-espresso text-sand-light px-6 py-5 flex justify-between items-center">
          <h2 className="font-display text-xl font-bold flex items-center gap-2">
            <ShoppingBag size={20} /> Your Cart
          </h2>
          <button onClick={onClose} aria-label="Close cart" className="hover:text-gold transition">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag size={40} className="mx-auto text-espresso/25" />
              <p className="text-espresso/60 mt-4">Your cart is empty</p>
              <button onClick={onClose} className="mt-4 text-terracotta font-medium hover:underline">
                Continue shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 bg-white rounded-xl p-3 ring-1 ring-espresso/5">
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={(e) => handleImageError(e, item.name)}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-espresso leading-tight">{item.name}</h3>
                    <p className="text-sm text-terracotta font-medium">${item.price}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => dispatch(updateQuantity({ id: item.id, delta: -1 }))}
                        className="p-1 rounded-full border border-espresso/15 hover:bg-sand"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button
                        onClick={() => dispatch(updateQuantity({ id: item.id, delta: 1 }))}
                        className="p-1 rounded-full border border-espresso/15 hover:bg-sand"
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                      <button
                        onClick={() => dispatch(removeFromCart(item.id))}
                        className="ml-auto p-1.5 text-terracotta hover:bg-terracotta/10 rounded-full"
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-espresso/10 px-6 py-5 space-y-4 bg-sand">
            <div className="flex justify-between items-center">
              <span className="text-espresso/70">Total</span>
              <span className="font-display text-2xl font-bold text-espresso">
                ${cartTotal.toFixed(2)}
              </span>
            </div>
            <button className="w-full bg-terracotta hover:bg-terracotta-dark text-white py-3.5 rounded-full font-semibold transition">
              Contact to Order
            </button>
            <p className="text-xs text-espresso/50 text-center">
              We'll reach out to confirm your order and arrange payment
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
