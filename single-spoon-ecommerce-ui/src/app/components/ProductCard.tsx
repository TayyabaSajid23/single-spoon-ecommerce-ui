import { useState } from "react";
import { Heart, ShoppingBag, Star, Eye } from "lucide-react";
import { Product } from "../data";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewProduct: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  isWishlisted: boolean;
}

export function ProductCard({ product, onAddToCart, onViewProduct, onToggleWishlist, isWishlisted }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    setAddingToCart(true);
    onAddToCart(product);
    setTimeout(() => setAddingToCart(false), 1200);
  };

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const tagColors: Record<string, string> = {
    'Best Seller': 'bg-[#C9A227] text-[#123524]',
    'New': 'bg-[#123524] text-white',
    'Sale': 'bg-red-600 text-white',
    'Limited': 'bg-[#2d4a1e] text-[#C9A227]',
  };

  return (
    <div
      className="group relative bg-white rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-[0_8px_40px_rgba(18,53,36,0.12)]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onViewProduct(product)}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-[#F8F5F0] aspect-[4/5]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Tag Badge */}
        {product.tag && (
          <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase ${tagColors[product.tag]}`}>
            {product.tag}
          </div>
        )}

        {/* Discount Badge */}
        {discount && (
          <div className="absolute top-3 right-3 w-9 h-9 bg-red-600 text-white rounded-full flex items-center justify-center text-[10px] font-bold">
            -{discount}%
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={e => { e.stopPropagation(); onToggleWishlist(product.id); }}
          className={`absolute top-3 right-3 ${discount ? 'top-14' : ''} w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
            isWishlisted
              ? 'bg-red-50 text-red-500'
              : 'bg-white/90 text-[#123524]/40 hover:text-red-500 hover:bg-red-50'
          }`}
        >
          <Heart size={14} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>

        {/* Quick View Overlay */}
        <div className={`absolute inset-x-3 bottom-3 transition-all duration-300 ${hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
          <button
            onClick={e => { e.stopPropagation(); onViewProduct(product); }}
            className="w-full py-2.5 bg-white/90 backdrop-blur-sm text-[#123524] text-xs font-medium rounded-lg flex items-center justify-center gap-2 hover:bg-white transition-colors"
          >
            <Eye size={13} /> Quick View
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="text-[10px] tracking-widest uppercase text-[#123524]/40 mb-1">{product.category}</div>
        <h3 className="font-playfair text-[#123524] mb-2 leading-snug" style={{ fontSize: '15px' }}>{product.name}</h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex items-center gap-0.5">
            {[1,2,3,4,5].map(i => (
              <Star
                key={i}
                size={10}
                className={i <= Math.floor(product.rating) ? 'text-[#C9A227]' : 'text-[#123524]/15'}
                fill={i <= Math.floor(product.rating) ? 'currentColor' : 'none'}
              />
            ))}
          </div>
          <span className="text-[10px] text-[#123524]/40">({product.reviews})</span>
        </div>

        {/* Price + Add to Cart */}
        <div className="flex items-center justify-between">
          <div>
            <span className="font-semibold text-[#123524]">₹{product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-[11px] text-[#123524]/30 line-through ml-1.5">₹{product.originalPrice.toFixed(2)}</span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
              addingToCart
                ? 'bg-[#C9A227] text-[#123524] scale-90'
                : 'bg-[#123524] text-white hover:bg-[#1a4a31] active:scale-95'
            }`}
          >
            {addingToCart ? (
              <span className="text-[10px]">✓</span>
            ) : (
              <ShoppingBag size={13} />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
