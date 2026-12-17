import { useState, useEffect } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Star, Play, Leaf, Award, Truck, RefreshCw } from "lucide-react";
import { products, testimonials, blogPosts, categories } from "../../data";
import { ProductCard } from "../ProductCard";
import { Product } from "../../data";

interface LandingPageProps {
  onNavigate: (page: string) => void;
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (id: string) => void;
  wishlist: string[];
}

export function LandingPage({ onNavigate, onViewProduct, onAddToCart, onToggleWishlist, wishlist }: LandingPageProps) {
  const [testimonialsIdx, setTestimonialsIdx] = useState(0);
  const [heroIdx, setHeroIdx] = useState(0);

  const heroSlides = [
    {
      image: 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=1600&h=900&fit=crop&auto=format',
      tag: 'New Collection',
      title: 'The Morning\nRitual Kit',
      subtitle: 'Ceremonial matcha, bamboo chasen & handcrafted chawan — everything you need to make mornings meaningful.',
      cta: 'Shop the Kit',
      ctaPage: 'product',
      ctaId: 'p9',
    },
    {
      image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=1600&h=900&fit=crop&auto=format',
      tag: 'Best Seller',
      title: 'Velvet Dark\nHot Chocolate',
      subtitle: '70% single-origin cacao. Coconut blossom sugar. Pink Himalayan salt. Each mug is a ritual.',
      cta: 'Discover More',
      ctaPage: 'shop',
    },
    {
      image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=1600&h=900&fit=crop&auto=format',
      tag: 'Gift Collection',
      title: 'The Signature\nWellness Box',
      subtitle: 'Curated with intention. Wrapped with care. The gift that keeps giving — a ritual in a box.',
      cta: 'Explore Gifts',
      ctaPage: 'shop',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => setHeroIdx(i => (i + 1) % heroSlides.length), 6000);
    return () => clearInterval(timer);
  }, []);

  const featuredProducts = products.slice(0, 4);
  const bestSellers = products.filter(p => p.tag === 'Best Seller' || p.rating >= 4.8).slice(0, 4);

  const nextTestimonial = () => setTestimonialsIdx(i => (i + 1) % testimonials.length);
  const prevTestimonial = () => setTestimonialsIdx(i => (i - 1 + testimonials.length) % testimonials.length);

  const instagramPhotos = [
    'https://images.unsplash.com/photo-1582793863018-7592ec7f82ec?w=400&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=400&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=400&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1608651057580-4a50b2fc2281?w=400&h=400&fit=crop&auto=format',
  ];

  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section className="relative h-screen min-h-[600px] max-h-[900px] overflow-hidden">
        {heroSlides.map((slide, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === heroIdx ? 'opacity-100' : 'opacity-0'}`}
          >
            <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0e2a1c]/80 via-[#123524]/50 to-transparent" />
          </div>
        ))}

        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#C9A227]/20 border border-[#C9A227]/30 backdrop-blur-sm mb-4 md:mb-6">
                <div className="w-1.5 h-1.5 rounded-full bg-[#C9A227] animate-pulse" />
                <span className="text-[#C9A227] text-xs tracking-widest uppercase">{heroSlides[heroIdx].tag}</span>
              </div>
              <h1
                className="text-white mb-4 md:mb-6 leading-[1.1]"
                style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontFamily: "'Playfair Display', serif", fontWeight: 600 }}
              >
                {heroSlides[heroIdx].title.split('\n').map((line, i) => (
                  <span key={i}>{line}<br /></span>
                ))}
              </h1>
              <p className="text-white/70 mb-8 leading-relaxed" style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', maxWidth: '420px' }}>
                {heroSlides[heroIdx].subtitle}
              </p>
              <div className="flex items-center gap-3 flex-wrap">
                <button
                  onClick={() => onNavigate(heroSlides[heroIdx].ctaPage)}
                  className="px-7 py-3.5 bg-[#C9A227] text-[#123524] rounded-lg font-semibold text-sm flex items-center gap-2 hover:bg-[#e8c75e] transition-all duration-200 active:scale-[0.98]"
                >
                  {heroSlides[heroIdx].cta} <ArrowRight size={15} />
                </button>
                <button
                  onClick={() => onNavigate('shop')}
                  className="px-7 py-3.5 bg-white/10 text-white border border-white/25 rounded-lg font-medium text-sm backdrop-blur-sm hover:bg-white/20 transition-all duration-200"
                >
                  Explore All
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Controls */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroIdx(i)}
              className={`transition-all duration-300 rounded-full ${i === heroIdx ? 'w-6 h-1.5 bg-[#C9A227]' : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/70'}`}
            />
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 right-8 flex flex-col items-center gap-2 text-white/40">
          <span className="text-[10px] tracking-[0.2em] uppercase rotate-90 origin-center -translate-y-2">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-white border-y border-[#123524]/8 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Leaf, text: 'Certified Organic', sub: '100% natural sourcing' },
              { icon: Award, text: 'Award Winning', sub: 'Best Wellness Brand 2025' },
              { icon: Truck, text: 'Free Shipping', sub: 'On orders over ₹999' },
              { icon: RefreshCw, text: '30-Day Returns', sub: 'No questions asked' },
            ].map(({ icon: Icon, text, sub }) => (
              <div key={text} className="flex items-center gap-3 justify-center md:justify-start">
                <div className="w-9 h-9 bg-[#123524]/6 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon size={16} className="text-[#123524]" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#123524]">{text}</div>
                  <div className="text-[10px] text-[#123524]/45">{sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-16 md:py-20 bg-[#F8F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-[10px] tracking-[0.25em] uppercase text-[#C9A227] mb-3">Shop by Category</div>
            <h2 className="text-[#123524]" style={{ fontFamily: "'Playfair Display', serif" }}>Find Your Ritual</h2>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-8 gap-3">
            {categories.filter(c => c.id !== 'all').map(cat => (
              <button
                key={cat.id}
                onClick={() => onNavigate('shop')}
                className="flex flex-col items-center gap-2 py-5 px-2 bg-white rounded-xl border border-[#123524]/6 hover:border-[#C9A227]/40 hover:shadow-[0_4px_20px_rgba(18,53,36,0.08)] transition-all duration-200 group"
              >
                <span className="text-2xl group-hover:scale-110 transition-transform duration-200">{cat.icon}</span>
                <span className="text-[10px] text-[#123524]/60 tracking-wide text-center leading-tight">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="text-[10px] tracking-[0.25em] uppercase text-[#C9A227] mb-3">Curated for You</div>
              <h2 className="text-[#123524]" style={{ fontFamily: "'Playfair Display', serif" }}>Featured Products</h2>
            </div>
            <button
              onClick={() => onNavigate('shop')}
              className="hidden sm:flex items-center gap-2 text-sm text-[#123524] hover:text-[#C9A227] transition-colors"
            >
              View All <ArrowRight size={15} />
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onViewProduct={onViewProduct}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={wishlist.includes(product.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* BRAND STORY BANNER */}
      <section className="py-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 rounded-2xl overflow-hidden">
            <div className="relative h-80 md:h-auto min-h-[320px]">
              <img
                src="https://images.unsplash.com/photo-1597066371673-2088a5c19802?w=800&h=600&fit=crop&auto=format"
                alt="Single Spoon sourcing"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#123524]/20" />
            </div>
            <div className="bg-[#123524] px-8 md:px-14 py-12 md:py-16 flex flex-col justify-center">
              <div className="text-[10px] tracking-[0.25em] uppercase text-[#C9A227] mb-4">Our Philosophy</div>
              <h2 className="text-white mb-5 leading-[1.2]" style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>
                Wellness is a ritual,<br />not a routine.
              </h2>
              <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-sm">
                Every product we make begins with a single question: does this serve the person who will use it? We source from the world's finest growers, partner with artisan producers, and craft with the kind of precision that turns daily habits into moments of genuine nourishment.
              </p>
              <button
                onClick={() => onNavigate('about')}
                className="self-start flex items-center gap-2 text-[#C9A227] text-sm font-medium hover:gap-3 transition-all duration-200"
              >
                Our Story <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="py-16 md:py-20 bg-[#F8F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="text-[10px] tracking-[0.25em] uppercase text-[#C9A227] mb-3">Most Loved</div>
              <h2 className="text-[#123524]" style={{ fontFamily: "'Playfair Display', serif" }}>Best Sellers</h2>
            </div>
            <button
              onClick={() => onNavigate('shop')}
              className="hidden sm:flex items-center gap-2 text-sm text-[#123524] hover:text-[#C9A227] transition-colors"
            >
              View All <ArrowRight size={15} />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {bestSellers.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onViewProduct={onViewProduct}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={wishlist.includes(product.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* RECIPES TEASER */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-[10px] tracking-[0.25em] uppercase text-[#C9A227] mb-3">Craft Your Own</div>
            <h2 className="text-[#123524] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Recipes & Rituals</h2>
            <p className="text-[#123524]/55 text-sm max-w-md mx-auto">
              Each product comes with curated recipes. Here are some community favourites.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Ceremonial Matcha Latte',
                time: '5 min',
                image: 'https://images.unsplash.com/photo-1610622930110-3c076902312a?w=600&h=400&fit=crop&auto=format',
                tag: 'Morning Ritual',
              },
              {
                title: 'Himalayan Honey Lemon Ginger Shot',
                time: '3 min',
                image: 'https://images.unsplash.com/photo-1471943311424-646960669fbc?w=600&h=400&fit=crop&auto=format',
                tag: 'Immunity Boost',
              },
              {
                title: 'Velvet Hot Chocolate Float',
                time: '8 min',
                image: 'https://images.unsplash.com/photo-1637572815755-c4b80092dce1?w=600&h=400&fit=crop&auto=format',
                tag: 'Evening Indulgence',
              },
            ].map(recipe => (
              <div
                key={recipe.title}
                className="group relative rounded-xl overflow-hidden cursor-pointer bg-[#F8F5F0]"
                onClick={() => onNavigate('blog')}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] text-[#C9A227] tracking-widest uppercase">{recipe.tag}</span>
                    <span className="text-[10px] text-[#123524]/40">{recipe.time}</span>
                  </div>
                  <h3 className="text-[#123524] text-base leading-snug" style={{ fontFamily: "'Playfair Display', serif", fontSize: '15px' }}>
                    {recipe.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 md:py-20 bg-[#123524] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-[10px] tracking-[0.25em] uppercase text-[#C9A227] mb-3">Community Voices</div>
            <h2 className="text-white" style={{ fontFamily: "'Playfair Display', serif" }}>What They're Saying</h2>
          </div>

          <div className="relative">
            <div className="max-w-3xl mx-auto text-center px-10">
              <div className="flex justify-center gap-0.5 mb-6">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} size={18} className="text-[#C9A227]" fill="currentColor" />
                ))}
              </div>
              <blockquote className="text-white/90 text-lg md:text-xl leading-relaxed mb-8 transition-all duration-500" style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}>
                "{testimonials[testimonialsIdx].text}"
              </blockquote>
              <div className="flex flex-col items-center gap-2">
                <img
                  src={testimonials[testimonialsIdx].avatar}
                  alt={testimonials[testimonialsIdx].name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-[#C9A227]/40"
                />
                <div>
                  <div className="text-white font-medium text-sm">{testimonials[testimonialsIdx].name}</div>
                  <div className="text-white/40 text-xs">{testimonials[testimonialsIdx].location} · {testimonials[testimonialsIdx].product}</div>
                </div>
              </div>
            </div>

            <button onClick={prevTestimonial} className="absolute left-0 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all">
              <ChevronLeft size={18} />
            </button>
            <button onClick={nextTestimonial} className="absolute right-0 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all">
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="flex justify-center gap-1.5 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setTestimonialsIdx(i)}
                className={`rounded-full transition-all duration-300 ${i === testimonialsIdx ? 'w-5 h-1.5 bg-[#C9A227]' : 'w-1.5 h-1.5 bg-white/25'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAM FEED */}
      <section className="py-16 md:py-20 bg-[#F8F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-[10px] tracking-[0.25em] uppercase text-[#C9A227] mb-3">@singlespoon</div>
            <h2 className="text-[#123524] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Follow the Ritual</h2>
            <p className="text-[#123524]/50 text-sm">Share yours with #SingleSpoon</p>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
            {instagramPhotos.map((photo, i) => (
              <div key={i} className="aspect-square overflow-hidden rounded-xl group cursor-pointer relative">
                <img src={photo} alt={`Instagram ${i+1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-[#123524]/0 group-hover:bg-[#123524]/30 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-xs">View</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="text-[10px] tracking-[0.25em] uppercase text-[#C9A227] mb-3">From the Journal</div>
              <h2 className="text-[#123524]" style={{ fontFamily: "'Playfair Display', serif" }}>Wisdom & Recipes</h2>
            </div>
            <button
              onClick={() => onNavigate('blog')}
              className="hidden sm:flex items-center gap-2 text-sm text-[#123524] hover:text-[#C9A227] transition-colors"
            >
              All Articles <ArrowRight size={15} />
            </button>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {blogPosts.slice(0, 2).map(post => (
              <div
                key={post.id}
                className="group flex gap-4 bg-[#F8F5F0] rounded-xl overflow-hidden cursor-pointer hover:shadow-[0_4px_20px_rgba(18,53,36,0.08)] transition-all duration-300"
                onClick={() => onNavigate('blog')}
              >
                <div className="w-36 flex-shrink-0 overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="py-4 pr-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[9px] tracking-widest uppercase text-[#C9A227]">{post.category}</span>
                      <span className="text-[9px] text-[#123524]/30">· {post.readTime} read</span>
                    </div>
                    <h3 className="text-[#123524] leading-snug mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: '14px' }}>
                      {post.title}
                    </h3>
                    <p className="text-[#123524]/50 text-xs leading-relaxed line-clamp-2">{post.excerpt}</p>
                  </div>
                  <div className="text-[10px] text-[#123524]/35 mt-2">{post.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-16 md:py-20 bg-[#C9A227]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-[10px] tracking-[0.25em] uppercase text-[#123524]/60 mb-4">Join the Community</div>
          <h2 className="text-[#123524] mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}>
            Your wellness journey begins with one spoon.
          </h2>
          <p className="text-[#123524]/65 text-sm mb-8 leading-relaxed">
            Subscribe for exclusive recipes, early access to new products, and 15% off your first order.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-5 py-3.5 bg-white/80 rounded-lg text-sm text-[#123524] placeholder:text-[#123524]/40 outline-none border border-transparent focus:border-[#123524]/30 transition-colors"
            />
            <button className="px-7 py-3.5 bg-[#123524] text-white rounded-lg text-sm font-medium hover:bg-[#1a4a31] transition-colors whitespace-nowrap">
              Get 15% Off
            </button>
          </div>
          <p className="text-[10px] text-[#123524]/40 mt-3">No spam. Unsubscribe anytime. We respect your inbox.</p>
        </div>
      </section>
    </div>
  );
}
