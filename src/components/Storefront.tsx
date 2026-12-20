"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Menu, Minus, Plus, Search, ShoppingBag, X } from "lucide-react";
import { CATEGORIES, PRODUCTS, type Product, type ProductCategory } from "@/data/products";

interface CartItem {
  key: string;
  productId: string;
  name: string;
  category: ProductCategory;
  image: string;
  price: number;
  size: string;
  colorway: string;
  quantity: number;
}

const CART_STORAGE_KEY = "highbrid_golf_cart_v1";

const SWATCHES: Record<string, string> = {
  "Obsidian / Emerald": "#1c1c1c",
  "Chalk / Obsidian": "#e8e4da",
  "Tour Emerald": "#1f4d3a",
  "Matte Obsidian": "#1c1c1c",
  "Chalk White": "#efece4",
  "Deep Fairway": "#1f4d3a",
  "Obsidian / Volt": "#1c1c1c",
  "Chalk / Emerald": "#e8e4da",
  "Anodized Black / Emerald": "#1c1c1c",
  "Brushed Slate / Volt": "#8a8d8f",
};

function swatch(name: string) {
  return SWATCHES[name] ?? "#cccccc";
}

export default function Storefront() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProductCategory>("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalSize, setModalSize] = useState<string>("");
  const [modalColorway, setModalColorway] = useState<string>("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartHydrated, setCartHydrated] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutNoticeOpen, setCheckoutNoticeOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const catalogRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCart(
            parsed.map((item: CartItem) => ({
              ...item,
              price:
                typeof item.price === "number"
                  ? item.price
                  : PRODUCTS.find((p) => p.id === item.productId)?.price ?? 0,
            }))
          );
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      setCartHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!cartHydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart, cartHydrated]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (selectedProduct) setSelectedProduct(null);
        else if (isCartOpen) setIsCartOpen(false);
        else if (menuOpen) setMenuOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProduct, isCartOpen, menuOpen]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All") return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const totalItems = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const subtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);

  function showToast(message: string) {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(null), 2800);
  }

  function handleSelectCategory(cat: "All" | ProductCategory) {
    setActiveCategory(cat);
    setMenuOpen(false);
    if (window.innerWidth < 768) {
      requestAnimationFrame(() => {
        gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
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
        return prev.map((item) => (item.key === key ? { ...item, quantity: item.quantity + 1 } : item));
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          category: product.category,
          image: product.image,
          price: product.price,
          size,
          colorway,
          quantity: 1,
        },
      ];
    });
    setCheckoutNoticeOpen(false);
    showToast(`Added ${product.name} (${size}) to bag`);
    if (openDrawer) setIsCartOpen(true);
  }

  function updateQuantity(key: string, delta: number) {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  }

  function removeItem(key: string) {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }

  function clearCart() {
    setCart([]);
    setCheckoutNoticeOpen(false);
  }

  const navLink =
    "inline-flex items-center min-h-[44px] px-1 text-[12px] uppercase tracking-[0.08em] text-[#222222] hover:opacity-60 transition-opacity";

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#222222]">
      {/* Announcement bar */}
      <div className="bg-[#f1efe9] border-b border-[#e6e3db]">
        <div className="px-4 py-2 text-center text-[11px] tracking-[0.04em] text-[#222222]">
          New Season Drop · Free U.S. Shipping On Orders Over $75
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#ececec]">
        <div className="relative max-w-[1500px] mx-auto px-4 sm:px-8 h-[64px] md:h-[72px] flex items-center justify-between gap-3">
          {/* Mobile left: menu */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              data-testid="menu-button"
              onClick={() => setMenuOpen((v) => !v)}
              className="w-11 h-11 -ml-2 inline-flex items-center justify-center cursor-pointer"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Desktop left nav */}
          <nav className="hidden md:flex items-center gap-6 flex-1" aria-label="Primary">
            <a href="#catalog" className={navLink}>Shop All</a>
            <a href="#catalog" onClick={() => handleSelectCategory("Hats")} className={navLink}>Hats</a>
            <a href="#catalog" onClick={() => handleSelectCategory("Shirts")} className={navLink}>Shirts</a>
            <a href="#catalog" onClick={() => handleSelectCategory("Arm Sleeves")} className={navLink}>Arm Sleeves</a>
            <a href="#catalog" onClick={() => handleSelectCategory("Divot Tools")} className={navLink}>Divot Tools</a>
            <a href="#brand" className={navLink}>The Brand</a>
          </nav>

          {/* Wordmark */}
          <a
            href="#top"
            aria-label="Highbrid Golf home"
            className="absolute left-1/2 -translate-x-1/2 inline-flex items-center min-h-[44px] font-serif font-bold text-[28px] md:text-[34px] tracking-[0.14em] uppercase leading-none"
          >
            Highbrid
          </a>

          {/* Right actions */}
          <div className="flex items-center justify-end gap-1 md:flex-1">
            <a
              href="#catalog"
              aria-label="Browse the collection"
              className="hidden md:inline-flex w-11 h-11 items-center justify-center hover:opacity-60"
            >
              <Search className="w-[18px] h-[18px]" />
            </a>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open bag with ${totalItems} items`}
              data-testid="open-cart-button"
              className="relative w-11 h-11 -mr-2 inline-flex items-center justify-center cursor-pointer hover:opacity-60"
            >
              <ShoppingBag className="w-[19px] h-[19px]" />
              <span
                data-testid="cart-count"
                className="absolute top-1 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#222222] text-white text-[10px] leading-[17px] text-center"
              >
                {totalItems}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        {menuOpen && (
          <nav className="md:hidden border-t border-[#ececec] bg-white px-4 py-2" aria-label="Mobile" data-testid="mobile-menu">
            {CATEGORIES.map((c) => (
              <a
                key={c}
                href="#catalog"
                onClick={() => handleSelectCategory(c)}
                className="flex items-center min-h-[46px] text-[13px] uppercase tracking-[0.08em] border-b border-[#f1f1f1]"
              >
                {c === "All" ? "Shop All" : c}
              </a>
            ))}
            <a href="#brand" onClick={() => setMenuOpen(false)} className="flex items-center min-h-[46px] text-[13px] uppercase tracking-[0.08em]">
              The Brand
            </a>
          </nav>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Editorial hero */}
        <section className="relative w-full overflow-hidden bg-[#e3e4e2]">
          <picture>
            <source media="(max-width: 767px)" srcSet="/images/hero-editorial-mobile.jpg" />
            <img
              src="/images/hero-editorial.jpg"
              alt="Golfer finishing a swing on a misty, overcast fairway"
              className="w-full h-[78vh] min-h-[520px] max-h-[820px] md:h-[76vh] object-cover object-[70%_center] md:object-center"
            />
          </picture>
          <div className="absolute inset-0 bg-white/10" />
          <div className="absolute inset-0 flex flex-col items-center justify-start pt-[9vh] md:justify-center md:pt-0 text-center px-6 text-[#1c1c1c]">
            <h1 className="text-[30px] sm:text-[38px] md:text-[44px] font-medium uppercase tracking-[0.06em] leading-tight">
              New Season 26/27
            </h1>
            <p className="mt-2 text-[15px] md:text-[17px]">Tour-Grade Attitude, Built For The Course</p>
            <a
              href="#catalog"
              className="mt-6 md:mt-16 inline-flex items-center min-h-[44px] px-2 text-[13px] uppercase tracking-[0.08em] hb-underline hover:opacity-60"
            >
              Shop Now
            </a>
          </div>
        </section>

        {/* Catalog */}
        <section id="catalog" ref={catalogRef} className="scroll-mt-[72px]">
          <div className="px-4 sm:px-8 pt-10 md:pt-14 pb-5 md:pb-7 flex items-end justify-between gap-4">
            <h2 className="text-[22px] md:text-[26px] uppercase tracking-[0.04em] font-normal">New Arrivals</h2>
            <span data-testid="catalog-count" className="text-[12px] text-[#6b6b6b] whitespace-nowrap pb-1">
              Showing {filteredProducts.length} of {PRODUCTS.length}
            </span>
          </div>

          {/* Category tabs */}
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="px-4 sm:px-8 pb-5 flex flex-wrap gap-x-5 gap-y-1 border-b border-[#ececec]"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-testid={`filter-${category.toLowerCase().replace(/\s+/g, "-")}`}
                  onClick={() => handleSelectCategory(category)}
                  className={`min-h-[44px] inline-flex items-center text-[12px] uppercase tracking-[0.1em] cursor-pointer transition-colors ${
                    isActive
                      ? "text-[#1c1c1c] underline underline-offset-[6px] decoration-[1.5px]"
                      : "text-[#8a8a8a] hover:text-[#1c1c1c]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Product grid */}
          <div
            ref={gridRef}
            data-testid="product-grid"
            className="scroll-mt-[120px] grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-x-[3px] gap-y-8 md:gap-y-12 pt-[3px] pb-14"
          >
            {filteredProducts.map((product) => (
              <article key={product.id} data-testid={`product-card-${product.id}`} className="group flex flex-col">
                <div className="relative aspect-[4/5] bg-[#f3f3f1] overflow-hidden">
                  <button
                    type="button"
                    aria-label={`View ${product.name}`}
                    onClick={() => openProductDetail(product)}
                    className="absolute inset-0 w-full h-full cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={`${product.name} studio photo`}
                      className="w-full h-full object-cover object-center mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                  <span className="pointer-events-none absolute top-3 left-3 text-[10px] uppercase tracking-[0.14em] text-[#6b6b6b]">
                    {product.badge}
                  </span>
                  {/* Desktop hover bar */}
                  <div className="hidden md:flex absolute left-0 right-0 bottom-0 translate-y-full group-hover:translate-y-0 group-focus-within:translate-y-0 transition-transform duration-300 bg-white/95">
                    <button
                      type="button"
                      onClick={() => openProductDetail(product)}
                      tabIndex={-1}
                      className="flex-1 min-h-[46px] text-[12px] uppercase tracking-[0.1em] cursor-pointer hover:bg-[#f3f3f1]"
                    >
                      Choose Options
                    </button>
                  </div>
                </div>

                <div className="px-3 pt-4 text-center flex-1 flex flex-col">
                  <h3 className="font-serif text-[17px] md:text-[18px] leading-snug text-[#1c1c1c] min-h-[2.6em] flex items-start justify-center">{product.name}</h3>
                  <p className="mt-1 text-[12px] text-[#6b6b6b]">
                    {product.colorways[0]} · ${product.price}
                  </p>
                  <div className="mt-2 flex items-center justify-center gap-1.5" aria-hidden="true">
                    {product.colorways.map((c) => (
                      <span
                        key={c}
                        className="w-3.5 h-3.5 rounded-full border border-[#cfcfcf]"
                        style={{ backgroundColor: swatch(c) }}
                      />
                    ))}
                  </div>

                  <div className="mt-auto pt-3 grid grid-cols-1 gap-2">
                    <button
                      type="button"
                      data-testid={`view-details-${product.id}`}
                      onClick={() => openProductDetail(product)}
                      className="w-full min-h-[44px] px-2 border border-[#222222] bg-white text-[#222222] text-[12px] uppercase tracking-[0.08em] whitespace-nowrap hover:bg-[#f3f3f1] transition-colors cursor-pointer"
                    >
                      Select Options
                    </button>
                    <button
                      type="button"
                      data-testid={`quick-add-${product.id}`}
                      onClick={() => addItemToCart(product, product.sizes[0], product.colorways[0], true)}
                      className="w-full min-h-[44px] px-2 bg-[#222222] text-white text-[12px] uppercase tracking-[0.08em] whitespace-nowrap hover:bg-black transition-colors cursor-pointer"
                    >
                      Quick Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Brand section */}
        <section id="brand" className="border-t border-[#ececec] scroll-mt-[72px]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-14 md:py-20">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#6b6b6b]">The Brand</p>
              <h2 className="mt-3 font-serif text-[34px] md:text-[44px] leading-tight">Engineered For The Fairway</h2>
              <p className="mt-4 text-[14px] leading-relaxed text-[#555555]">
                Highbrid makes modern golf apparel and course gear with tour-level performance and a
                clean, confident edge. Pieces designed to be worn from the first tee to the clubhouse.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 text-center">
              {[
                ["Tour-Grade Materials", "Technical stretch knits, heavyweight cotton, cooling UV fabrics, and CNC-milled aluminum."],
                ["Dialed Modern Fit", "Athletic cuts built for a full swing, with structured collars and locked-in caps."],
                ["Course To Clubhouse", "Clean style that looks just as good at the range, the clubhouse, and off the course."],
              ].map(([t, d]) => (
                <div key={t}>
                  <h3 className="text-[13px] uppercase tracking-[0.12em]">{t}</h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-[#555555] max-w-xs mx-auto">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#faf9f6] border-t border-[#ececec]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="font-serif font-bold text-[26px] tracking-[0.14em] uppercase">Highbrid</div>
            <p className="mt-3 text-[13px] text-[#555555] max-w-xs leading-relaxed">
              Modern golf apparel and course gear. Performance-first design with bold fairway style.
            </p>
          </div>
          <div>
            <h3 className="text-[12px] uppercase tracking-[0.12em]">Shop</h3>
            <ul className="mt-2">
              {CATEGORIES.filter((c) => c !== "All").map((c) => (
                <li key={c}>
                  <a
                    href="#catalog"
                    onClick={() => handleSelectCategory(c)}
                    className="inline-flex items-center min-h-[40px] text-[13px] text-[#444444] hover:text-black"
                  >
                    {c}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[12px] uppercase tracking-[0.12em]">Shipping</h3>
            <p className="mt-3 text-[13px] text-[#555555] leading-relaxed">
              Free U.S. shipping on orders over $75. Orders ship within 2 to 3 business days.
            </p>
          </div>
        </div>
        <div className="border-t border-[#ececec]">
          <div className="max-w-[1500px] mx-auto px-4 sm:px-8 py-5 text-[11px] uppercase tracking-[0.1em] text-[#6b6b6b]">
            &copy; 2026 Highbrid Golf
          </div>
        </div>
      </footer>

      {/* Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-auto z-40 px-4 py-3 bg-[#222222] text-white text-[13px] shadow-lg"
        >
          {toastMessage}
        </div>
      )}

      {/* Product detail modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
          data-testid="product-modal"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-0 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProduct(null);
          }}
        >
          <div className="bg-white w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-xl">
            <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-2 bg-white border-b border-[#ececec]">
              <div className="text-[11px] uppercase tracking-[0.14em] text-[#6b6b6b]">
                {selectedProduct.category} · Highbrid Golf
              </div>
              <button
                type="button"
                aria-label="Close product details"
                data-testid="close-product-modal"
                onClick={() => setSelectedProduct(null)}
                className="w-11 h-11 -mr-2 inline-flex items-center justify-center cursor-pointer hover:opacity-60"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="aspect-square bg-[#f3f3f1]">
                <img
                  src={selectedProduct.image}
                  alt={`${selectedProduct.name} studio view`}
                  className="w-full h-full object-cover object-center mix-blend-multiply"
                />
              </div>

              <div className="p-5 sm:p-8 flex flex-col">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#6b6b6b]">{selectedProduct.badge}</p>
                <h3 id="modal-product-title" className="mt-2 font-serif text-[30px] md:text-[34px] leading-tight">
                  {selectedProduct.name}
                </h3>
                <div className="mt-2 text-[15px]">${selectedProduct.price}</div>
                <p className="mt-4 text-[13px] text-[#555555] leading-relaxed">{selectedProduct.description}</p>

                <div className="mt-6">
                  <div className="text-[11px] uppercase tracking-[0.12em] text-[#6b6b6b] mb-2">
                    Colorway: <span className="text-[#1c1c1c]">{modalColorway}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.colorways.map((color) => {
                      const active = modalColorway === color;
                      return (
                        <button
                          key={color}
                          type="button"
                          onClick={() => setModalColorway(color)}
                          className={`px-3.5 min-h-[44px] inline-flex items-center gap-2 border text-[12px] cursor-pointer transition-colors ${
                            active ? "border-[#1c1c1c] bg-[#1c1c1c] text-white" : "border-[#d6d6d6] bg-white hover:border-[#1c1c1c]"
                          }`}
                        >
                          <span className="w-3 h-3 rounded-full border border-[#cfcfcf]" style={{ backgroundColor: swatch(color) }} />
                          {color}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5">
                  <div className="text-[11px] uppercase tracking-[0.12em] text-[#6b6b6b] mb-2">
                    Size: <span className="text-[#1c1c1c]">{modalSize}</span>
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
                          className={`min-w-[52px] px-3.5 min-h-[44px] border text-[12px] uppercase tracking-[0.06em] cursor-pointer transition-colors ${
                            active ? "border-[#1c1c1c] bg-[#1c1c1c] text-white" : "border-[#d6d6d6] bg-white hover:border-[#1c1c1c]"
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <ul className="mt-6 space-y-1.5 text-[12px] text-[#555555] border-t border-[#ececec] pt-4">
                  {selectedProduct.specs.map((spec) => (
                    <li key={spec}>· {spec}</li>
                  ))}
                </ul>
                <div className="mt-3 text-[12px] text-[#6b6b6b]">{selectedProduct.detailsNote}</div>

                <button
                  type="button"
                  data-testid="modal-add-to-bag"
                  onClick={() => {
                    addItemToCart(selectedProduct, modalSize, modalColorway, true);
                    setSelectedProduct(null);
                  }}
                  className="mt-6 w-full min-h-[50px] px-5 bg-[#222222] text-white text-[12px] uppercase tracking-[0.12em] hover:bg-black transition-colors cursor-pointer"
                >
                  Add To Bag · ${selectedProduct.price}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bag drawer */}
      {isCartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
          data-testid="cart-drawer"
          className="fixed inset-0 z-50 flex justify-end bg-black/40"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsCartOpen(false);
          }}
        >
          <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
            <div className="px-5 py-3 border-b border-[#ececec] flex items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-[24px] leading-tight">Your Bag ({totalItems})</h2>
                <p className="text-[11px] uppercase tracking-[0.1em] text-[#6b6b6b]">Free U.S. Shipping On Orders Over $75</p>
              </div>
              <button
                type="button"
                aria-label="Close bag"
                data-testid="close-cart-button"
                onClick={() => setIsCartOpen(false)}
                className="w-11 h-11 -mr-2 inline-flex items-center justify-center cursor-pointer hover:opacity-60"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cart.length === 0 ? (
                <div className="py-14 text-center">
                  <ShoppingBag className="w-8 h-8 text-[#9a9a9a] mx-auto" />
                  <p className="font-serif text-[22px] mt-3">Your bag is empty</p>
                  <p className="text-[13px] text-[#6b6b6b] mt-1">Browse the collection and add your next round-ready gear.</p>
                  <button
                    type="button"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-6 px-6 min-h-[46px] bg-[#222222] text-white text-[12px] uppercase tracking-[0.12em] cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#ececec]">
                  {cart.map((item) => (
                    <li key={item.key} data-testid={`cart-item-${item.productId}`} className="py-4">
                      <div className="flex items-start gap-4">
                        <div className="w-20 h-24 bg-[#f3f3f1] shrink-0">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-serif text-[18px] leading-snug">{item.name}</div>
                          <div className="text-[12px] text-[#6b6b6b] mt-0.5">
                            {item.colorway} · Size {item.size}
                          </div>
                          <div className="text-[13px] mt-1">${item.price * item.quantity}</div>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-[#d6d6d6]">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.name}`}
                            data-testid={`qty-minus-${item.productId}`}
                            onClick={() => updateQuantity(item.key, -1)}
                            className="w-11 h-11 inline-flex items-center justify-center hover:bg-[#f3f3f1] cursor-pointer"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span data-testid={`qty-value-${item.productId}`} className="min-w-[36px] text-center text-[13px]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.name}`}
                            data-testid={`qty-plus-${item.productId}`}
                            onClick={() => updateQuantity(item.key, 1)}
                            className="w-11 h-11 inline-flex items-center justify-center hover:bg-[#f3f3f1] cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        <button
                          type="button"
                          data-testid={`remove-item-${item.productId}`}
                          onClick={() => removeItem(item.key)}
                          className="min-h-[44px] px-2 text-[12px] hb-underline text-[#555555] hover:text-black cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {checkoutNoticeOpen && cart.length > 0 && (
                <div data-testid="checkout-notice-panel" className="mt-4 p-4 bg-[#f6f5f1] border border-[#e6e3db]">
                  <p className="text-[12px] uppercase tracking-[0.12em]">Checkout Coming Soon</p>
                  <p className="mt-2 text-[13px] text-[#555555] leading-relaxed">
                    Checkout coming soon. Secure payment integration launching shortly. Your bag is saved
                    so it will be ready when checkout opens.
                  </p>
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="px-5 py-4 border-t border-[#ececec] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] uppercase tracking-[0.08em]">Subtotal</span>
                  <span data-testid="cart-subtotal" className="text-[16px]">${subtotal}</span>
                </div>
                <p className="text-[12px] text-[#6b6b6b]">Taxes and shipping calculated at checkout.</p>
                <button
                  type="button"
                  data-testid="checkout-button"
                  onClick={() => setCheckoutNoticeOpen((v) => !v)}
                  className="w-full min-h-[50px] px-5 bg-[#222222] text-white text-[12px] uppercase tracking-[0.12em] hover:bg-black transition-colors cursor-pointer"
                >
                  {checkoutNoticeOpen ? "Hide Checkout" : "Checkout"}
                </button>
                <button
                  type="button"
                  data-testid="clear-cart-button"
                  onClick={clearCart}
                  className="w-full min-h-[44px] text-[12px] uppercase tracking-[0.1em] hb-underline text-[#555555] hover:text-black cursor-pointer"
                >
                  Clear Bag
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
