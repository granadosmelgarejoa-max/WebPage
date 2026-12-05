/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { AudienceGroup, Product, ProductCategory, PRODUCTS } from './data/products';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CatalogSection } from './components/CatalogSection';
import { AboutSection } from './components/AboutSection';
import { ChatbotSection } from './components/ChatbotSection';
import { ContactMessagesSection } from './components/ContactMessagesSection';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer, CartItem } from './components/CartDrawer';

const CART_STORAGE_KEY = 'kryron_cart_v1';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | ProductCategory>('Todos');
  const [selectedAudience, setSelectedAudience] = useState<'Todos' | AudienceGroup>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [toastText, setToastText] = useState<string | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const chatInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage errors
    }
  }, [cartItems]);

  const showToast = (msg: string) => {
    setToastText(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastText(null);
    }, 2400);
  };

  const handleAddToCart = (product: Product, size?: string) => {
    const chosenSize = size || product.sizes[0] || 'Única';
    setCartItems((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.size === chosenSize
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.size === chosenSize
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, size: chosenSize, quantity: 1 }];
    });
    showToast(`${product.name} (${chosenSize}) agregado al carrito`);
  };

  const handleUpdateQty = (productId: string, size: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, size: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.size === size))
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleHeroCategorySelect = (category: ProductCategory) => {
    setSelectedCategory(category);
    const catalogEl = document.getElementById('catalogo');
    catalogEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFocusChatbot = () => {
    const chatEl = document.getElementById('chatbot');
    chatEl?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      chatInputRef.current?.focus();
    }, 350);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-slate-100">
      <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      <main className="flex-1">
        <HeroSection
          onSelectCategory={handleHeroCategorySelect}
          onFocusChatbot={handleFocusChatbot}
        />

        <CatalogSection
          products={PRODUCTS}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedAudience={selectedAudience}
          onSelectAudience={setSelectedAudience}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onViewDetails={setActiveProduct}
          onQuickAdd={(product) => handleAddToCart(product)}
        />

        <AboutSection />

        <ChatbotSection
          inputRef={chatInputRef}
          onViewProduct={setActiveProduct}
          onAddToCart={(product) => handleAddToCart(product)}
        />

        <ContactMessagesSection />
      </main>

      <Footer />

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {toastText && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-xl border border-sky-400/40 bg-[#0F172A] px-4 py-3 text-xs font-semibold text-white shadow-xl"
        >
          <Check className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />
          <span>{toastText}</span>
        </div>
      )}
    </div>
  );
}
