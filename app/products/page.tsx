"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  Star,
  X,
  PackageCheck,
  ShieldCheck,
  Truck,
  Heart,
  ChevronDown,
} from "lucide-react";

type StockStatus = "in_stock" | "low_stock" | "out_of_stock" | "pre_order";

type Product = {
  id: string;
  name: string;
  slug: string;
  category: string;
  brand: string;
  price: number;
  oldPrice?: number;
  currency: string;
  image: string;
  images?: string[];
  shortDescription: string;
  description: string;
  material?: string;
  color?: string;
  size?: string;
  finish?: string;
  sku: string;
  stockStatus: StockStatus;
  quantity?: number;
  rating?: number;
  reviewCount?: number;
  featured?: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
  warranty?: string;
  tags?: string[];
};

type CartItem = Product & {
  cartQuantity: number;
};

const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Yale Premium Door Lock",
    slug: "yale-premium-door-lock",
    category: "Door Locks",
    brand: "Yale",
    price: 4500,
    oldPrice: 5200,
    currency: "LKR",
    image:
      "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=1000&q=80",
    ],
    shortDescription:
      "Secure matte black lock for interior and exterior doors.",
    description:
      "A premium-grade door lock designed for residential and commercial use. Built with durable metal housing, smooth locking action, and reliable security performance for everyday use.",
    material: "Stainless Steel",
    color: "Matte Black",
    size: "Standard",
    finish: "Matte",
    sku: "YL-DL-001",
    stockStatus: "in_stock",
    quantity: 18,
    rating: 4.8,
    reviewCount: 64,
    featured: true,
    bestSeller: true,
    newArrival: false,
    warranty: "1 Year Warranty",
    tags: ["Popular", "Secure", "Durable"],
  },
  {
    id: "2",
    name: "Heavy Duty Outdoor Padlock",
    slug: "heavy-duty-outdoor-padlock",
    category: "Padlocks",
    brand: "Arma",
    price: 2850,
    currency: "LKR",
    image:
      "https://images.unsplash.com/photo-1616628182509-6c58f8c8293d?auto=format&fit=crop&w=1000&q=80",
    shortDescription:
      "Weather-resistant padlock suitable for gates and shutters.",
    description:
      "Strong and corrosion-resistant outdoor padlock ideal for gates, storage areas, and rolling shutters. Designed for long service life in demanding environments.",
    material: "Hardened Steel",
    color: "Silver",
    size: "60mm",
    finish: "Polished",
    sku: "AR-PD-002",
    stockStatus: "low_stock",
    quantity: 4,
    rating: 4.5,
    reviewCount: 29,
    featured: false,
    bestSeller: false,
    newArrival: true,
    warranty: "6 Months Warranty",
    tags: ["Outdoor", "Strong"],
  },
  {
    id: "3",
    name: "Brass Lever Door Handle Set",
    slug: "brass-lever-door-handle-set",
    category: "Handles",
    brand: "Dorma",
    price: 3900,
    oldPrice: 4400,
    currency: "LKR",
    image:
      "https://images.unsplash.com/photo-1616627454035-51e8db15bf95?auto=format&fit=crop&w=1000&q=80",
    shortDescription:
      "Elegant brass handle set for wooden and composite doors.",
    description:
      "Designed with a refined brass finish, this handle set combines daily comfort, durability, and a premium modern look suitable for homes and office spaces.",
    material: "Brass Alloy",
    color: "Brushed Gold",
    size: "Universal Fit",
    finish: "Brushed",
    sku: "DM-HD-003",
    stockStatus: "in_stock",
    quantity: 10,
    rating: 4.6,
    reviewCount: 21,
    featured: true,
    bestSeller: false,
    newArrival: false,
    warranty: "1 Year Warranty",
    tags: ["Premium", "Modern"],
  },
  {
    id: "4",
    name: "Industrial Steel Hinges Pack",
    slug: "industrial-steel-hinges-pack",
    category: "Hinges",
    brand: "FixPro",
    price: 1650,
    currency: "LKR",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1000&q=80",
    shortDescription:
      "Heavy-duty hinge pack for durable door and cabinet support.",
    description:
      "A reliable steel hinge pack engineered for strength and smooth movement. Suitable for interior doors, storage units, and cabinet applications.",
    material: "Steel",
    color: "Steel Grey",
    size: "4 inch",
    finish: "Satin",
    sku: "FP-HG-004",
    stockStatus: "in_stock",
    quantity: 27,
    rating: 4.3,
    reviewCount: 15,
    featured: false,
    bestSeller: true,
    newArrival: false,
    warranty: "6 Months Warranty",
    tags: ["Contractor Choice"],
  },
  {
    id: "5",
    name: "PVC Pipe Connector Set",
    slug: "pvc-pipe-connector-set",
    category: "Pipes & Fittings",
    brand: "Xlon",
    price: 2200,
    currency: "LKR",
    image:
      "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=1000&q=80",
    shortDescription:
      "Compact connector set for common household plumbing tasks.",
    description:
      "A versatile PVC connector set suitable for plumbing maintenance and fittings installation. Built for easy compatibility and dependable sealing.",
    material: "PVC",
    color: "Dark Grey",
    size: "Mixed Sizes",
    finish: "Standard",
    sku: "XL-PF-005",
    stockStatus: "pre_order",
    quantity: 0,
    rating: 4.2,
    reviewCount: 11,
    featured: false,
    bestSeller: false,
    newArrival: true,
    warranty: "No Warranty",
    tags: ["Plumbing", "Utility"],
  },
  {
    id: "6",
    name: "Safety Work Gloves Pro",
    slug: "safety-work-gloves-pro",
    category: "Safety Equipment",
    brand: "SafeGrip",
    price: 1250,
    currency: "LKR",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1000&q=80",
    shortDescription:
      "Comfortable protective gloves for workshop and construction work.",
    description:
      "These gloves provide a strong grip, abrasion resistance, and daily comfort for site work, repairs, and handling of hardware materials.",
    material: "Synthetic Fiber",
    color: "Black / Orange",
    size: "Large",
    finish: "Textured Grip",
    sku: "SG-SE-006",
    stockStatus: "out_of_stock",
    quantity: 0,
    rating: 4.4,
    reviewCount: 39,
    featured: false,
    bestSeller: true,
    newArrival: false,
    warranty: "No Warranty",
    tags: ["Safety", "Workshop"],
  },
  {
    id: "7",
    name: "Professional Adjustable Wrench",
    slug: "professional-adjustable-wrench",
    category: "Tools",
    brand: "Ingco",
    price: 3150,
    oldPrice: 3550,
    currency: "LKR",
    image:
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1000&q=80",
    shortDescription:
      "Precision adjustable wrench for professional workshop use.",
    description:
      "Built for everyday professionals, this adjustable wrench offers strong grip, smooth adjustment, and long-lasting performance in repair and maintenance jobs.",
    material: "Chrome Vanadium Steel",
    color: "Black / Yellow",
    size: "10 inch",
    finish: "Industrial",
    sku: "IG-TL-007",
    stockStatus: "in_stock",
    quantity: 14,
    rating: 4.7,
    reviewCount: 52,
    featured: true,
    bestSeller: true,
    newArrival: false,
    warranty: "1 Year Warranty",
    tags: ["Tool", "Professional"],
  },
  {
    id: "8",
    name: "Stainless Steel Tower Bolt",
    slug: "stainless-steel-tower-bolt",
    category: "Door Locks",
    brand: "FixPro",
    price: 980,
    currency: "LKR",
    image:
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1000&q=80",
    shortDescription:
      "Simple and secure bolt solution for doors, gates, and cabinets.",
    description:
      "A strong stainless steel tower bolt suitable for residential and utility use. Easy to install and designed for repeated daily use.",
    material: "Stainless Steel",
    color: "Silver",
    size: "8 inch",
    finish: "Polished",
    sku: "FP-DL-008",
    stockStatus: "in_stock",
    quantity: 32,
    rating: 4.1,
    reviewCount: 8,
    featured: false,
    bestSeller: false,
    newArrival: true,
    warranty: "6 Months Warranty",
    tags: ["Utility", "Affordable"],
  },
];

function formatPrice(price: number, currency = "LKR") {
  return `${currency} ${price.toLocaleString()}`;
}

function getStockMeta(status: StockStatus) {
  switch (status) {
    case "in_stock":
      return {
        label: "In Stock",
        className:
          "border-emerald-500/20 bg-emerald-500/10 text-emerald-300",
      };
    case "low_stock":
      return {
        label: "Low Stock",
        className: "border-amber-500/20 bg-amber-500/10 text-amber-300",
      };
    case "out_of_stock":
      return {
        label: "Out of Stock",
        className: "border-red-500/20 bg-red-500/10 text-red-300",
      };
    case "pre_order":
      return {
        label: "Pre Order",
        className: "border-sky-500/20 bg-sky-500/10 text-sky-300",
      };
    default:
      return {
        label: "Available",
        className: "border-white/10 bg-white/5 text-white/70",
      };
  }
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium tracking-wide text-white/75">
      {children}
    </span>
  );
}

function Rating({
  value = 0,
  count = 0,
}: {
  value?: number;
  count?: number;
}) {
  return (
    <div className="flex items-center gap-2 text-sm text-white/65">
      <div className="flex items-center gap-1">
        <Star className="h-4 w-4 fill-white text-white" />
        <span>{value.toFixed(1)}</span>
      </div>
      <span className="text-white/30">•</span>
      <span>{count} reviews</span>
    </div>
  );
}

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [selectedStock, setSelectedStock] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerWhatsapp, setCustomerWhatsapp] = useState("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.category)))],
    []
  );

  const brands = useMemo(
    () => ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.brand)))],
    []
  );

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.tags?.some((tag) => tag.toLowerCase().includes(q))
      );
    }

    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (selectedBrand !== "All") {
      result = result.filter((p) => p.brand === selectedBrand);
    }

    if (selectedStock !== "All") {
      result = result.filter((p) => p.stockStatus === selectedStock);
    }

    switch (sortBy) {
      case "price_asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating_desc":
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case "newest":
        result.sort((a, b) => Number(b.newArrival) - Number(a.newArrival));
        break;
      case "featured":
      default:
        result.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }

    return result;
  }, [search, selectedCategory, selectedBrand, selectedStock, sortBy]);

  const activeFilters = [
    selectedCategory !== "All" ? `Category: ${selectedCategory}` : null,
    selectedBrand !== "All" ? `Brand: ${selectedBrand}` : null,
    selectedStock !== "All"
      ? `Stock: ${getStockMeta(selectedStock as StockStatus).label}`
      : null,
    search.trim() ? `Search: ${search}` : null,
  ].filter(Boolean) as string[];

  const cartItemCount = cart.reduce((sum, item) => sum + item.cartQuantity, 0);

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.cartQuantity,
    0
  );

  function clearAllFilters() {
    setSearch("");
    setSelectedCategory("All");
    setSelectedBrand("All");
    setSelectedStock("All");
    setSortBy("featured");
  }

  function addToCart(product: Product) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, cartQuantity: item.cartQuantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, cartQuantity: 1 }];
    });

    setCartOpen(true);
  }

  function increaseQty(productId: string) {
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId
          ? { ...item, cartQuantity: item.cartQuantity + 1 }
          : item
      )
    );
  }

  function decreaseQty(productId: string) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, cartQuantity: item.cartQuantity - 1 }
            : item
        )
        .filter((item) => item.cartQuantity > 0)
    );
  }

  function removeFromCart(productId: string) {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  }

  function handleWhatsAppCheckout() {
    if (!customerName.trim()) {
      alert("Please enter your name.");
      return;
    }

    if (!customerWhatsapp.trim()) {
      alert("Please enter your WhatsApp number.");
      return;
    }

    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    const ownerWhatsapp = "94762646376";

    const itemsText = cart
      .map(
        (item, index) =>
          `${index + 1}. ${item.name}
Qty: ${item.cartQuantity}
Price: ${formatPrice(item.price, item.currency)}
Subtotal: ${formatPrice(item.price * item.cartQuantity, item.currency)}`
      )
      .join("\n\n");

    const message = `Hello Niro Hardware,

I would like to place an order.

Customer Name: ${customerName}
Customer WhatsApp: ${customerWhatsapp}

Order Details:
${itemsText}

Total: ${formatPrice(cartTotal)}

Please confirm availability and next steps.`;

    const whatsappUrl = `https://wa.me/${ownerWhatsapp}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSelectedProduct(null);
        setMobileFiltersOpen(false);
        setCartOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (selectedProduct || mobileFiltersOpen || cartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProduct, mobileFiltersOpen, cartOpen]);

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="border-b border-white/10">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.22em] text-white/45">
                Hardware Store
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
                Products
              </h1>
              <p className="mt-3 text-sm leading-7 text-white/60 sm:text-base">
                Explore premium locks, fittings, tools, hinges, safety gear,
                and hardware essentials with a clean professional shopping
                experience.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative min-w-[260px]">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products, brands, categories..."
                  className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.04] pl-11 pr-4 text-sm text-white outline-none placeholder:text-white/35 focus:border-white/20"
                />
              </div>

              <button
                onClick={() => setCartOpen(true)}
                className="inline-flex h-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-sm font-medium text-white transition hover:bg-white/[0.07]"
              >
                Cart ({cartItemCount})
              </button>

              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-sm font-medium text-white transition hover:bg-white/[0.07] lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10">
        <div className="flex gap-8">
          <aside className="sticky top-24 hidden h-fit w-[280px] shrink-0 rounded-3xl border border-white/10 bg-white/[0.03] p-5 lg:block">
            <FilterPanel
              categories={categories}
              brands={brands}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedBrand={selectedBrand}
              setSelectedBrand={setSelectedBrand}
              selectedStock={selectedStock}
              setSelectedStock={setSelectedStock}
              sortBy={sortBy}
              setSortBy={setSortBy}
              clearAllFilters={clearAllFilters}
            />
          </aside>

          <div className="min-w-0 flex-1">
            <div className="mb-5 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div>
                <p className="text-sm text-white/60">
                  Showing{" "}
                  <span className="font-semibold text-white">
                    {filteredProducts.length}
                  </span>{" "}
                  products
                </p>

                {activeFilters.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeFilters.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs text-white/70"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="relative w-full sm:w-[220px]">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-11 w-full appearance-none rounded-2xl border border-white/10 bg-white/[0.04] px-4 pr-10 text-sm text-white outline-none focus:border-white/20"
                >
                  <option value="featured" className="bg-neutral-900">
                    Sort: Featured
                  </option>
                  <option value="newest" className="bg-neutral-900">
                    Sort: Newest
                  </option>
                  <option value="price_asc" className="bg-neutral-900">
                    Price: Low to High
                  </option>
                  <option value="price_desc" className="bg-neutral-900">
                    Price: High to Low
                  </option>
                  <option value="rating_desc" className="bg-neutral-900">
                    Top Rated
                  </option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-white/10 bg-white/[0.02] px-6 py-16 text-center">
                <div className="mx-auto max-w-md">
                  <h3 className="text-2xl font-semibold">No products found</h3>
                  <p className="mt-3 text-sm leading-7 text-white/60">
                    Try changing your search text or selected filters to find
                    more matching products.
                  </p>
                  <button
                    onClick={clearAllFilters}
                    className="mt-6 inline-flex h-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] px-5 text-sm font-medium transition hover:bg-white/[0.08]"
                  >
                    Reset Filters
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedProduct(product)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedProduct(product);
                      }
                    }}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: index * 0.03 }}
                    className="group cursor-pointer overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] text-left transition duration-300 hover:border-white/20 hover:bg-white/[0.05]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-white/[0.04]">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                      />

                      <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                        {product.newArrival && <Badge>New</Badge>}
                        {product.bestSeller && <Badge>Best Seller</Badge>}
                        {product.featured && <Badge>Featured</Badge>}
                      </div>

                      <button
                        type="button"
                        className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/35 text-white/80 backdrop-blur-md transition hover:bg-black/50"
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                      >
                        <Heart className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="space-y-4 p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                            {product.brand}
                          </p>
                          <h3 className="mt-2 line-clamp-1 text-lg font-semibold tracking-tight text-white">
                            {product.name}
                          </h3>
                        </div>

                        <span
                          className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                            getStockMeta(product.stockStatus).className
                          }`}
                        >
                          {getStockMeta(product.stockStatus).label}
                        </span>
                      </div>

                      <p className="line-clamp-2 min-h-[44px] text-sm leading-6 text-white/60">
                        {product.shortDescription}
                      </p>

                      <div className="flex items-center gap-3">
                        <span className="text-xl font-semibold text-white">
                          {formatPrice(product.price, product.currency)}
                        </span>
                        {product.oldPrice && (
                          <span className="text-sm text-white/35 line-through">
                            {formatPrice(product.oldPrice, product.currency)}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <Rating
                          value={product.rating}
                          count={product.reviewCount}
                        />
                        <span className="text-xs text-white/40">
                          {product.category}
                        </span>
                      </div>

                      <div className="flex gap-2 pt-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProduct(product);
                          }}
                          className="inline-flex h-11 flex-1 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-sm font-medium text-white transition hover:bg-white/[0.09]"
                        >
                          View Details
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(product);
                          }}
                          className="inline-flex h-11 flex-1 items-center justify-center rounded-2xl bg-white text-sm font-semibold text-black transition hover:opacity-90"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
            />
            <motion.aside
              className="fixed left-0 top-0 z-50 h-full w-[88%] max-w-[360px] overflow-y-auto border-r border-white/10 bg-[#090909] p-5 lg:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-lg font-semibold">Filters</h3>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <FilterPanel
                categories={categories}
                brands={brands}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                selectedBrand={selectedBrand}
                setSelectedBrand={setSelectedBrand}
                selectedStock={selectedStock}
                setSelectedStock={setSelectedStock}
                sortBy={sortBy}
                setSortBy={setSortBy}
                clearAllFilters={clearAllFilters}
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedProduct && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/65 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
            />

            <motion.aside
              className="fixed right-0 top-0 z-[60] h-full w-full max-w-[520px] overflow-y-auto border-l border-white/10 bg-[#080808] shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-black/80 px-5 py-4 backdrop-blur-xl">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                    Product Details
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-white">
                    {selectedProduct.name}
                  </h3>
                </div>

                <button
                  onClick={() => setSelectedProduct(null)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] transition hover:bg-white/[0.08]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <motion.div
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.05,
                    },
                  },
                }}
                className="p-5 sm:p-6"
              >
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 8, scale: 0.98 },
                    visible: { opacity: 1, y: 0, scale: 1 },
                  }}
                  className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04]"
                >
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="h-[280px] w-full object-cover sm:h-[320px]"
                  />
                </motion.div>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="mt-6"
                >
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.featured && <Badge>Featured</Badge>}
                    {selectedProduct.bestSeller && <Badge>Best Seller</Badge>}
                    {selectedProduct.newArrival && <Badge>New Arrival</Badge>}
                    <span
                      className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                        getStockMeta(selectedProduct.stockStatus).className
                      }`}
                    >
                      {getStockMeta(selectedProduct.stockStatus).label}
                    </span>
                  </div>

                  <p className="mt-4 text-sm uppercase tracking-[0.18em] text-white/40">
                    {selectedProduct.brand} • {selectedProduct.category}
                  </p>

                  <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">
                    {selectedProduct.name}
                  </h2>

                  <div className="mt-4 flex items-center gap-3">
                    <span className="text-2xl font-semibold text-white">
                      {formatPrice(
                        selectedProduct.price,
                        selectedProduct.currency
                      )}
                    </span>
                    {selectedProduct.oldPrice && (
                      <span className="text-base text-white/35 line-through">
                        {formatPrice(
                          selectedProduct.oldPrice,
                          selectedProduct.currency
                        )}
                      </span>
                    )}
                  </div>

                  <div className="mt-4">
                    <Rating
                      value={selectedProduct.rating}
                      count={selectedProduct.reviewCount}
                    />
                  </div>

                  <p className="mt-5 text-sm leading-7 text-white/65">
                    {selectedProduct.description}
                  </p>
                </motion.div>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="mt-6 grid grid-cols-2 gap-3"
                >
                  <InfoCard
                    icon={<PackageCheck className="h-4 w-4" />}
                    label="SKU"
                    value={selectedProduct.sku}
                  />
                  <InfoCard
                    icon={<ShieldCheck className="h-4 w-4" />}
                    label="Warranty"
                    value={selectedProduct.warranty || "—"}
                  />
                  <InfoCard
                    label="Material"
                    value={selectedProduct.material || "—"}
                  />
                  <InfoCard label="Color" value={selectedProduct.color || "—"} />
                  <InfoCard label="Size" value={selectedProduct.size || "—"} />
                  <InfoCard
                    label="Finish"
                    value={selectedProduct.finish || "—"}
                  />
                </motion.div>

                {!!selectedProduct.tags?.length && (
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      visible: { opacity: 1, y: 0 },
                    }}
                    className="mt-6"
                  >
                    <h4 className="text-sm font-semibold text-white">
                      Product Tags
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selectedProduct.tags.map((tag) => (
                        <Badge key={tag}>{tag}</Badge>
                      ))}
                    </div>
                  </motion.div>
                )}

                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="mt-6 rounded-[28px] border border-white/10 bg-white/[0.03] p-5"
                >
                  <h4 className="text-sm font-semibold text-white">
                    Delivery & Service
                  </h4>

                  <div className="mt-4 space-y-4 text-sm text-white/65">
                    <div className="flex gap-3">
                      <Truck className="mt-0.5 h-4 w-4 shrink-0 text-white/50" />
                      <p>
                        Standard delivery available across selected regions.
                        Store pickup and local dispatch can be added later when
                        backend is connected.
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-white/50" />
                      <p>
                        Product details, warranty, and availability are shown in
                        a professional ecommerce-ready format.
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="mt-6"
                >
                  <button
                    onClick={() => addToCart(selectedProduct)}
                    className="inline-flex h-12 w-full items-center justify-center rounded-2xl bg-white text-sm font-semibold text-black transition hover:opacity-90"
                  >
                    Add to Cart
                  </button>
                </motion.div>
              </motion.div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/65 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
            />

            <motion.aside
              className="fixed right-0 top-0 z-[60] h-full w-full max-w-[520px] overflow-y-auto border-l border-white/10 bg-[#080808] shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-black/80 px-5 py-4 backdrop-blur-xl">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                    Shopping Cart
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-white">
                    {cartItemCount} item{cartItemCount !== 1 ? "s" : ""}
                  </h3>
                </div>

                <button
                  onClick={() => setCartOpen(false)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] transition hover:bg-white/[0.08]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-5 sm:p-6">
                {cart.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-white/10 bg-white/[0.02] px-6 py-16 text-center">
                    <h3 className="text-2xl font-semibold">
                      Your cart is empty
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-white/60">
                      Add products to continue with WhatsApp checkout.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4">
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4"
                        >
                          <div className="flex gap-4">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="h-20 w-20 rounded-2xl object-cover"
                            />

                            <div className="min-w-0 flex-1">
                              <h4 className="line-clamp-1 text-sm font-semibold text-white">
                                {item.name}
                              </h4>
                              <p className="mt-1 text-xs text-white/45">
                                {item.brand} • {item.category}
                              </p>
                              <p className="mt-2 text-sm font-medium text-white">
                                {formatPrice(item.price, item.currency)}
                              </p>

                              <div className="mt-3 flex items-center justify-between gap-3">
                                <div className="inline-flex items-center rounded-2xl border border-white/10 bg-white/[0.04]">
                                  <button
                                    onClick={() => decreaseQty(item.id)}
                                    className="inline-flex h-10 w-10 items-center justify-center text-white/80 transition hover:bg-white/[0.06]"
                                  >
                                    -
                                  </button>
                                  <span className="inline-flex h-10 min-w-[40px] items-center justify-center text-sm text-white">
                                    {item.cartQuantity}
                                  </span>
                                  <button
                                    onClick={() => increaseQty(item.id)}
                                    className="inline-flex h-10 w-10 items-center justify-center text-white/80 transition hover:bg-white/[0.06]"
                                  >
                                    +
                                  </button>
                                </div>

                                <button
                                  onClick={() => removeFromCart(item.id)}
                                  className="text-xs font-medium text-red-300 transition hover:text-red-200"
                                >
                                  Remove
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
                      <h4 className="text-sm font-semibold text-white">
                        Customer Details
                      </h4>

                      <div className="mt-4 space-y-3">
                        <input
                          type="text"
                          placeholder="Your name"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white outline-none placeholder:text-white/35 focus:border-white/20"
                        />

                        <input
                          type="text"
                          placeholder="Your WhatsApp number"
                          value={customerWhatsapp}
                          onChange={(e) => setCustomerWhatsapp(e.target.value)}
                          className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white outline-none placeholder:text-white/35 focus:border-white/20"
                        />
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                        <span className="text-sm text-white/60">Total</span>
                        <span className="text-lg font-semibold text-white">
                          {formatPrice(cartTotal)}
                        </span>
                      </div>

                      <button
                        onClick={handleWhatsAppCheckout}
                        className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-2xl bg-white text-sm font-semibold text-black transition hover:opacity-90"
                      >
                        Checkout via WhatsApp
                      </button>
                    </div>
                  </>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}

function FilterPanel({
  categories,
  brands,
  selectedCategory,
  setSelectedCategory,
  selectedBrand,
  setSelectedBrand,
  selectedStock,
  setSelectedStock,
  sortBy,
  setSortBy,
  clearAllFilters,
}: {
  categories: string[];
  brands: string[];
  selectedCategory: string;
  setSelectedCategory: (value: string) => void;
  selectedBrand: string;
  setSelectedBrand: (value: string) => void;
  selectedStock: string;
  setSelectedStock: (value: string) => void;
  sortBy: string;
  setSortBy: (value: string) => void;
  clearAllFilters: () => void;
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-white">Filter Products</h3>
        <button
          onClick={clearAllFilters}
          className="text-xs font-medium text-white/55 transition hover:text-white"
        >
          Clear All
        </button>
      </div>

      <FilterSelect
        label="Category"
        value={selectedCategory}
        onChange={setSelectedCategory}
        options={categories}
      />

      <FilterSelect
        label="Brand"
        value={selectedBrand}
        onChange={setSelectedBrand}
        options={brands}
      />

      <FilterSelect
        label="Availability"
        value={selectedStock}
        onChange={setSelectedStock}
        options={[
          "All",
          "in_stock",
          "low_stock",
          "out_of_stock",
          "pre_order",
        ]}
        formatOption={(option) =>
          option === "All" ? option : getStockMeta(option as StockStatus).label
        }
      />

      <FilterSelect
        label="Sort"
        value={sortBy}
        onChange={setSortBy}
        options={[
          "featured",
          "newest",
          "price_asc",
          "price_desc",
          "rating_desc",
        ]}
        formatOption={(value) => {
          const map: Record<string, string> = {
            featured: "Featured",
            newest: "Newest",
            price_asc: "Price: Low to High",
            price_desc: "Price: High to Low",
            rating_desc: "Top Rated",
          };
          return map[value] || value;
        }}
      />
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
  formatOption,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  formatOption?: (value: string) => string;
}) {
  return (
    <div>
      <label className="mb-2.5 block text-sm font-medium text-white/75">
        {label}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-11 w-full appearance-none rounded-2xl border border-white/10 bg-white/[0.04] px-4 pr-10 text-sm text-white outline-none focus:border-white/20"
        >
          {options.map((option) => (
            <option key={option} value={option} className="bg-neutral-900">
              {formatOption ? formatOption(option) : option}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
      </div>
    </div>
  );
}

function InfoCard({
  icon,
  label,
  value,
}: {
  icon?: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-white/40">
        {icon}
        <span>{label}</span>
      </div>
      <p className="mt-2 text-sm font-medium text-white/85">{value}</p>
    </div>
  );
}