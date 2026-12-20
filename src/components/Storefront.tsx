"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Layers,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { CATEGORIES, PRODUCTS, type Product, type ProductCategory } from "@/data/products";

interface CartItem {
  key: string;
  productId: string;
  name: string;
  category: ProductCategory;
  image: string;
  examplePrice: number;
  size: string;
  colorway: string;
  quantity: number;
}

const CART_STORAGE_KEY = "highbrid_golf_cart_v1";

export default function Storefront() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProductCategory>("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalSize, setModalSize] = useState<string>("");
  const [modalColorway, setModalColorway] = useState<string>("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartHydrated, setCartHydrated] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutPreviewOpen, setCheckoutPreviewOpen] = useState(false);
  const [demoOrderPlaced, setDemoOrderPlaced] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const catalogRef = useRef<HTMLElement | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Hydrate cart from localStorage
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCart(parsed);
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      setCartHydrated(true);
    }
  }, []);

  // Persist cart to localStorage
  useEffect(() => {
    if (!cartHydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart, cartHydrated]);

  // Close overlays on Escape
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (selectedProduct) setSelectedProduct(null);
        else if (isCartOpen) setIsCartOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProduct, isCartOpen]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All") return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.examplePrice * item.quantity, 0),
    [cart]
  );

  function showToast(message: string) {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }

  function handleSelectCategory(cat: "All" | ProductCategory) {
    setActiveCategory(cat);
    if (catalogRef.current && window.innerWidth < 768) {
      catalogRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function openProductDetail(product: Product) {
    setSelectedProduct(product);
    setModalSize(product.sizes[0]);
    setModalColorway(product.colorways[0]);
  }

  function addItemToCart(product: Product, size: string, colorway: string, openDrawer = true) {
    const key = `${product.id}__${size}__${colorway}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          category: product.category,
          image: product.image,
          examplePrice: product.examplePrice,
          size,
          colorway,
          quantity: 1,
        },
      ];
    });
    setDemoOrderPlaced(false);
    setCheckoutPreviewOpen(false);
    showToast(`Added ${product.name} (${size}) to bag`);
    if (openDrawer) {
      setIsCartOpen(true);
    }
  }

  function updateQuantity(key: string, delta: number) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeItem(key: string) {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }

  function clearCart() {
    setCart([]);
    setCheckoutPreviewOpen(false);
    setDemoOrderPlaced(false);
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#0B120F]">
      {/* Top Preview Notice Banner */}
      <div className="bg-[#14532D] text-[#F7F6F2] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 text-center font-mono text-[11px] sm:text-xs tracking-[0.12em] uppercase leading-relaxed">
          Sample Catalog: Placeholder Designs &amp; Example Pricing · Pay-to-Order Preview Store
        </div>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-[#0B120F]/95 backdrop-blur-md text-[#F7F6F2] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F135] rounded"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-[#14532D] border border-[#C4F135]/40 font-display font-bold text-sm tracking-tight text-[#C4F135]">
              HB
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display font-bold text-lg sm:text-xl tracking-[0.16em] uppercase">
                HIGHBRID
              </span>
              <span className="font-mono text-[9px] tracking-[0.24em] text-[#9BA8A0] uppercase mt-0.5">
                PAY-TO-ORDER GOLF
              </span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-2" aria-label="Primary">
            <a
              href="#catalog"
              className="px-4 min-h-[44px] inline-flex items-center text-sm font-medium text-[#D6DDD8] hover:text-white transition-colors rounded-md"
            >
              Catalog
            </a>
            <a
              href="#how-it-works"
              className="px-4 min-h-[44px] inline-flex items-center text-sm font-medium text-[#D6DDD8] hover:text-white transition-colors rounded-md"
            >
              Pay-to-Order
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#catalog"
              className="md:hidden px-3 min-h-[44px] inline-flex items-center text-xs font-mono uppercase tracking-[0.12em] text-[#D6DDD8] hover:text-white rounded-md border border-white/15"
            >
              Shop
            </a>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open bag with ${totalItems} items`}
              data-testid="open-cart-button"
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 min-h-[44px] rounded-md bg-[#C4F135] text-[#0B120F] font-display font-bold text-xs sm:text-sm uppercase tracking-[0.08em] hover:bg-[#d5f861] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span>Bag</span>
              <span
                data-testid="cart-count"
                className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-[#0B120F] text-[#C4F135] font-mono text-xs font-semibold"
              >
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-[#0B120F] text-[#F7F6F2] overflow-hidden border-b border-white/10">
          <div className="absolute inset-0">
            <img
              src="/images/hero.jpg"
              alt="Modern golf driver and golf ball on an emerald fairway at sunrise"
              className="w-full h-full object-cover object-center opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B120F] via-[#0B120F]/85 to-[#0B120F]/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B120F] via-transparent to-transparent" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm mb-6">
                <span className="w-2 h-2 rounded-full bg-[#C4F135]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E6ECE8]">
                  Made After You Order · Zero Deadstock
                </span>
              </div>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[1.03] text-white">
                Tour-Grade Attitude.
                <br />
                <span className="text-[#C4F135]">Built On Demand.</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#CFD8D2] max-w-xl leading-relaxed">
                Highbrid pairs clean performance gear with bold fairway identity. Every cap,
                shirt, arm sleeve, and milled divot tool is crafted only after you place your
                order.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href="#catalog"
                  className="inline-flex items-center justify-center gap-2 px-6 min-h-[48px] rounded-md bg-[#C4F135] text-[#0B120F] font-display font-bold text-sm uppercase tracking-[0.1em] hover:bg-[#d5f861] transition-colors"
                >
                  <span>Browse Placeholder Drop</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-2 px-6 min-h-[48px] rounded-md bg-white/10 text-white border border-white/20 font-display font-semibold text-sm uppercase tracking-[0.1em] hover:bg-white/15 transition-colors"
                >
                  <span>How Pay-to-Order Works</span>
                </a>
              </div>

              <div className="mt-10 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9BA8A0]">
                    Model
                  </div>
                  <div className="font-display font-semibold text-sm text-white mt-1">
                    100% Pay-to-Order
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9BA8A0]">
                    Categories
                  </div>
                  <div className="font-display font-semibold text-sm text-white mt-1">
                    Hats, Shirts, Sleeves, Divot Tools
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9BA8A0]">
                    Store Status
                  </div>
                  <div className="font-display font-semibold text-sm text-[#C4F135] mt-1">
                    Sample Designs Preview
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Catalog Section */}
        <section
          id="catalog"
          ref={catalogRef}
          className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 scroll-mt-20"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#0B120F]/12">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#14532D] font-semibold">
                Drop 00 · Placeholder Lineup
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase tracking-tight text-[#0B120F] mt-1">
                Course Gear &amp; Apparel
              </h2>
              <p className="text-sm sm:text-base text-[#4C5851] mt-2 max-w-xl">
                Every piece below is a placeholder concept with example pricing to preview
                Quinn&apos;s pay-to-order storefront before final artwork and SKUs go live.
              </p>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#4C5851]">
              <span
                data-testid="catalog-count"
                className="px-3 py-1.5 rounded bg-[#E9ECE7] text-[#0B120F] font-semibold"
              >
                Showing {filteredProducts.length} of {PRODUCTS.length}
              </span>
            </div>
          </div>

          {/* 1-Tap Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="mt-6 flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === "All"
                  ? PRODUCTS.length
                  : PRODUCTS.filter((p) => p.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-testid={`filter-${category.toLowerCase().replace(/\s+/g, "-")}`}
                  onClick={() => handleSelectCategory(category)}
                  className={`px-4 min-h-[44px] inline-flex items-center gap-2 rounded-md font-display font-semibold text-sm transition-colors cursor-pointer border ${
                    isActive
                      ? "bg-[#0B120F] text-[#C4F135] border-[#0B120F]"
                      : "bg-white text-[#0B120F] border-[#0B120F]/15 hover:border-[#0B120F]/40"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-xs px-1.5 py-0.5 rounded ${
                      isActive ? "bg-white/15 text-white" : "bg-[#F0EFEA] text-[#4C5851]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          <div
            data-testid="product-grid"
            className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                data-testid={`product-card-${product.id}`}
                className="group bg-white rounded-xl border border-[#0B120F]/10 overflow-hidden flex flex-col shadow-[0_1px_2px_rgba(11,18,15,0.04)] hover:border-[#14532D]/40 transition-colors"
              >
                <div className="relative aspect-square bg-[#ECECE7] overflow-hidden">
                  <img
                    src={product.image}
                    alt={`${product.name} placeholder studio photo`}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="px-2.5 py-1 rounded bg-[#0B120F]/85 text-[#C4F135] font-mono text-[10px] uppercase tracking-[0.12em] font-semibold">
                      {product.badge}
                    </span>
                    <span className="px-2.5 py-1 rounded bg-white/90 text-[#0B120F] font-mono text-[10px] uppercase tracking-[0.12em] font-semibold border border-[#0B120F]/10">
                      Made to Order
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#14532D] font-semibold">
                      {product.category}
                    </span>
                    <span className="font-mono text-sm font-semibold text-[#0B120F]">
                      Example ${product.examplePrice}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-[#0B120F] mt-1.5 leading-snug">
                    {product.name}
                  </h3>

                  <p className="text-sm text-[#4C5851] mt-2 leading-relaxed flex-1">
                    {product.tagline}
                  </p>

                  <div className="mt-4 pt-4 border-t border-[#0B120F]/10">
                    <div className="font-mono text-[11px] text-[#5B655F] mb-3">
                      Sizes: {product.sizes.join(" · ")}
                    </div>

                    {/* Full-width stacked-safe action buttons */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        data-testid={`view-details-${product.id}`}
                        onClick={() => openProductDetail(product)}
                        className="w-full min-h-[44px] px-4 rounded-md border border-[#0B120F]/20 bg-white text-[#0B120F] font-display font-semibold text-sm hover:border-[#0B120F] transition-colors cursor-pointer"
                      >
                        Select Options
                      </button>
                      <button
                        type="button"
                        data-testid={`quick-add-${product.id}`}
                        onClick={() =>
                          addItemToCart(
                            product,
                            product.sizes[0],
                            product.colorways[0],
                            true
                          )
                        }
                        className="w-full min-h-[44px] px-4 rounded-md bg-[#0B120F] text-[#C4F135] font-display font-bold text-sm hover:bg-[#192821] transition-colors cursor-pointer"
                      >
                        Quick Add
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* How Pay-to-Order Works Section */}
        <section
          id="how-it-works"
          className="bg-[#0B120F] text-[#F7F6F2] border-y border-white/10 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
            <div className="max-w-2xl">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#C4F135] font-semibold">
                Why Pay-to-Order
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase tracking-tight text-white mt-1.5">
                Designs First. Inventory Never Sits.
              </h2>
              <p className="text-sm sm:text-base text-[#B8C4BC] mt-3 leading-relaxed">
                Instead of guessing warehouse stock or pushing leftover sizes, Highbrid makes
                each piece after you order. Better materials, tighter batches, and direct
                support for original golf designs.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-xl bg-white/[0.04] border border-white/10">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C4F135]">
                    Step 01
                  </span>
                  <Sparkles className="w-5 h-5 text-[#C4F135]" />
                </div>
                <h3 className="font-display font-bold text-xl text-white mt-4">
                  Pick Your Design &amp; Fit
                </h3>
                <p className="text-sm text-[#B8C4BC] mt-2 leading-relaxed">
                  Choose your cap, polo, tee, sleeves, or divot tool along with your colorway
                  and size. Every drop starts from Quinn&apos;s design studio.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-white/[0.04] border border-white/10">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C4F135]">
                    Step 02
                  </span>
                  <Layers className="w-5 h-5 text-[#C4F135]" />
                </div>
                <h3 className="font-display font-bold text-xl text-white mt-4">
                  Crafted After You Order
                </h3>
                <p className="text-sm text-[#B8C4BC] mt-2 leading-relaxed">
                  Your order triggers production right away. No dusty shelves, no fake
                  scarcity counters, and zero wasted overruns.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-white/[0.04] border border-white/10">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C4F135]">
                    Step 03
                  </span>
                  <Package className="w-5 h-5 text-[#C4F135]" />
                </div>
                <h3 className="font-display font-bold text-xl text-white mt-4">
                  Delivered to Your Door
                </h3>
                <p className="text-sm text-[#B8C4BC] mt-2 leading-relaxed">
                  Once finished and inspected, your gear ships straight to you with tracking.
                  Example turnaround is roughly 7 to 12 business days once live.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#080D0B] text-[#9BA8A0] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="font-display font-bold text-base uppercase tracking-[0.16em] text-white">
              HIGHBRID GOLF
            </div>
            <p className="text-xs text-[#88968D] mt-1 max-w-md">
              Preview storefront for Quinn. All items, prices, and lead times shown are
              placeholder examples until live checkout and final designs are connected.
            </p>
          </div>
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#88968D]">
            Pay-to-Order Preview · 2026
          </div>
        </div>
      </footer>

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-auto z-40 px-4 py-3 rounded-lg bg-[#0B120F] text-[#F7F6F2] border border-[#C4F135]/40 shadow-xl flex items-center gap-2.5 text-sm font-medium"
        >
          <Check className="w-4 h-4 text-[#C4F135] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
          data-testid="product-modal"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-xs p-0 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProduct(null);
          }}
        >
          <div className="bg-white text-[#0B120F] w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl shadow-2xl border border-[#0B120F]/10">
            <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-3.5 bg-white/95 backdrop-blur-sm border-b border-[#0B120F]/10">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#14532D] font-semibold">
                {selectedProduct.category} · Placeholder Design
              </div>
              <button
                type="button"
                aria-label="Close product details"
                data-testid="close-product-modal"
                onClick={() => setSelectedProduct(null)}
                className="w-11 h-11 inline-flex items-center justify-center rounded-md border border-[#0B120F]/15 text-[#0B120F] hover:bg-[#F0EFEA] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-5 sm:p-6">
              <div className="aspect-square rounded-xl overflow-hidden bg-[#ECECE7]">
                <img
                  src={selectedProduct.image}
                  alt={`${selectedProduct.name} studio view`}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="flex flex-col">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded bg-[#0B120F] text-[#C4F135] font-mono text-[10px] uppercase tracking-[0.12em] font-semibold">
                    Pay-to-Order
                  </span>
                  <span className="px-2.5 py-1 rounded bg-[#F0EFEA] text-[#0B120F] font-mono text-[10px] uppercase tracking-[0.12em] font-semibold">
                    Example Pricing
                  </span>
                </div>

                <h3
                  id="modal-product-title"
                  className="font-display font-bold text-2xl sm:text-3xl text-[#0B120F] mt-3 leading-tight"
                >
                  {selectedProduct.name}
                </h3>

                <div className="mt-2 font-mono text-xl font-bold text-[#14532D]">
                  Example ${selectedProduct.examplePrice}
                </div>

                <p className="mt-3 text-sm text-[#4C5851] leading-relaxed">
                  {selectedProduct.description}
                </p>

                {/* Colorway Selector */}
                <div className="mt-5">
                  <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#4C5851] mb-2">
                    Colorway: <span className="text-[#0B120F] font-semibold">{modalColorway}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.colorways.map((color) => {
                      const active = modalColorway === color;
                      return (
                        <button
                          key={color}
                          type="button"
                          onClick={() => setModalColorway(color)}
                          className={`px-3.5 min-h-[44px] rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? "bg-[#0B120F] text-[#C4F135] border-[#0B120F]"
                              : "bg-white text-[#0B120F] border-[#0B120F]/20 hover:border-[#0B120F]"
                          }`}
                        >
                          {color}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Size Selector */}
                <div className="mt-5">
                  <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#4C5851] mb-2">
                    Size: <span className="text-[#0B120F] font-semibold">{modalSize}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.sizes.map((size) => {
                      const active = modalSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          data-testid={`modal-size-${size.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                          onClick={() => setModalSize(size)}
                          className={`min-w-[52px] px-3.5 min-h-[44px] rounded-md font-mono text-xs font-semibold border transition-colors cursor-pointer ${
                            active
                              ? "bg-[#14532D] text-white border-[#14532D]"
                              : "bg-white text-[#0B120F] border-[#0B120F]/20 hover:border-[#0B120F]"
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Specs */}
                <ul className="mt-5 space-y-1.5 text-xs text-[#4C5851] border-t border-[#0B120F]/10 pt-4">
                  {selectedProduct.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#14532D] shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 font-mono text-[11px] text-[#5B655F]">
                  {selectedProduct.leadTimeNote}
                </div>

                <button
                  type="button"
                  data-testid="modal-add-to-bag"
                  onClick={() => {
                    addItemToCart(selectedProduct, modalSize, modalColorway, true);
                    setSelectedProduct(null);
                  }}
                  className="mt-5 w-full min-h-[48px] px-5 rounded-md bg-[#0B120F] text-[#C4F135] font-display font-bold text-sm uppercase tracking-[0.1em] hover:bg-[#192821] transition-colors cursor-pointer"
                >
                  Add to Bag · Example ${selectedProduct.examplePrice}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over Cart Drawer */}
      {isCartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
          data-testid="cart-drawer"
          className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsCartOpen(false);
          }}
        >
          <div className="w-full max-w-md bg-[#F7F6F2] text-[#0B120F] h-full flex flex-col shadow-2xl border-l border-[#0B120F]/15">
            <div className="px-5 py-4 bg-[#0B120F] text-white flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display font-bold text-lg uppercase tracking-[0.1em]">
                  Your Bag ({totalItems})
                </h2>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C4F135]">
                  Pay-to-Order Preview · Example Prices
                </p>
              </div>
              <button
                type="button"
                aria-label="Close bag"
                data-testid="close-cart-button"
                onClick={() => setIsCartOpen(false)}
                className="w-11 h-11 inline-flex items-center justify-center rounded-md border border-white/20 text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="py-12 text-center">
                  <ShoppingBag className="w-10 h-10 text-[#9BA8A0] mx-auto" />
                  <p className="font-display font-semibold text-base text-[#0B120F] mt-3">
                    Your bag is empty
                  </p>
                  <p className="text-sm text-[#5B655F] mt-1">
                    Add a placeholder item from the catalog to test the pay-to-order flow.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-5 px-5 min-h-[44px] rounded-md bg-[#0B120F] text-[#C4F135] font-display font-bold text-xs uppercase tracking-[0.1em] cursor-pointer"
                  >
                    Browse Catalog
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.key}
                    data-testid={`cart-item-${item.productId}`}
                    className="p-4 rounded-xl bg-white border border-[#0B120F]/10"
                  >
                    <div className="flex items-start gap-3.5">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover bg-[#ECECE7] shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="font-display font-bold text-base text-[#0B120F] leading-snug">
                          {item.name}
                        </div>
                        <div className="font-mono text-xs text-[#5B655F] mt-1">
                          {item.colorway} · Size {item.size}
                        </div>
                        <div className="font-mono text-xs font-semibold text-[#14532D] mt-1">
                          Example ${item.examplePrice * item.quantity}
                        </div>
                      </div>
                    </div>

                    {/* Stacked controls row below item details for clean mobile fit */}
                    <div className="mt-3 pt-3 border-t border-[#0B120F]/10 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-md border border-[#0B120F]/20 bg-[#F7F6F2]">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.name}`}
                          data-testid={`qty-minus-${item.productId}`}
                          onClick={() => updateQuantity(item.key, -1)}
                          className="w-11 h-11 inline-flex items-center justify-center text-[#0B120F] hover:bg-[#E9ECE7] transition-colors cursor-pointer"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span
                          data-testid={`qty-value-${item.productId}`}
                          className="min-w-[36px] text-center font-mono text-sm font-semibold"
                        >
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.name}`}
                          data-testid={`qty-plus-${item.productId}`}
                          onClick={() => updateQuantity(item.key, 1)}
                          className="w-11 h-11 inline-flex items-center justify-center text-[#0B120F] hover:bg-[#E9ECE7] transition-colors cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <button
                        type="button"
                        data-testid={`remove-item-${item.productId}`}
                        onClick={() => removeItem(item.key)}
                        className="min-h-[44px] px-3 inline-flex items-center gap-1.5 rounded-md border border-[#0B120F]/15 text-xs font-medium text-[#5B655F] hover:text-red-700 hover:border-red-300 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                ))
              )}

              {/* Preview Checkout Notice */}
              {checkoutPreviewOpen && cart.length > 0 && (
                <div
                  data-testid="preview-checkout-panel"
                  className="p-4 rounded-xl bg-[#0B120F] text-[#F7F6F2] border border-[#C4F135]/40 space-y-3"
                >
                  <div className="flex items-center gap-2 text-[#C4F135] font-mono text-xs uppercase tracking-[0.12em] font-semibold">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>Preview Checkout (No Payment)</span>
                  </div>
                  <p className="text-xs text-[#CFD8D2] leading-relaxed">
                    This is a demo pay-to-order storefront for Quinn&apos;s Highbrid designs.
                    No card is charged here. Once final SKUs and fulfillment are ready, live
                    Stripe or Shopify checkout plugs directly into this step.
                  </p>
                  {demoOrderPlaced ? (
                    <div
                      data-testid="demo-order-confirmed"
                      className="p-3 rounded-lg bg-[#14532D] text-white text-xs font-medium flex items-center gap-2"
                    >
                      <Check className="w-4 h-4 text-[#C4F135] shrink-0" />
                      <span>Demo pay-to-order request recorded locally. No charge made.</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      data-testid="confirm-demo-order"
                      onClick={() => setDemoOrderPlaced(true)}
                      className="w-full min-h-[44px] px-4 rounded-md bg-[#C4F135] text-[#0B120F] font-display font-bold text-xs uppercase tracking-[0.1em] hover:bg-[#d5f861] transition-colors cursor-pointer"
                    >
                      Simulate Demo Order
                    </button>
                  )}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-5 bg-white border-t border-[#0B120F]/12 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#4C5851]">Example Subtotal</span>
                  <span
                    data-testid="cart-subtotal"
                    className="font-mono font-bold text-lg text-[#0B120F]"
                  >
                    ${subtotal}
                  </span>
                </div>
                <p className="font-mono text-[11px] text-[#5B655F]">
                  Made to order · Shipping calculated when live checkout launches.
                </p>

                <div className="grid grid-cols-1 gap-2 pt-1">
                  <button
                    type="button"
                    data-testid="preview-checkout-button"
                    onClick={() => setCheckoutPreviewOpen((v) => !v)}
                    className="w-full min-h-[48px] px-5 rounded-md bg-[#0B120F] text-[#C4F135] font-display font-bold text-sm uppercase tracking-[0.1em] hover:bg-[#192821] transition-colors cursor-pointer"
                  >
                    {checkoutPreviewOpen ? "Hide Preview Checkout" : "Preview Checkout (Demo)"}
                  </button>
                  <button
                    type="button"
                    data-testid="clear-cart-button"
                    onClick={clearCart}
                    className="w-full min-h-[44px] px-4 rounded-md border border-[#0B120F]/15 text-xs font-mono uppercase tracking-[0.1em] text-[#5B655F] hover:text-[#0B120F] hover:border-[#0B120F]/40 transition-colors cursor-pointer"
                  >
                    Clear Bag
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
