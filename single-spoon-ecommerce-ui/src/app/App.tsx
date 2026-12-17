import { useState, useEffect } from "react";
import { Toaster } from "sonner";
import { toast } from "sonner";

import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { CartDrawer, CartItem } from "./components/CartDrawer";
import { AuthModal } from "./components/AuthModal";

import { LandingPage } from "./components/pages/LandingPage";
import { ShopPage } from "./components/pages/ShopPage";
import { ProductDetailPage } from "./components/pages/ProductDetailPage";
import { CheckoutPage } from "./components/pages/CheckoutPage";
import { OrderTrackingPage } from "./components/pages/OrderTrackingPage";
import { AccountDashboard } from "./components/pages/AccountDashboard";
import { AdminDashboard } from "./components/pages/AdminDashboard";
import { BlogPage, AboutPage, FAQPage, ContactPage, WishlistPage } from "./components/pages/SupportingPages";

import { products, Product } from "./data";

type Page =
  | 'home' | 'shop' | 'product' | 'checkout' | 'order-tracking'
  | 'account' | 'admin' | 'blog' | 'about' | 'faq' | 'contact'
  | 'wishlist' | 'recipes';

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(['p1', 'p4']);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  const navigate = (p: string) => setPage(p as Page);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      if (existing) {
        return prev.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { product, quantity: 1 }];
    });
    toast.success(`${product.name} added to cart`, {
      description: '₹' + product.price.toFixed(2),
      duration: 2000,
    });
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCartItems(prev => {
      const item = prev.find(i => i.product.id === productId);
      if (item && item.quantity + delta <= 0) {
        return prev.filter(i => i.product.id !== productId);
      }
      return prev.map(i => i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i);
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(i => i.product.id !== productId));
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      const isIn = prev.includes(productId);
      if (isIn) {
        toast('Removed from wishlist', { duration: 1500 });
        return prev.filter(id => id !== productId);
      }
      toast.success('Added to wishlist ♥', { duration: 1500 });
      return [...prev, productId];
    });
  };

  const viewProduct = (product: Product) => {
    setSelectedProduct(product);
    setPage('product');
  };

  const cartCount = cartItems.reduce((s, i) => s + i.quantity, 0);

  const renderPage = () => {
    switch (page) {
      case 'home':
        return (
          <LandingPage
            onNavigate={navigate}
            onViewProduct={viewProduct}
            onAddToCart={addToCart}
            onToggleWishlist={toggleWishlist}
            wishlist={wishlist}
          />
        );

      case 'shop':
        return (
          <ShopPage
            onViewProduct={viewProduct}
            onAddToCart={addToCart}
            onToggleWishlist={toggleWishlist}
            wishlist={wishlist}
          />
        );

      case 'product':
        if (!selectedProduct) return null;
        return (
          <ProductDetailPage
            product={selectedProduct}
            onAddToCart={addToCart}
            onToggleWishlist={toggleWishlist}
            onViewProduct={viewProduct}
            onBack={() => navigate('shop')}
            wishlist={wishlist}
          />
        );

      case 'checkout':
        return (
          <CheckoutPage
            cartItems={cartItems}
            onOrderPlaced={() => {
              setCartItems([]);
              navigate('order-tracking');
            }}
            onBack={() => navigate('shop')}
          />
        );

      case 'order-tracking':
        return <OrderTrackingPage onNavigate={navigate} />;

      case 'account':
        return <AccountDashboard onNavigate={navigate} wishlist={wishlist} />;

      case 'admin':
        return <AdminDashboard />;

      case 'blog':
      case 'recipes':
        return <BlogPage onNavigate={navigate} />;

      case 'about':
        return <AboutPage onNavigate={navigate} />;

      case 'faq':
        return <FAQPage />;

      case 'contact':
        return <ContactPage />;

      case 'wishlist':
        return (
          <WishlistPage
            wishlist={wishlist}
            products={products}
            onAddToCart={addToCart}
            onToggleWishlist={toggleWishlist}
            onViewProduct={viewProduct}
            onNavigate={navigate}
          />
        );

      default:
        return null;
    }
  };

  const isAdmin = page === 'admin';

  return (
    <div className="min-h-screen bg-[#F8F5F0]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#fff',
            color: '#123524',
            border: '1px solid rgba(18,53,36,0.1)',
            borderRadius: '12px',
            fontSize: '13px',
          },
        }}
      />

      {!isAdmin && (
        <Navbar
          cartCount={cartCount}
          wishlistCount={wishlist.length}
          onNavigate={navigate}
          onCartOpen={() => setCartOpen(true)}
          onAuthOpen={() => setAuthOpen(true)}
          currentPage={page}
        />
      )}

      {/* Announcement Bar offset for non-admin pages */}
      {!isAdmin && <div className="h-8" />}

      <main>
        {renderPage()}
      </main>

      {!isAdmin && page !== 'admin' && (
        <Footer onNavigate={navigate} />
      )}

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={() => navigate('checkout')}
      />

      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onSuccess={() => {
          setIsLoggedIn(true);
          toast.success('Welcome back!', { description: 'You\'re now signed in.' });
        }}
      />

      {/* Quick Admin Access Bar */}
      {!isAdmin && (
        <div className="fixed bottom-4 right-4 z-40">
          <button
            onClick={() => navigate(page === 'admin' ? 'home' : 'admin')}
            className="px-3 py-2 bg-[#0e2a1c] text-[#C9A227] rounded-xl text-[10px] font-medium shadow-lg hover:bg-[#123524] transition-colors flex items-center gap-1.5"
          >
            <span className="text-[11px]">⚙</span> Admin
          </button>
        </div>
      )}
    </div>
  );
}
