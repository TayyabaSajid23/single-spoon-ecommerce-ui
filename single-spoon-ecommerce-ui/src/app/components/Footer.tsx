import { Instagram, Twitter, Facebook, Youtube, ArrowRight, MapPin, Phone, Mail } from "lucide-react";
import { useState } from "react";

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer className="bg-[#0e2a1c] text-white">
      {/* Newsletter Strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center gap-6 justify-between">
          <div>
            <div className="font-playfair text-2xl text-white mb-1">Stay in the ritual.</div>
            <p className="text-white/50 text-sm">Recipes, launches, and wellness wisdom — in your inbox.</p>
          </div>
          {subscribed ? (
            <div className="flex items-center gap-2 text-[#C9A227]">
              <div className="w-5 h-5 rounded-full bg-[#C9A227]/20 flex items-center justify-center">✓</div>
              <span className="text-sm">You're on the list. Welcome.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex w-full md:w-auto">
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full md:w-72 px-4 py-3 bg-white/8 border border-white/15 rounded-l-lg text-sm text-white placeholder:text-white/35 outline-none focus:border-[#C9A227]/50 transition-colors"
              />
              <button
                type="submit"
                className="px-5 py-3 bg-[#C9A227] text-[#123524] text-sm font-semibold rounded-r-lg hover:bg-[#e8c75e] transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                Subscribe <ArrowRight size={14} />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #1a4a31, #2d6a4f)' }}>
                <span className="text-[#C9A227] text-base">𝒮</span>
              </div>
              <div>
                <div className="font-playfair text-xl text-white">Single Spoon</div>
                <div className="text-[9px] tracking-[0.18em] uppercase text-white/40">Luxury Wellness</div>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs mb-6">
              Crafted for those who believe wellness is a ritual, not a routine. Every product is sourced with intention, crafted with precision, and offered with care.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, label: 'Instagram' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Facebook, label: 'Facebook' },
                { icon: Youtube, label: 'YouTube' },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  className="w-8 h-8 rounded-full bg-white/8 hover:bg-[#C9A227]/20 hover:text-[#C9A227] flex items-center justify-center text-white/50 transition-all duration-200"
                  aria-label={label}
                >
                  <Icon size={14} />
                </button>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <div className="text-xs tracking-[0.15em] uppercase text-white/40 mb-4">Shop</div>
            <ul className="space-y-2.5">
              {['All Products', 'Matcha', 'Herbal Teas', 'Hot Chocolate', 'Honey', 'Coffee', 'Protein Mixes', 'Gift Boxes'].map(item => (
                <li key={item}>
                  <button
                    onClick={() => onNavigate('shop')}
                    className="text-sm text-white/60 hover:text-[#C9A227] transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <div className="text-xs tracking-[0.15em] uppercase text-white/40 mb-4">Company</div>
            <ul className="space-y-2.5">
              {[
                { label: 'About Us', page: 'about' },
                { label: 'Blog & Recipes', page: 'blog' },
                { label: 'Sustainability', page: 'about' },
                { label: 'Partnerships', page: 'about' },
                { label: 'Careers', page: 'about' },
                { label: 'Press', page: 'about' },
              ].map(item => (
                <li key={item.label}>
                  <button
                    onClick={() => onNavigate(item.page)}
                    className="text-sm text-white/60 hover:text-[#C9A227] transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <div className="text-xs tracking-[0.15em] uppercase text-white/40 mb-4">Support</div>
            <ul className="space-y-2.5">
              {[
                { label: 'FAQ', page: 'faq' },
                { label: 'Contact Us', page: 'contact' },
                { label: 'Track Order', page: 'order-tracking' },
                { label: 'Returns & Refunds', page: 'faq' },
                { label: 'Privacy Policy', page: 'about' },
                { label: 'Terms of Service', page: 'about' },
              ].map(item => (
                <li key={item.label}>
                  <button
                    onClick={() => onNavigate(item.page)}
                    className="text-sm text-white/60 hover:text-[#C9A227] transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-2 text-white/40 text-xs">
                <Mail size={12} />
                <span>hello@singlespoon.in</span>
              </div>
              <div className="flex items-center gap-2 text-white/40 text-xs">
                <Phone size={12} />
                <span>+91 98765 43210</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">
            © 2026 Single Spoon. All rights reserved. Made with intention.
          </p>
          <div className="flex items-center gap-3">
            {['Visa', 'Mastercard', 'UPI', 'PayPal', 'Apple Pay'].map(method => (
              <div key={method} className="px-2 py-1 bg-white/8 rounded text-[9px] text-white/40 tracking-wide">
                {method}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
