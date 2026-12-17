import { useState } from "react";
import { ChevronDown, ArrowRight, Mail, Phone, MapPin, Clock, Send, Star, Bookmark, User } from "lucide-react";
import { blogPosts } from "../../data";

// ======================== BLOG PAGE ========================
export function BlogPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Rituals', 'Sourcing', 'Wellness', 'Science', 'Recipes'];

  return (
    <div className="min-h-screen bg-[#F8F5F0] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="text-[10px] tracking-[0.25em] uppercase text-[#C9A227] mb-3">The Single Spoon Journal</div>
          <h1 className="text-[#123524] mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.5rem' }}>Wisdom, Recipes & Rituals</h1>
          <p className="text-[#123524]/55 text-sm max-w-lg mx-auto">
            Explore the stories behind our ingredients, guided recipes to elevate your practice, and the science of wellness.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 justify-center flex-wrap mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs transition-all ${
                activeCategory === cat
                  ? 'bg-[#123524] text-white'
                  : 'bg-white text-[#123524]/60 border border-[#123524]/10 hover:border-[#123524]/25'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        <div
          className="group relative rounded-2xl overflow-hidden cursor-pointer mb-8 bg-white hover:shadow-[0_8px_40px_rgba(18,53,36,0.10)] transition-all duration-300"
          onClick={() => {}}
        >
          <div className="grid md:grid-cols-2">
            <div className="aspect-[4/3] md:aspect-auto overflow-hidden">
              <img
                src={blogPosts[0].image}
                alt={blogPosts[0].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[10px] tracking-widest uppercase text-[#C9A227]">{blogPosts[0].category}</span>
                <span className="text-[10px] text-[#123524]/30">· {blogPosts[0].readTime} read</span>
                <span className="text-[10px] px-2 py-0.5 bg-[#123524] text-white rounded-full">Featured</span>
              </div>
              <h2 className="text-[#123524] mb-4 leading-snug" style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem' }}>
                {blogPosts[0].title}
              </h2>
              <p className="text-[#123524]/60 text-sm leading-relaxed mb-6">{blogPosts[0].excerpt}</p>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-[#123524] rounded-full flex items-center justify-center">
                  <span className="text-[#C9A227] text-xs font-bold">{blogPosts[0].author[0]}</span>
                </div>
                <div>
                  <div className="text-xs font-medium text-[#123524]">{blogPosts[0].author}</div>
                  <div className="text-[10px] text-[#123524]/40">{blogPosts[0].date}</div>
                </div>
                <div className="ml-auto flex items-center gap-1 text-[#C9A227] text-xs font-medium">
                  Read more <ArrowRight size={13} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {blogPosts.map(post => (
            <div
              key={post.id}
              className="group bg-white rounded-xl overflow-hidden cursor-pointer hover:shadow-[0_4px_20px_rgba(18,53,36,0.08)] transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[9px] tracking-widest uppercase text-[#C9A227]">{post.category}</span>
                  <span className="text-[9px] text-[#123524]/30">· {post.readTime}</span>
                </div>
                <h3 className="text-[#123524] mb-2 leading-snug" style={{ fontFamily: "'Playfair Display', serif", fontSize: '1rem' }}>{post.title}</h3>
                <p className="text-[#123524]/55 text-xs leading-relaxed line-clamp-2 mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-[#123524] rounded-full flex items-center justify-center">
                      <span className="text-[#C9A227] text-[9px] font-bold">{post.author[0]}</span>
                    </div>
                    <span className="text-[10px] text-[#123524]/45">{post.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-1 text-[#123524]/25 hover:text-[#123524]/50 transition-colors"><Bookmark size={13} /></button>
                    <span className="text-[9px] text-[#123524]/30">{post.date}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ======================== ABOUT PAGE ========================
export function AboutPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const milestones = [
    { year: '2019', event: 'Founded in Mumbai with a single product: ceremonial-grade matcha sourced from Uji, Japan.' },
    { year: '2021', event: 'Expanded to 8 product categories. Partnered with Himalayan beekeepers for our raw wildflower honey.' },
    { year: '2023', event: 'Launched our loyalty programme and shipped to 25+ countries. Named Best Wellness Brand by Vogue India.' },
    { year: '2025', event: 'Introduced the Subscription Ritual — personalised monthly deliveries tailored to your wellness goals.' },
    { year: '2026', event: 'Opened our first flagship experience store in Bandra, Mumbai. 50,000 happy customers and counting.' },
  ];

  const team = [
    { name: 'Kavita Rao', role: 'Founder & CEO', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&auto=format' },
    { name: 'Dhruv Malhotra', role: 'Head of Sourcing', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&auto=format' },
    { name: 'Dr. Sana Patel', role: 'Chief Wellness Officer', img: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&auto=format' },
    { name: 'Arjun Mehta', role: 'Head of Design', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&auto=format' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F5F0] pt-20">
      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1597066371673-2088a5c19802?w=1400&h=600&fit=crop&auto=format"
          alt="Single Spoon story"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#123524]/70 flex items-center justify-center">
          <div className="text-center">
            <div className="text-[10px] tracking-[0.25em] uppercase text-[#C9A227] mb-3">Our Story</div>
            <h1 className="text-white" style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
              A ritual in every spoon.
            </h1>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-[10px] tracking-[0.25em] uppercase text-[#C9A227] mb-4">Our Mission</div>
          <p className="text-[#123524] leading-relaxed" style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.1rem, 2vw, 1.4rem)' }}>
            "We believe wellness should never be a compromise. Every product we create begins with one uncompromising question: is this the absolute best version of what it can be?"
          </p>
          <div className="mt-4 text-xs text-[#123524]/45">— Kavita Rao, Founder</div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-20 bg-[#F8F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-[10px] tracking-[0.25em] uppercase text-[#C9A227] mb-3">What We Stand For</div>
            <h2 className="text-[#123524]" style={{ fontFamily: "'Playfair Display', serif" }}>Our Values</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { title: 'Radical Transparency', desc: 'We share every detail about where our ingredients come from, who grew them, and how they were processed. No secrets, no shortcuts.' },
              { title: 'Purposeful Sourcing', desc: 'Every ingredient has a story. We work directly with farmers, cooperatives, and artisans, paying fair prices and building long-term relationships.' },
              { title: 'Zero Compromise Quality', desc: 'We test every batch. If it doesn\'t meet our standards, it doesn\'t ship. Period. No exceptions, no excuses.' },
            ].map(({ title, desc }) => (
              <div key={title} className="bg-white rounded-xl p-7 border border-[#123524]/8">
                <div className="w-8 h-0.5 bg-[#C9A227] mb-5" />
                <h3 className="text-[#123524] mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem' }}>{title}</h3>
                <p className="text-[#123524]/60 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-[10px] tracking-[0.25em] uppercase text-[#C9A227] mb-3">Our Journey</div>
            <h2 className="text-[#123524]" style={{ fontFamily: "'Playfair Display', serif" }}>Milestones</h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-[#123524]/10" />
            <div className="space-y-8">
              {milestones.map(({ year, event }) => (
                <div key={year} className="flex gap-6 items-start">
                  <div className="w-16 text-right flex-shrink-0">
                    <span className="text-sm font-semibold text-[#C9A227]">{year}</span>
                  </div>
                  <div className="w-3 h-3 bg-[#C9A227] rounded-full flex-shrink-0 mt-1 z-10 relative" />
                  <div className="flex-1">
                    <p className="text-sm text-[#123524]/70 leading-relaxed">{event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-20 bg-[#123524]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-[10px] tracking-[0.25em] uppercase text-[#C9A227] mb-3">The People</div>
            <h2 className="text-white" style={{ fontFamily: "'Playfair Display', serif" }}>Our Team</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {team.map(({ name, role, img }) => (
              <div key={name} className="text-center group">
                <div className="w-24 h-24 rounded-full mx-auto overflow-hidden mb-3 ring-2 ring-white/10 group-hover:ring-[#C9A227]/50 transition-all">
                  <img src={img} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="font-playfair text-white text-sm">{name}</div>
                <div className="text-[10px] text-white/45 mt-0.5">{role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ======================== FAQ PAGE ========================
export function FAQPage() {
  const [open, setOpen] = useState<number | null>(null);

  const faqs = [
    { q: 'Do you ship internationally?', a: 'Yes, we ship to 25+ countries. International shipping rates and delivery times vary by destination. All orders are tracked and insured.' },
    { q: 'Are all your products certified organic?', a: 'Yes. Every product is certified organic by India Organic/NPOP or the relevant authority for its country of origin. Certificates are available on request.' },
    { q: 'How does the subscription service work?', a: 'Subscribe to any product and receive it monthly at a 15% discount. Pause, skip, or cancel at any time from your account dashboard — no penalties, no questions.' },
    { q: 'What is your return policy?', a: 'We offer 30-day no-questions-asked returns. If you\'re not satisfied, contact us at hello@singlespoon.in and we\'ll arrange a return and full refund within 3-5 business days.' },
    { q: 'How do I redeem Spoon Points?', a: 'Log in to your account, go to Rewards, and click Redeem. Your points convert to a discount code (₹1 per point) that you can apply at checkout.' },
    { q: 'How is your matcha different from other brands?', a: 'Our ceremonial matcha is stone-ground from first-harvest, shade-grown tencha leaves from the Uji region of Japan. We import directly from the farm, with zero intermediaries, which means fresher product and total traceability.' },
    { q: 'Can I use the products during pregnancy?', a: 'Please consult your healthcare provider. Some products contain caffeine or active botanicals. We always recommend speaking to your doctor before introducing new supplements during pregnancy.' },
    { q: 'Do you offer corporate gifting?', a: 'Yes! Our gift boxes are popular for corporate wellness programmes. Email us at corporate@singlespoon.in for bulk pricing and custom branding options.' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F5F0] pt-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center mb-10">
          <div className="text-[10px] tracking-[0.25em] uppercase text-[#C9A227] mb-3">Help Centre</div>
          <h1 className="text-[#123524] mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.2rem' }}>Frequently Asked Questions</h1>
          <p className="text-[#123524]/55 text-sm">Can't find what you're looking for? Email us at hello@singlespoon.in</p>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-xl border border-[#123524]/8 overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-[#F8F5F0]/50 transition-colors"
              >
                <span className="text-sm font-medium text-[#123524] pr-4">{faq.q}</span>
                <ChevronDown size={15} className={`text-[#123524]/40 flex-shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`} />
              </button>
              {open === i && (
                <div className="px-5 pb-5 text-sm text-[#123524]/65 leading-relaxed border-t border-[#123524]/5">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 bg-[#123524] rounded-2xl p-7 text-center">
          <div className="font-playfair text-white text-xl mb-2">Still have questions?</div>
          <p className="text-white/55 text-sm mb-5">Our team is available Mon–Sat, 9 AM – 6 PM IST.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="mailto:hello@singlespoon.in" className="flex items-center gap-2 px-5 py-2.5 bg-[#C9A227] text-[#123524] rounded-xl text-sm font-semibold hover:bg-[#e8c75e] transition-colors">
              <Mail size={14} /> Email Us
            </a>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-white/10 text-white rounded-xl text-sm hover:bg-white/20 transition-colors">
              <Phone size={14} /> +91 98765 43210
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ======================== CONTACT PAGE ========================
export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F5F0] pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center mb-10">
          <div className="text-[10px] tracking-[0.25em] uppercase text-[#C9A227] mb-3">Get in Touch</div>
          <h1 className="text-[#123524]" style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.2rem' }}>Contact Us</h1>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Info */}
          <div className="space-y-4">
            {[
              { icon: Mail, title: 'Email', line1: 'hello@singlespoon.in', line2: 'We reply within 24 hours' },
              { icon: Phone, title: 'Phone', line1: '+91 98765 43210', line2: 'Mon–Sat · 9 AM – 6 PM IST' },
              { icon: MapPin, title: 'Office', line1: '12, Linking Road, Bandra', line2: 'Mumbai — 400050' },
              { icon: Clock, title: 'Hours', line1: 'Mon–Sat: 9 AM – 6 PM', line2: 'Sunday: 10 AM – 3 PM' },
            ].map(({ icon: Icon, title, line1, line2 }) => (
              <div key={title} className="bg-white rounded-xl border border-[#123524]/8 p-4 flex items-start gap-3">
                <div className="w-9 h-9 bg-[#123524]/6 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon size={15} className="text-[#123524]" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#123524] uppercase tracking-wider mb-0.5">{title}</div>
                  <div className="text-sm text-[#123524]/70">{line1}</div>
                  <div className="text-xs text-[#123524]/40">{line2}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="md:col-span-2">
            {sent ? (
              <div className="bg-white rounded-2xl border border-[#123524]/8 p-10 text-center">
                <div className="w-16 h-16 bg-[#123524] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send size={24} className="text-[#C9A227]" />
                </div>
                <div className="font-playfair text-[#123524] text-xl mb-2">Message Sent!</div>
                <p className="text-[#123524]/55 text-sm">Thank you for reaching out. We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#123524]/8 p-6 space-y-4">
                <h2 className="font-playfair text-[#123524] text-xl mb-2">Send a Message</h2>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-[#123524]/50 mb-1.5">Your Name</label>
                    <input type="text" required className="w-full px-4 py-3 bg-[#F8F5F0] rounded-xl text-sm text-[#123524] placeholder:text-[#123524]/30 outline-none border border-[#123524]/8 focus:border-[#C9A227]/40 transition-colors" placeholder="Priya Sharma" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} />
                  </div>
                  <div>
                    <label className="block text-xs text-[#123524]/50 mb-1.5">Email Address</label>
                    <input type="email" required className="w-full px-4 py-3 bg-[#F8F5F0] rounded-xl text-sm text-[#123524] placeholder:text-[#123524]/30 outline-none border border-[#123524]/8 focus:border-[#C9A227]/40 transition-colors" placeholder="priya@email.com" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-[#123524]/50 mb-1.5">Subject</label>
                  <select className="w-full px-4 py-3 bg-[#F8F5F0] rounded-xl text-sm text-[#123524] outline-none border border-[#123524]/8 focus:border-[#C9A227]/40 transition-colors" value={form.subject} onChange={e => setForm(f => ({...f, subject: e.target.value}))}>
                    <option value="">Select a topic</option>
                    <option>Order enquiry</option>
                    <option>Product question</option>
                    <option>Returns & refunds</option>
                    <option>Corporate gifting</option>
                    <option>Press & media</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#123524]/50 mb-1.5">Message</label>
                  <textarea required rows={5} className="w-full px-4 py-3 bg-[#F8F5F0] rounded-xl text-sm text-[#123524] placeholder:text-[#123524]/30 outline-none border border-[#123524]/8 focus:border-[#C9A227]/40 transition-colors resize-none" placeholder="How can we help you?" value={form.message} onChange={e => setForm(f => ({...f, message: e.target.value}))} />
                </div>
                <button type="submit" className="w-full py-3.5 bg-[#123524] text-white rounded-xl text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#1a4a31] transition-all active:scale-[0.98]">
                  Send Message <ArrowRight size={15} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ======================== WISHLIST PAGE ========================
export function WishlistPage({ wishlist, products: allProducts, onAddToCart, onToggleWishlist, onViewProduct, onNavigate }: any) {
  const wishlistProducts = allProducts.filter((p: any) => wishlist.includes(p.id));

  return (
    <div className="min-h-screen bg-[#F8F5F0] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <div className="text-[10px] tracking-[0.25em] uppercase text-[#C9A227] mb-2">Saved Items</div>
          <h1 className="text-[#123524]" style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem' }}>
            Your Wishlist {wishlistProducts.length > 0 && <span className="text-[#123524]/30">({wishlistProducts.length})</span>}
          </h1>
        </div>

        {wishlistProducts.length === 0 ? (
          <div className="py-24 text-center">
            <div className="w-20 h-20 bg-white border border-[#123524]/8 rounded-full flex items-center justify-center mx-auto mb-5">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#123524]/20">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </div>
            <div className="font-playfair text-[#123524] text-xl mb-2">Your wishlist is empty</div>
            <p className="text-[#123524]/45 text-sm mb-6">Save your favourite products by clicking the heart icon.</p>
            <button onClick={() => onNavigate('shop')} className="px-7 py-3 bg-[#123524] text-white rounded-xl text-sm font-medium hover:bg-[#1a4a31] transition-colors">
              Explore Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {wishlistProducts.map((product: any) => (
              <div key={product.id} className="group bg-white rounded-xl overflow-hidden border border-[#123524]/6 hover:shadow-[0_8px_40px_rgba(18,53,36,0.1)] transition-all duration-300">
                <div className="aspect-[4/5] bg-[#F8F5F0] overflow-hidden cursor-pointer" onClick={() => onViewProduct(product)}>
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-4">
                  <div className="text-[9px] tracking-widest uppercase text-[#123524]/40 mb-1">{product.category}</div>
                  <div className="font-playfair text-[#123524] text-sm leading-snug mb-3">{product.name}</div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#123524]">₹{product.price}</span>
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => onToggleWishlist(product.id)}
                        className="w-7 h-7 rounded-lg bg-red-50 text-red-400 flex items-center justify-center text-xs hover:bg-red-100 transition-colors"
                        title="Remove"
                      >✕</button>
                      <button
                        onClick={() => onAddToCart(product)}
                        className="px-3 py-1 bg-[#123524] text-white text-xs rounded-lg hover:bg-[#1a4a31] transition-colors"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
