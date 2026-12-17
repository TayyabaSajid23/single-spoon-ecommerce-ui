import { useState, useEffect } from "react";
import { Search, ShoppingBag, Heart, User, Menu, X, ChevronDown } from "lucide-react";

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onNavigate: (page: string) => void;
  onCartOpen: () => void;
  onAuthOpen: () => void;
  currentPage: string;
}

export function Navbar({ cartCount, wishlistCount, onNavigate, onCartOpen, onAuthOpen, currentPage }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHero = currentPage === 'home';

  const navLinks = [
    { label: 'Shop', page: 'shop' },
    { label: 'Recipes', page: 'recipes' },
    { label: 'Blog', page: 'blog' },
    { label: 'About', page: 'about' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || !isHero || mobileOpen
            ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_20px_rgba(18,53,36,0.08)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 group"
            >
              <div className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #123524, #2d6a4f)' }}>
                <span className="text-[#C9A227] text-sm">𝒮</span>
              </div>
              <div className={`transition-colors duration-300 ${scrolled || !isHero ? 'text-[#123524]' : 'text-white'}`}>
                <div className="font-playfair text-lg leading-none tracking-wide">Single Spoon</div>
                <div className="text-[9px] tracking-[0.18em] uppercase opacity-60 leading-none mt-0.5">Luxury Wellness</div>
              </div>
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map(link => (
                <button
                  key={link.page}
                  onClick={() => onNavigate(link.page)}
                  className={`text-sm tracking-wide transition-all duration-200 relative group ${
                    scrolled || !isHero ? 'text-[#123524]' : 'text-white/90'
                  } hover:opacity-100 ${currentPage === link.page ? 'opacity-100' : 'opacity-70'}`}
                >
                  {link.label}
                  <span className={`absolute -bottom-0.5 left-0 h-px bg-[#C9A227] transition-all duration-200 ${
                    currentPage === link.page ? 'w-full' : 'w-0 group-hover:w-full'
                  }`} />
                </button>
              ))}
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-1 md:gap-2">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className={`p-2 rounded-full transition-all duration-200 ${
                  scrolled || !isHero
                    ? 'text-[#123524] hover:bg-[#123524]/8'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <Search size={18} />
              </button>

              <button
                onClick={() => onNavigate('wishlist')}
                className={`p-2 rounded-full relative transition-all duration-200 ${
                  scrolled || !isHero
                    ? 'text-[#123524] hover:bg-[#123524]/8'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <Heart size={18} />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-[#C9A227] text-[#123524] rounded-full text-[8px] font-bold flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button
                onClick={onAuthOpen}
                className={`hidden md:flex p-2 rounded-full transition-all duration-200 ${
                  scrolled || !isHero
                    ? 'text-[#123524] hover:bg-[#123524]/8'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <User size={18} />
              </button>

              <button
                onClick={onCartOpen}
                className={`p-2 rounded-full relative transition-all duration-200 ${
                  scrolled || !isHero
                    ? 'text-[#123524] hover:bg-[#123524]/8'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <ShoppingBag size={18} />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-[#C9A227] text-[#123524] rounded-full text-[8px] font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={`md:hidden p-2 rounded-full transition-all duration-200 ${
                  scrolled || !isHero
                    ? 'text-[#123524] hover:bg-[#123524]/8'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {/* Search Bar */}
          {searchOpen && (
            <div className="py-3 pb-4 border-t border-[#123524]/8">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#123524]/40" />
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search matcha, honey, chai..."
                  className="w-full pl-9 pr-4 py-2.5 bg-[#F8F5F0] rounded-lg text-sm text-[#123524] placeholder:text-[#123524]/40 outline-none border border-[#123524]/10 focus:border-[#C9A227]/40 transition-colors"
                />
              </div>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-[#123524]/8">
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map(link => (
                <button
                  key={link.page}
                  onClick={() => { onNavigate(link.page); setMobileOpen(false); }}
                  className={`text-left px-3 py-3 rounded-lg text-sm transition-colors ${
                    currentPage === link.page
                      ? 'bg-[#123524]/8 text-[#123524] font-medium'
                      : 'text-[#123524]/70 hover:bg-[#123524]/5'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="mt-2 pt-2 border-t border-[#123524]/8">
                <button
                  onClick={() => { onAuthOpen(); setMobileOpen(false); }}
                  className="w-full text-left px-3 py-3 rounded-lg text-sm text-[#123524]/70 hover:bg-[#123524]/5 transition-colors flex items-center gap-2"
                >
                  <User size={16} /> My Account
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Announcement Bar */}
      <div className="bg-[#123524] text-white text-center py-2 px-4 text-xs tracking-widest uppercase">
        Free shipping on orders above ₹999 · Use code <span className="text-[#C9A227] font-semibold">SPOON10</span> for 10% off
      </div>
    </>
  );
}
