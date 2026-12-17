import { X, Plus, Minus, ShoppingBag, ArrowRight, Trash2, Gift } from "lucide-react";
import { Product } from "../data";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
}

export function CartDrawer({ isOpen, onClose, items, onUpdateQuantity, onRemoveItem, onCheckout }: CartDrawerProps) {
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal >= 999 ? 0 : 99;
  const total = subtotal + shipping;
  const freeShippingLeft = Math.max(0, 999 - subtotal);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div className={`fixed right-0 top-0 h-full w-full max-w-[420px] bg-white z-50 flex flex-col shadow-2xl transition-transform duration-400 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#123524]/8">
          <div className="flex items-center gap-3">
            <ShoppingBag size={18} className="text-[#123524]" />
            <span className="font-playfair text-[#123524] text-lg">Your Cart</span>
            {items.length > 0 && (
              <span className="w-5 h-5 bg-[#C9A227] text-[#123524] rounded-full text-[10px] font-bold flex items-center justify-center">
                {items.reduce((s, i) => s + i.quantity, 0)}
              </span>
            )}
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full hover:bg-[#123524]/6 flex items-center justify-center text-[#123524]/60 transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Free Shipping Progress */}
        {freeShippingLeft > 0 && items.length > 0 && (
          <div className="px-6 py-3 bg-[#F8F5F0] border-b border-[#123524]/8">
            <div className="flex justify-between text-xs text-[#123524]/60 mb-1.5">
              <span>Add ₹{freeShippingLeft.toFixed(0)} more for free shipping</span>
              <span className="text-[#C9A227] font-medium">₹999</span>
            </div>
            <div className="h-1 bg-[#123524]/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#C9A227] rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, (subtotal / 999) * 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-[#F8F5F0] rounded-full flex items-center justify-center mb-4">
                <ShoppingBag size={28} className="text-[#123524]/25" />
              </div>
              <div className="font-playfair text-[#123524] text-xl mb-2">Your cart is empty</div>
              <p className="text-[#123524]/50 text-sm leading-relaxed">
                Add something beautiful to begin your wellness journey.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex gap-3 py-3 border-b border-[#123524]/6 last:border-0">
                  <div className="w-20 h-20 bg-[#F8F5F0] rounded-lg overflow-hidden flex-shrink-0">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] tracking-widest uppercase text-[#123524]/40 mb-0.5">{product.category}</div>
                    <div className="font-playfair text-[#123524] text-sm leading-snug mb-1 truncate">{product.name}</div>
                    <div className="text-[#123524] font-semibold text-sm mb-2">₹{(product.price * quantity).toFixed(2)}</div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 bg-[#F8F5F0] rounded-lg p-1">
                        <button
                          onClick={() => onUpdateQuantity(product.id, -1)}
                          className="w-5 h-5 flex items-center justify-center rounded-md hover:bg-white transition-colors text-[#123524]"
                        >
                          <Minus size={10} />
                        </button>
                        <span className="text-xs font-medium text-[#123524] w-4 text-center">{quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(product.id, 1)}
                          className="w-5 h-5 flex items-center justify-center rounded-md hover:bg-white transition-colors text-[#123524]"
                        >
                          <Plus size={10} />
                        </button>
                      </div>
                      <button
                        onClick={() => onRemoveItem(product.id)}
                        className="text-[#123524]/25 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#123524]/8 px-6 py-5 bg-[#F8F5F0]/50">
            {/* Promo Code */}
            <div className="flex gap-2 mb-4">
              <div className="flex-1 relative">
                <Gift size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#123524]/30" />
                <input
                  type="text"
                  placeholder="Promo code"
                  className="w-full pl-8 pr-3 py-2.5 bg-white border border-[#123524]/10 rounded-lg text-xs text-[#123524] placeholder:text-[#123524]/35 outline-none focus:border-[#C9A227]/50 transition-colors"
                />
              </div>
              <button className="px-4 py-2.5 bg-[#123524] text-white text-xs font-medium rounded-lg hover:bg-[#1a4a31] transition-colors">
                Apply
              </button>
            </div>

            {/* Summary */}
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm text-[#123524]/60">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-[#123524]/60">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>
                  {shipping === 0 ? 'Free' : `₹${shipping}`}
                </span>
              </div>
              <div className="flex justify-between text-[#123524] font-semibold pt-2 border-t border-[#123524]/8">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => { onCheckout(); onClose(); }}
              className="w-full py-3.5 bg-[#123524] text-white rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-[#1a4a31] transition-all duration-200 active:scale-[0.98]"
            >
              Proceed to Checkout <ArrowRight size={15} />
            </button>
            <p className="text-center text-[10px] text-[#123524]/35 mt-3">
              Secure checkout · SSL encrypted · 30-day returns
            </p>
          </div>
        )}
      </div>
    </>
  );
}
