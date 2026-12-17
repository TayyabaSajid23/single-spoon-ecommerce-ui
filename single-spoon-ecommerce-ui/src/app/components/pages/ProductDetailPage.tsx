import { useState } from "react";
import { Star, ShoppingBag, Heart, Share2, ChevronLeft, ChevronRight, Minus, Plus, RefreshCw, Truck, Shield, Award, Check, ChevronDown } from "lucide-react";
import { products, Product } from "../../data";
import { ProductCard } from "../ProductCard";

interface ProductDetailProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (id: string) => void;
  onViewProduct: (product: Product) => void;
  onBack: () => void;
  wishlist: string[];
}

export function ProductDetailPage({ product, onAddToCart, onToggleWishlist, onViewProduct, onBack, wishlist }: ProductDetailProps) {
  const [imageIdx, setImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'nutrition' | 'ingredients' | 'reviews'>('description');
  const [subscribed, setSubscribed] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const isWishlisted = wishlist.includes(product.id);
  const images = product.images || [product.image];

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) onAddToCart(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const faqs = [
    { q: 'How should I store this product?', a: 'Store in a cool, dry place away from direct sunlight. Once opened, consume within 3 months for best quality.' },
    { q: 'Is this product certified organic?', a: `Yes, ${product.name} is certified organic by India Organic / NPOP. You can view our certificates on request.` },
    { q: 'Do you offer subscriptions?', a: 'Yes! Save 15% when you subscribe for monthly delivery. Cancel or pause anytime from your account dashboard.' },
  ];

  const sampleReviews = [
    { name: 'Priya S.', rating: 5, date: 'Jul 2026', text: 'Absolutely exceptional quality. I\'ve tried many similar products and this is leagues ahead. Will repurchase.' },
    { name: 'Rohan M.', rating: 5, date: 'Jun 2026', text: 'The packaging alone is a luxury experience. The product itself is outstanding — exactly as described.' },
    { name: 'Ananya K.', rating: 4, date: 'Jun 2026', text: 'Very good quality. Would give 5 stars if the pouch was resealable. The product itself is excellent.' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F5F0] pt-20">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-[#123524]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-xs text-[#123524]/45">
            <button onClick={onBack} className="hover:text-[#123524] transition-colors">Home</button>
            <span>/</span>
            <span className="hover:text-[#123524] cursor-pointer transition-colors" onClick={onBack}>Shop</span>
            <span>/</span>
            <span className="text-[#123524]">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          {/* Gallery */}
          <div>
            <div className="relative aspect-[4/5] bg-white rounded-2xl overflow-hidden mb-3 shadow-[0_2px_20px_rgba(18,53,36,0.06)]">
              <img
                src={images[imageIdx]}
                alt={product.name}
                className="w-full h-full object-cover transition-all duration-500"
              />
              {images.length > 1 && (
                <>
                  <button
                    onClick={() => setImageIdx(i => (i - 1 + images.length) % images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center text-[#123524] hover:bg-white shadow-sm transition-all"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={() => setImageIdx(i => (i + 1) % images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center text-[#123524] hover:bg-white shadow-sm transition-all"
                  >
                    <ChevronRight size={16} />
                  </button>
                </>
              )}
              {product.tag && (
                <div className={`absolute top-4 left-4 px-3 py-1.5 rounded-full text-[10px] font-semibold tracking-wider uppercase ${
                  product.tag === 'Best Seller' ? 'bg-[#C9A227] text-[#123524]' :
                  product.tag === 'New' ? 'bg-[#123524] text-white' :
                  product.tag === 'Sale' ? 'bg-red-600 text-white' : 'bg-[#2d4a1e] text-[#C9A227]'
                }`}>{product.tag}</div>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-2">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setImageIdx(i)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${i === imageIdx ? 'border-[#C9A227]' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <div className="text-[10px] tracking-[0.25em] uppercase text-[#C9A227] mb-3">{product.category}</div>
            <h1 className="text-[#123524] mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} size={13} className={i <= Math.floor(product.rating) ? 'text-[#C9A227]' : 'text-[#123524]/15'} fill={i <= Math.floor(product.rating) ? 'currentColor' : 'none'} />
                ))}
              </div>
              <span className="text-xs text-[#123524]/55">{product.rating} · {product.reviews} reviews</span>
              <button
                onClick={() => setActiveTab('reviews')}
                className="text-xs text-[#C9A227] hover:underline"
              >
                See all →
              </button>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-semibold text-[#123524]">₹{product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-base text-[#123524]/35 line-through">₹{product.originalPrice.toFixed(2)}</span>
              )}
              {product.originalPrice && (
                <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded">
                  Save ₹{(product.originalPrice - product.price).toFixed(2)}
                </span>
              )}
            </div>

            <p className="text-[#123524]/65 text-sm leading-relaxed mb-6">{product.shortDescription}</p>

            {/* Benefits */}
            {product.benefits && product.benefits.length > 0 && (
              <div className="grid grid-cols-2 gap-2 mb-6">
                {product.benefits.map(benefit => (
                  <div key={benefit} className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-[#123524]/8 flex items-center justify-center flex-shrink-0">
                      <Check size={9} className="text-[#123524]" />
                    </div>
                    <span className="text-xs text-[#123524]/65">{benefit}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Subscription Toggle */}
            <div className="flex gap-2 mb-5">
              <button
                onClick={() => setSubscribed(false)}
                className={`flex-1 py-2.5 rounded-xl text-xs font-medium border transition-all ${
                  !subscribed ? 'bg-[#123524] text-white border-[#123524]' : 'bg-white text-[#123524]/60 border-[#123524]/12 hover:border-[#123524]/25'
                }`}
              >
                One-Time Purchase
                <div className="text-[10px] font-normal opacity-70">₹{product.price.toFixed(2)}</div>
              </button>
              <button
                onClick={() => setSubscribed(true)}
                className={`flex-1 py-2.5 rounded-xl text-xs font-medium border transition-all relative ${
                  subscribed ? 'bg-[#123524] text-white border-[#123524]' : 'bg-white text-[#123524]/60 border-[#123524]/12 hover:border-[#123524]/25'
                }`}
              >
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-[#C9A227] text-[#123524] text-[8px] font-bold rounded-full whitespace-nowrap">Save 15%</span>
                Subscribe & Save
                <div className="text-[10px] font-normal opacity-70">₹{(product.price * 0.85).toFixed(2)}/mo</div>
              </button>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="flex gap-3 mb-5">
              <div className="flex items-center gap-2 bg-white border border-[#123524]/12 rounded-xl px-3 py-2">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="text-[#123524] hover:text-[#C9A227] transition-colors">
                  <Minus size={14} />
                </button>
                <span className="w-6 text-center text-sm font-medium text-[#123524]">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} className="text-[#123524] hover:text-[#C9A227] transition-colors">
                  <Plus size={14} />
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className={`flex-1 py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all duration-300 ${
                  addedToCart
                    ? 'bg-green-600 text-white'
                    : 'bg-[#123524] text-white hover:bg-[#1a4a31] active:scale-[0.98]'
                }`}
              >
                {addedToCart ? (
                  <><Check size={15} /> Added to Cart</>
                ) : (
                  <><ShoppingBag size={15} /> Add to Cart</>
                )}
              </button>
              <button
                onClick={() => onToggleWishlist(product.id)}
                className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-all ${
                  isWishlisted
                    ? 'bg-red-50 border-red-200 text-red-500'
                    : 'bg-white border-[#123524]/12 text-[#123524]/50 hover:text-red-400 hover:border-red-200'
                }`}
              >
                <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Delivery Info */}
            <div className="bg-[#F8F5F0] rounded-xl p-4 space-y-2.5">
              {[
                { icon: Truck, text: 'Free delivery on orders above ₹999', sub: 'Ships in 1-2 business days' },
                { icon: RefreshCw, text: '30-day easy returns', sub: 'No questions asked' },
                { icon: Shield, text: 'Authenticity guaranteed', sub: 'Every batch lab-tested' },
              ].map(({ icon: Icon, text, sub }) => (
                <div key={text} className="flex items-center gap-3">
                  <Icon size={14} className="text-[#123524]/50 flex-shrink-0" />
                  <div>
                    <span className="text-xs text-[#123524] font-medium">{text}</span>
                    <span className="text-[10px] text-[#123524]/40 block">{sub}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-12 md:mt-16">
          <div className="flex gap-0 border-b border-[#123524]/10 mb-8 overflow-x-auto">
            {(['description', 'nutrition', 'ingredients', 'reviews'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-3 text-sm capitalize whitespace-nowrap border-b-2 transition-all duration-200 ${
                  activeTab === tab
                    ? 'border-[#C9A227] text-[#123524] font-medium'
                    : 'border-transparent text-[#123524]/45 hover:text-[#123524]/70'
                }`}
              >
                {tab}
                {tab === 'reviews' && <span className="ml-1 text-[10px] text-[#123524]/35">({product.reviews})</span>}
              </button>
            ))}
          </div>

          {activeTab === 'description' && (
            <div className="max-w-2xl">
              <p className="text-[#123524]/70 leading-relaxed mb-6">{product.description}</p>
              {product.weight && (
                <div className="flex items-center gap-3 text-sm">
                  <span className="text-[#123524]/45">Package Size:</span>
                  <span className="font-medium text-[#123524]">{product.weight}</span>
                </div>
              )}
              <div className="mt-8 space-y-3">
                {faqs.map((faq, i) => (
                  <div key={i} className="border border-[#123524]/8 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                      className="w-full flex items-center justify-between px-5 py-4 text-left"
                    >
                      <span className="text-sm font-medium text-[#123524]">{faq.q}</span>
                      <ChevronDown size={15} className={`text-[#123524]/40 transition-transform ${expandedFaq === i ? 'rotate-180' : ''}`} />
                    </button>
                    {expandedFaq === i && (
                      <div className="px-5 pb-4 text-sm text-[#123524]/60 leading-relaxed border-t border-[#123524]/5">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'nutrition' && (
            <div className="max-w-md">
              {product.nutrition && product.nutrition.length > 0 ? (
                <div className="bg-white rounded-xl border border-[#123524]/8 overflow-hidden">
                  <div className="px-5 py-3 bg-[#123524] text-white text-sm font-medium">Nutrition Facts (per serving)</div>
                  {product.nutrition.map((item, i) => (
                    <div key={i} className={`flex justify-between px-5 py-3 text-sm ${i % 2 === 0 ? 'bg-white' : 'bg-[#F8F5F0]'}`}>
                      <span className="text-[#123524]/70">{item.label}</span>
                      <span className="font-medium text-[#123524]">{item.value}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[#123524]/50 text-sm">Nutrition information not available for this product.</p>
              )}
            </div>
          )}

          {activeTab === 'ingredients' && (
            <div className="max-w-2xl">
              {product.ingredients && product.ingredients.length > 0 ? (
                <div className="space-y-3">
                  {product.ingredients.map((ingredient, i) => (
                    <div key={i} className="flex items-start gap-3 py-2 border-b border-[#123524]/6 last:border-0">
                      <div className="w-5 h-5 rounded-full bg-[#123524]/8 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-[9px] font-bold text-[#123524]">{i + 1}</span>
                      </div>
                      <span className="text-sm text-[#123524]/70">{ingredient}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[#123524]/50 text-sm">Ingredients list not available.</p>
              )}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="max-w-2xl">
              {/* Summary */}
              <div className="flex items-center gap-6 mb-8 bg-white rounded-xl p-5 border border-[#123524]/8">
                <div className="text-center">
                  <div className="text-5xl font-semibold text-[#123524]" style={{ fontFamily: "'Playfair Display', serif" }}>{product.rating}</div>
                  <div className="flex gap-0.5 justify-center mt-1 mb-1">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} size={12} className="text-[#C9A227]" fill="currentColor" />
                    ))}
                  </div>
                  <div className="text-xs text-[#123524]/40">{product.reviews} reviews</div>
                </div>
                <div className="flex-1 space-y-1.5">
                  {[5,4,3,2,1].map(star => {
                    const pct = star === 5 ? 72 : star === 4 ? 20 : star === 3 ? 5 : star === 2 ? 2 : 1;
                    return (
                      <div key={star} className="flex items-center gap-2">
                        <span className="text-[10px] text-[#123524]/40 w-3">{star}</span>
                        <Star size={9} className="text-[#C9A227]" fill="currentColor" />
                        <div className="flex-1 h-1.5 bg-[#123524]/8 rounded-full overflow-hidden">
                          <div className="h-full bg-[#C9A227] rounded-full" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="text-[10px] text-[#123524]/35 w-7">{pct}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Reviews List */}
              <div className="space-y-4">
                {sampleReviews.map((review, i) => (
                  <div key={i} className="bg-white rounded-xl p-5 border border-[#123524]/8">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 bg-[#123524] rounded-full flex items-center justify-center text-white text-xs font-bold">
                            {review.name[0]}
                          </div>
                          <span className="text-sm font-medium text-[#123524]">{review.name}</span>
                          <span className="text-[10px] text-[#123524]/35">· Verified Purchase</span>
                        </div>
                      </div>
                      <span className="text-[10px] text-[#123524]/35">{review.date}</span>
                    </div>
                    <div className="flex gap-0.5 mb-2">
                      {[1,2,3,4,5].map(i => (
                        <Star key={i} size={11} className={i <= review.rating ? 'text-[#C9A227]' : 'text-[#123524]/15'} fill={i <= review.rating ? 'currentColor' : 'none'} />
                      ))}
                    </div>
                    <p className="text-sm text-[#123524]/65 leading-relaxed">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-16 md:mt-20">
            <div className="text-[10px] tracking-[0.25em] uppercase text-[#C9A227] mb-3">You May Also Like</div>
            <h2 className="text-[#123524] mb-8" style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem' }}>
              Related Products
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map(p => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onAddToCart={onAddToCart}
                  onViewProduct={onViewProduct}
                  onToggleWishlist={onToggleWishlist}
                  isWishlisted={wishlist.includes(p.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
