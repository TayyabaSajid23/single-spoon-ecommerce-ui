import { useState, useMemo } from "react";
import { Search, Filter, ChevronDown, X, SlidersHorizontal, Grid3X3, LayoutList } from "lucide-react";
import { products, categories, Product } from "../../data";
import { ProductCard } from "../ProductCard";

interface ShopPageProps {
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (id: string) => void;
  wishlist: string[];
  initialCategory?: string;
}

const sortOptions = [
  { label: 'Featured', value: 'featured' },
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Best Rating', value: 'rating' },
  { label: 'Most Reviewed', value: 'reviews' },
];

export function ShopPage({ onViewProduct, onAddToCart, onToggleWishlist, wishlist, initialCategory }: ShopPageProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortOpen, setSortOpen] = useState(false);

  const tags = ['Best Seller', 'New', 'Sale', 'Limited'];

  const filtered = useMemo(() => {
    let result = [...products];
    if (selectedCategory !== 'all') result = result.filter(p => p.category === selectedCategory);
    if (searchQuery) result = result.filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (selectedTags.length) result = result.filter(p => p.tag && selectedTags.includes(p.tag));
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    switch (sortBy) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'reviews': result.sort((a, b) => b.reviews - a.reviews); break;
    }
    return result;
  }, [selectedCategory, searchQuery, sortBy, priceRange, selectedTags]);

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  const activeFiltersCount = (selectedTags.length) + (priceRange[1] < 200 ? 1 : 0);

  return (
    <div className="min-h-screen bg-[#F8F5F0] pt-20">
      {/* Page Header */}
      <div className="bg-white border-b border-[#123524]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <div className="text-[10px] tracking-[0.25em] uppercase text-[#C9A227] mb-2">All Products</div>
              <h1 className="text-[#123524]" style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.2rem' }}>
                The Single Spoon Collection
              </h1>
              <p className="text-[#123524]/50 text-sm mt-1">{filtered.length} products</p>
            </div>
            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#123524]/35" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-3 bg-[#F8F5F0] rounded-xl text-sm text-[#123524] placeholder:text-[#123524]/35 outline-none border border-[#123524]/10 focus:border-[#C9A227]/40 transition-colors"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-5 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                selectedCategory === cat.id
                  ? 'bg-[#123524] text-white shadow-sm'
                  : 'bg-white text-[#123524]/60 border border-[#123524]/10 hover:border-[#123524]/25'
              }`}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm border transition-all duration-200 ${
                showFilters || activeFiltersCount > 0
                  ? 'bg-[#123524] text-white border-[#123524]'
                  : 'bg-white text-[#123524] border-[#123524]/12 hover:border-[#123524]/25'
              }`}
            >
              <SlidersHorizontal size={14} />
              Filters
              {activeFiltersCount > 0 && (
                <span className="w-4 h-4 bg-[#C9A227] text-[#123524] rounded-full text-[9px] font-bold flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            {/* Active Filters */}
            {selectedTags.map(tag => (
              <span key={tag} className="flex items-center gap-1.5 px-3 py-2 bg-[#C9A227]/15 text-[#123524] rounded-lg text-xs border border-[#C9A227]/25">
                {tag}
                <button onClick={() => toggleTag(tag)} className="hover:text-red-500 transition-colors"><X size={11} /></button>
              </span>
            ))}
            {searchQuery && (
              <span className="flex items-center gap-1.5 px-3 py-2 bg-[#C9A227]/15 text-[#123524] rounded-lg text-xs border border-[#C9A227]/25">
                "{searchQuery}"
                <button onClick={() => setSearchQuery('')} className="hover:text-red-500 transition-colors"><X size={11} /></button>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* View Mode */}
            <div className="hidden sm:flex items-center bg-white rounded-xl border border-[#123524]/10 p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-[#123524] text-white' : 'text-[#123524]/40 hover:text-[#123524]'}`}
              >
                <Grid3X3 size={14} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-[#123524] text-white' : 'text-[#123524]/40 hover:text-[#123524]'}`}
              >
                <LayoutList size={14} />
              </button>
            </div>

            {/* Sort */}
            <div className="relative">
              <button
                onClick={() => setSortOpen(!sortOpen)}
                className="flex items-center gap-2 px-4 py-2.5 bg-white rounded-xl text-sm text-[#123524] border border-[#123524]/10 hover:border-[#123524]/25 transition-colors"
              >
                {sortOptions.find(s => s.value === sortBy)?.label}
                <ChevronDown size={13} className={`transition-transform ${sortOpen ? 'rotate-180' : ''}`} />
              </button>
              {sortOpen && (
                <div className="absolute right-0 top-full mt-1 bg-white border border-[#123524]/8 rounded-xl shadow-lg z-20 min-w-[180px] py-1.5 overflow-hidden">
                  {sortOptions.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => { setSortBy(opt.value); setSortOpen(false); }}
                      className={`w-full text-left px-4 py-2.5 text-xs transition-colors ${
                        sortBy === opt.value ? 'text-[#C9A227] bg-[#123524]/4' : 'text-[#123524]/70 hover:bg-[#F8F5F0]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="bg-white rounded-xl border border-[#123524]/8 p-5 mb-6">
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {/* Tags */}
              <div>
                <div className="text-xs font-medium text-[#123524] mb-3 uppercase tracking-wider">Product Labels</div>
                <div className="flex flex-wrap gap-2">
                  {tags.map(tag => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-1.5 rounded-lg text-xs transition-all duration-200 ${
                        selectedTags.includes(tag)
                          ? 'bg-[#123524] text-white'
                          : 'bg-[#F8F5F0] text-[#123524]/60 hover:bg-[#123524]/8'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <div className="text-xs font-medium text-[#123524] mb-3 uppercase tracking-wider">
                  Price Range: ₹{priceRange[0]} – ₹{priceRange[1]}
                </div>
                <input
                  type="range"
                  min="0"
                  max="200"
                  value={priceRange[1]}
                  onChange={e => setPriceRange([0, +e.target.value])}
                  className="w-full accent-[#123524]"
                />
                <div className="flex justify-between text-[10px] text-[#123524]/35 mt-1">
                  <span>₹0</span><span>₹200</span>
                </div>
              </div>

              {/* Reset */}
              <div className="flex items-end">
                <button
                  onClick={() => { setSelectedTags([]); setPriceRange([0, 200]); setSearchQuery(''); setSelectedCategory('all'); }}
                  className="text-xs text-[#123524]/50 hover:text-red-500 transition-colors underline"
                >
                  Reset all filters
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Products Grid */}
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
              <Search size={22} className="text-[#123524]/25" />
            </div>
            <div className="font-playfair text-[#123524] text-xl mb-2">No products found</div>
            <p className="text-[#123524]/45 text-sm">Try adjusting your filters or search terms.</p>
          </div>
        ) : (
          <div className={viewMode === 'grid'
            ? 'grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6'
            : 'flex flex-col gap-3'
          }>
            {filtered.map(product => (
              viewMode === 'grid' ? (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onViewProduct={onViewProduct}
                  onToggleWishlist={onToggleWishlist}
                  isWishlisted={wishlist.includes(product.id)}
                />
              ) : (
                <div
                  key={product.id}
                  className="bg-white rounded-xl border border-[#123524]/6 flex gap-4 p-4 cursor-pointer hover:shadow-md transition-all duration-200"
                  onClick={() => onViewProduct(product)}
                >
                  <div className="w-24 h-24 bg-[#F8F5F0] rounded-xl overflow-hidden flex-shrink-0">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex justify-between items-start">
                    <div>
                      <div className="text-[9px] tracking-widest uppercase text-[#123524]/35 mb-1">{product.category}</div>
                      <div className="font-playfair text-[#123524] text-base leading-snug mb-1">{product.name}</div>
                      <p className="text-[#123524]/50 text-xs line-clamp-2">{product.shortDescription}</p>
                    </div>
                    <div className="text-right flex-shrink-0 ml-4">
                      <div className="font-semibold text-[#123524]">₹{product.price}</div>
                      {product.originalPrice && <div className="text-xs text-[#123524]/30 line-through">₹{product.originalPrice}</div>}
                      <button
                        onClick={e => { e.stopPropagation(); onAddToCart(product); }}
                        className="mt-2 px-4 py-1.5 bg-[#123524] text-white text-xs rounded-lg hover:bg-[#1a4a31] transition-colors"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              )
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
