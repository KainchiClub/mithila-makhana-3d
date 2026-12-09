"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  ShoppingBag,
  ShieldCheck,
  Sparkles,
  Plus,
  Minus,
  X,
  CheckCircle2,
  ChevronDown,
  Lock,
  Save,
  Package,
  MapPin,
  Phone,
  Globe,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Award,
  Flame,
  Droplets,
  Store,
  Trash2,
  Copy,
  Check,
  Layers,
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  category: "packs" | "roasted" | "wholesale";
  tag: string;
  badge: string;
  weight: string;
  price: number;
  stock: number;
  inStock: boolean;
  mode: "retail" | "wholesale";
  image: string;
  description: string;
  nutrition: string;
}

const STORAGE_KEY = "mithila_heritage_template_v6_6";

const INITIAL_PRODUCTS: Product[] = [
  // Retail - Size Packs (New Black & Gold Pouch Packaging)
  {
    id: "ret-pack-250",
    name: "Mithila Classic Reserve — 250g",
    category: "packs",
    tag: "250g Stand-Up Pouch",
    badge: "SIGNATURE EDITION",
    weight: "250g Black & Gold Pouch",
    price: 399,
    stock: 140,
    inStock: true,
    mode: "retail",
    image: "/pouch-plain-roasted.jpg",
    description:
      "Hand-selected 6 Suta+ snow-white GI-tagged Mithila makhana sealed in our new matte black & gold stand-up pouch.",
    nutrition: "9.7g Protein • 0g Trans Fat • GI-Tagged Bihar",
  },
  {
    id: "ret-pack-500",
    name: "Royal Family Reserve — 500g",
    category: "packs",
    tag: "500g Value Pouch",
    badge: "MOST POPULAR",
    weight: "500g Black & Gold Pouch",
    price: 749,
    stock: 85,
    inStock: true,
    mode: "retail",
    image: "/pouch-pink-salt.jpg",
    description:
      "Extra-crunchy jumbo lotus pops sealed in moisture-lock black & gold pouches for extended pantry freshness.",
    nutrition: "High Fiber • Gluten Free • Zero Preservatives",
  },
  {
    id: "ret-pack-1000",
    name: "Connoisseur Collector Pack — 1 KG",
    category: "packs",
    tag: "1 KG Tall Reserve",
    badge: "LIMITED HARVEST",
    weight: "1 KG Black & Gold Collector Pack",
    price: 1499,
    stock: 50,
    inStock: true,
    mode: "retail",
    image: "/pouch-caramel-nut.jpg",
    description:
      "Flagship 1 KG collector pack filled with unbroken 24mm+ export-grade fox nuts.",
    nutrition: "100% Natural • < 3.5% Moisture",
  },

  // Retail - Final 8 Roasted & Flavored List
  {
    id: "rst-plain-roasted",
    name: "Plain Roasted",
    category: "roasted",
    tag: "Plain Segment • 150g",
    badge: "PLAIN CLASSIC",
    weight: "150g Black & Gold Pouch",
    price: 209,
    stock: 130,
    inStock: true,
    mode: "retail",
    image: "/pouch-plain-roasted.jpg",
    description:
      "Pure roasted makhana without added flavorings for buyers who prefer clean, natural crunch.",
    nutrition: "Unflavored Pure Roast • Zero Added Spice",
  },
  {
    id: "rst-pink-salt",
    name: "Pink Salt Roasted",
    category: "roasted",
    tag: "Artisanal Roasted • 150g",
    badge: "FLAVORED ROASTED",
    weight: "150g Black & Gold Pouch",
    price: 219,
    stock: 120,
    inStock: true,
    mode: "retail",
    image: "/pouch-pink-salt.jpg",
    description:
      "Slow-roasted lotus pops lightly seasoned with Himalayan pink salt for a crisp everyday snack.",
    nutrition: "Pink Salt Seasoning • Clean Crunch",
  },
  {
    id: "rst-peri-peri",
    name: "Fiery Peri Peri Roasted",
    category: "roasted",
    tag: "Artisanal Roasted • 150g",
    badge: "SPICY FAVORITE",
    weight: "150g Black & Gold Pouch",
    price: 229,
    stock: 95,
    inStock: true,
    mode: "retail",
    image: "/pouch-peri-peri.jpg",
    description:
      "Bold chili and zesty spice blend tossed evenly over crisp roasted Mithila makhana.",
    nutrition: "Fiery Spice Blend • Crisp Texture",
  },
  {
    id: "rst-cheese-herb",
    name: "Creamy Cheese & Herb Roasted",
    category: "roasted",
    tag: "Premium Roasted • 150g",
    badge: "PREMIUM EDITION",
    weight: "150g Black & Gold Pouch",
    price: 249,
    stock: 80,
    inStock: true,
    mode: "retail",
    image: "/pouch-cheese-herb.jpg",
    description:
      "Rich savory cheese notes balanced with aromatic herbs for a smooth, indulgent snack.",
    nutrition: "Creamy Cheese & Herb • Premium Bite",
  },
  {
    id: "rst-pudina-mint",
    name: "Tangy Pudina Mint Roasted",
    category: "roasted",
    tag: "Artisanal Roasted • 150g",
    badge: "REFRESHING",
    weight: "150g Black & Gold Pouch",
    price: 215,
    stock: 110,
    inStock: true,
    mode: "retail",
    image: "/pouch-pudina-mint.jpg",
    description:
      "Refreshing mint and tangy seasoning crafted for light, crisp snacking anytime.",
    nutrition: "Pudina & Tangy Notes • Light & Crisp",
  },
  {
    id: "rst-caramel-nut",
    name: "Golden Caramel & Nut Roasted",
    category: "roasted",
    tag: "Premium Roasted • 150g",
    badge: "PREMIUM TREAT",
    weight: "150g Black & Gold Pouch",
    price: 249,
    stock: 65,
    inStock: true,
    mode: "retail",
    image: "/pouch-caramel-nut.jpg",
    description:
      "Golden caramel and nut finish on crunchy roasted makhana for a rich sweet-salty profile.",
    nutrition: "Caramel & Nut Glaze • Signature Crunch",
  },
  {
    id: "rst-tangy-tomato",
    name: "Tangy Tomato",
    category: "roasted",
    tag: "Artisanal Roasted • 150g",
    badge: "CHATKARA PICK",
    weight: "150g Black & Gold Pouch",
    price: 219,
    stock: 90,
    inStock: true,
    mode: "retail",
    image: "/pouch-tangy-tomato.jpg",
    description:
      "Tangy tomato-spiced roasted makhana with a distinct flavor profile separate from Peri Peri.",
    nutrition: "Tangy Tomato Blend • Crisp Crunch",
  },
  {
    id: "rst-chatpata-masala",
    name: "Chatpata Masala",
    category: "roasted",
    tag: "Artisanal Roasted • 150g",
    badge: "DESI SPICE",
    weight: "150g Black & Gold Pouch",
    price: 225,
    stock: 100,
    inStock: true,
    mode: "retail",
    image: "/pouch-chatpata-masala.jpg",
    description:
      "Classic Indian masala flavor with spice and tangy notes tailored for regional snack lovers.",
    nutrition: "Desi Masala Blend • Light & Crunchy",
  },

  // Wholesale Bulk Sacks (Unchanged)
  {
    id: "whl-6suta",
    name: "6 Suta+ Export Grade Master Sack",
    category: "wholesale",
    tag: "24mm+ Jumbo Whole Pops",
    badge: "EXPORT GRADE",
    weight: "10 KG Food-Grade Woven Sack",
    price: 11800,
    stock: 45,
    inStock: true,
    mode: "wholesale",
    image: "/sack-wholesale.png",
    description:
      "Hand-graded snow-white jumbo pops sourced from Mithila wetlands for bulk & export buyers.",
    nutrition: "98.5% Pop Ratio • Moisture-Lined Sack",
  },
  {
    id: "whl-5suta",
    name: "5 Suta Commercial Bulk Grade",
    category: "wholesale",
    tag: "20mm–23mm Uniform Grade",
    badge: "B2B BULK",
    weight: "10 KG Food-Grade Woven Sack",
    price: 9600,
    stock: 70,
    inStock: true,
    mode: "wholesale",
    image: "/sack-wholesale.png",
    description:
      "Uniform 5 Suta fox nuts suited for private-label roasting, packaging, and wholesale trade.",
    nutrition: "Food-Grade Liner • Uniform Sizing",
  },
];

function serializeProductsForCode(items: Product[]): string {
  return JSON.stringify(items, null, 2);
}

export default function Home() {
  const [storeMode, setStoreMode] = useState<"retail" | "wholesale">("retail");
  const [retailFilter, setRetailFilter] = useState<"all" | "packs" | "roasted">("all");
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [draftProducts, setDraftProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<{ [id: string]: number }>({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  const [showPinModal, setShowPinModal] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [adminTab, setAdminTab] = useState<"inventory" | "add" | "publish">("inventory");
  const [saveBanner, setSaveBanner] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const [newName, setNewName] = useState("");
  const [newMode, setNewMode] = useState<"retail" | "wholesale">("retail");
  const [newCategory, setNewCategory] = useState<"packs" | "roasted" | "wholesale">("roasted");
  const [newBadge, setNewBadge] = useState("NEW FLAVOR");
  const [newWeight, setNewWeight] = useState("150g Black & Gold Pouch");
  const [newPrice, setNewPrice] = useState("219");
  const [newStock, setNewStock] = useState("75");
  const [newInStock, setNewInStock] = useState(true);
  const [newImage, setNewImage] = useState("/pouch-pink-salt.jpg");
  const [newDescription, setNewDescription] = useState(
    "Small-batch Mithila makhana crafted for premium retail presentation."
  );
  const [newNutrition, setNewNutrition] = useState("Artisanal Craft • Crisp Texture");

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProducts(parsed);
          setDraftProducts(parsed);
        }
      }
    } catch {}
  }, []);

  const openAdminVault = () => {
    setDraftProducts(products.map((p) => ({ ...p })));
    setSaveBanner(null);
    setAdminTab("inventory");
    setIsAdminOpen(true);
  };

  const commitDraftToStore = () => {
    const normalized = draftProducts.map((p) => {
      const qty = Math.max(0, Number(p.stock) || 0);
      return {
        ...p,
        price: Math.max(0, Number(p.price) || 0),
        stock: qty,
        inStock: qty > 0 ? p.inStock : false,
      };
    });
    setProducts(normalized);
    setDraftProducts(normalized);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
      setSaveBanner(
        "Updated locally in this browser. To make these changes visible to EVERY visitor on the live site, copy the updated INITIAL_PRODUCTS code in the 'Publish to All' tab and paste it into app/page.tsx on GitHub."
      );
    } catch {
      setSaveBanner("Updated on current session.");
    }
  };

  const handleAddNewItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const resolvedMode: "retail" | "wholesale" =
      newCategory === "wholesale" ? "wholesale" : newMode;
    const stockNum = Math.max(0, Number(newStock) || 0);
    const created: Product = {
      id: `item-${Date.now()}`,
      name: newName.trim(),
      category: resolvedMode === "wholesale" ? "wholesale" : newCategory,
      tag: newWeight.trim() || "Custom Edition",
      badge: newBadge.trim() || "CURATED",
      weight: newWeight.trim() || "Luxury Pack",
      price: Math.max(0, Number(newPrice) || 0),
      stock: stockNum,
      inStock: stockNum > 0 ? newInStock : false,
      mode: resolvedMode,
      image: newImage.trim() || "/pouch-pink-salt.jpg",
      description: newDescription.trim(),
      nutrition: newNutrition.trim(),
    };
    const nextList = [...draftProducts, created];
    setDraftProducts(nextList);
    setProducts(nextList);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch {}
    setNewName("");
    setAdminTab("inventory");
    setSaveBanner(
      `"${created.name}" added! Open 'Publish to All' to copy the updated code for all visitors.`
    );
  };

  const handleDeleteItem = (id: string) => {
    const nextList = draftProducts.filter((p) => p.id !== id);
    setDraftProducts(nextList);
    setProducts(nextList);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch {}
    setSaveBanner("Item removed from catalog.");
  };

  const buildUpdatedPageTsx = () => {
    const serialized = serializeProductsForCode(draftProducts);
    return `// Paste this updated INITIAL_PRODUCTS array into app/page.tsx so all visitors see your changes:\nconst INITIAL_PRODUCTS: Product[] = ${serialized};`;
  };

  const handleCopyUpdatedCode = () => {
    const text = buildUpdatedPageTsx();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2200);
  };

  const togglePlay = () => {
    if (!videoRef.current || videoFailed) return;
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current || videoFailed) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const addToCart = (id: string) => {
    const target = products.find((p) => p.id === id);
    if (!target || !target.inStock || target.stock <= 0) return;
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart((prev) => {
      const next = (prev[id] || 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalAmount = Object.entries(cart).reduce((sum, [id, qty]) => {
    const prod = products.find((p) => p.id === id);
    return sum + (prod ? prod.price * qty : 0);
  }, 0);

  const handlePinVerify = () => {
    if (pinInput === "2026") {
      setShowPinModal(false);
      setPinInput("");
      openAdminVault();
    } else {
      alert("Incorrect PIN. Please try again.");
    }
  };

  const visibleProducts = products.filter((p) => {
    if (p.mode !== storeMode) return false;
    if (storeMode === "retail" && retailFilter !== "all") {
      return p.category === retailFilter;
    }
    return true;
  });

  const faqs = [
    {
      q: "What is the difference between Classic Size Packs and Flavored Roasted Makhana?",
      a: "Classic Size Packs (250g, 500g, 1 KG) showcase graded GI-tagged Mithila makhana sizes, while Flavored Roasted editions feature Plain Roasted, Pink Salt, Fiery Peri Peri, Creamy Cheese & Herb, Tangy Pudina Mint, Golden Caramel & Nut, Tangy Tomato, and Chatpata Masala.",
    },
    {
      q: "Where is Mithila Heritage Makhana sourced and crafted?",
      a: "Sourced from traditional wetlands in Bihar and crafted to highlight authentic texture, clean presentation, and export-ready visual appeal.",
    },
    {
      q: "Can this storefront template be customized and handed over?",
      a: "Yes. Every product card, price, stock status, and visual layout is structured as a clean modular template ready for brand presentation or full commercialization.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0B0908] text-[#F5EFE6] font-sans selection:bg-[#D4AF37] selection:text-black">
      {/* Top Luxury Bar */}
      <div className="bg-[#060504] border-b border-[#241D17] text-[#C8B9A6] text-[11px] sm:text-xs py-2 px-4 sm:px-8 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
          <span>GI-Tagged Mithila Makhana • Luxury Storefront Template</span>
        </div>
        <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          Obsidian & Champagne Gold Edition
        </span>
      </div>

      {/* Sticky Glass Header */}
      <header className="sticky top-0 z-40 bg-[#0B0908]/85 backdrop-blur-xl border-b border-[#261E18] px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#F4D58D] via-[#D4AF37] to-[#8C6618] text-[#0B0908] flex items-center justify-center font-serif font-black text-lg shadow-lg">
            M
          </div>
          <div>
            <h1 className="font-bold text-base sm:text-lg tracking-wider text-[#F5E6C8] leading-none">
              MITHILA HERITAGE
            </h1>
            <p className="text-[10px] tracking-[0.28em] text-[#D4AF37] mt-1 font-semibold">
              WETLAND • ROAST • EXPORT
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#storefront"
            className="hidden md:inline-block text-xs font-semibold text-[#C8B9A6] hover:text-[#D4AF37] transition px-3 py-2"
          >
            Explore Collection
          </a>
          <button
            onClick={() => setIsCartOpen(true)}
            className="bg-gradient-to-r from-[#F4D58D] via-[#D4AF37] to-[#B88928] hover:brightness-110 active:scale-95 transition text-[#0B0908] px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold flex items-center gap-2 shadow-lg"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Order Bag ({totalItems})</span>
          </button>
        </div>
      </header>

      {/* Full-Screen Cinematic Process Video Hero */}
      <section className="relative w-full min-h-[82vh] sm:min-h-[88vh] overflow-hidden bg-[#120E0B] border-b border-[#261E18] flex flex-col justify-between">
        {!videoFailed ? (
          <video
            ref={videoRef}
            src="/hero-process.mp4"
            poster="/pouch-pink-salt.jpg"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onError={() => {
              setVideoFailed(true);
              setIsPlaying(false);
            }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        ) : (
          <img
            src="/pouch-pink-salt.jpg"
            alt="Mithila Heritage Craft Showcase"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0908] via-[#0B0908]/45 to-black/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0908]/85 via-[#0B0908]/35 to-transparent" />

        {/* Top Controls Bar */}
        <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-8 pt-4 flex items-center justify-between gap-2">
          <span className="bg-black/65 backdrop-blur-md border border-[#D4AF37]/35 text-[#F4D58D] text-[11px] font-bold px-3.5 py-1.5 rounded-full tracking-wider">
            LIVE PROCESS FILM
          </span>

          {!videoFailed && (
            <div className="flex items-center gap-2">
              <button
                onClick={togglePlay}
                className="bg-black/75 hover:bg-black text-[#F5E6C8] border border-[#D4AF37]/45 px-3 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 transition"
                title={isPlaying ? "Pause Video" : "Play Video"}
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5 text-[#D4AF37]" />
                ) : (
                  <Play className="w-3.5 h-3.5 text-[#D4AF37]" />
                )}
                <span>{isPlaying ? "Pause" : "Play"}</span>
              </button>
              <button
                onClick={toggleMute}
                className="bg-black/75 hover:bg-black text-[#F5E6C8] border border-[#D4AF37]/45 px-3 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 transition"
                title={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? (
                  <VolumeX className="w-3.5 h-3.5 text-[#D4AF37]" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                )}
                <span>{isMuted ? "Sound Off" : "Sound On"}</span>
              </button>
            </div>
          )}
        </div>

        <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-8 flex flex-col justify-end pb-12 sm:pb-16 pt-16">
          <div className="max-w-2xl space-y-5">
            <div className="inline-flex items-center gap-2 bg-black/65 backdrop-blur-md border border-[#D4AF37]/50 text-[#F4D58D] px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>From Sacred Wetlands to Artisanal Crunch</span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.08] text-white drop-shadow-lg">
              Pure Mithila Craft.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F4D58D] via-[#D4AF37] to-[#B88928]">
                Harvested & Popped Live.
              </span>
            </h2>

            <p className="text-[#E2D7C8] text-sm sm:text-lg leading-relaxed max-w-xl">
              Hand-harvested lotus seeds from Bihar’s wetlands, roasted over clay
              hearths, and presented in signature retail packs, flavored roasts, and bulk sacks.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#storefront"
                onClick={() => {
                  setStoreMode("retail");
                  setRetailFilter("all");
                }}
                className="bg-gradient-to-r from-[#F4D58D] via-[#D4AF37] to-[#B88928] hover:brightness-110 text-[#0B0908] px-7 py-3.5 rounded-full text-sm font-extrabold tracking-wide shadow-xl transition"
              >
                Shop Retail & Flavors
              </a>
              <a
                href="#storefront"
                onClick={() => setStoreMode("wholesale")}
                className="bg-black/65 hover:bg-black/85 backdrop-blur-md text-[#F5E6C8] border border-[#D4AF37]/60 px-7 py-3.5 rounded-full text-sm font-bold tracking-wide transition"
              >
                Wholesale Bulk Sacks
              </a>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-white/15">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 text-xs">
              <div className="flex items-center gap-2 text-[#E5DCD0]">
                <Droplets className="w-4 h-4 text-[#D4AF37]" />
                <span>01. Wetland Harvesting</span>
              </div>
              <div className="flex items-center gap-2 text-[#E5DCD0]">
                <Flame className="w-4 h-4 text-[#D4AF37]" />
                <span>02. Clay Bhatti Popping</span>
              </div>
              <div className="flex items-center gap-2 text-[#E5DCD0]">
                <Package className="w-4 h-4 text-[#D4AF37]" />
                <span>03. 6 Suta+ Grading</span>
              </div>
              <div className="flex items-center gap-2 text-[#E5DCD0]">
                <Store className="w-4 h-4 text-[#D4AF37]" />
                <span>04. Luxury Presentation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Storefront */}
      <main id="storefront" className="max-w-6xl mx-auto px-4 sm:px-8 pt-16 pb-24 space-y-20">
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div>
              <span className="text-xs font-bold tracking-[0.22em] text-[#D4AF37] uppercase">
                Curated Collection
              </span>
              <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-1">
                Storefront Showcase
              </h3>
              <p className="text-sm text-[#A89A8A] mt-1">
                Explore size packs, flavored roasted editions, and bulk wholesale sacks.
              </p>
            </div>

            <div className="inline-flex bg-[#16120F] p-1.5 rounded-full border border-[#2E241C] self-start">
              <button
                onClick={() => setStoreMode("retail")}
                className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition ${
                  storeMode === "retail"
                    ? "bg-gradient-to-r from-[#F4D58D] to-[#D4AF37] text-[#0B0908] shadow-md"
                    : "text-[#BFB2A2] hover:text-white"
                }`}
              >
                Retail & Flavored Roasted
              </button>
              <button
                onClick={() => setStoreMode("wholesale")}
                className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition ${
                  storeMode === "wholesale"
                    ? "bg-gradient-to-r from-[#F4D58D] to-[#D4AF37] text-[#0B0908] shadow-md"
                    : "text-[#BFB2A2] hover:text-white"
                }`}
              >
                Wholesale Bulk Sacks
              </button>
            </div>
          </div>

          {/* Retail Sub-Filter Pills */}
          {storeMode === "retail" && (
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => setRetailFilter("all")}
                className={`px-4 py-2 rounded-full text-xs font-bold border transition ${
                  retailFilter === "all"
                    ? "bg-[#D4AF37]/20 border-[#D4AF37] text-[#F5E6C8]"
                    : "bg-[#14100D] border-[#2A211A] text-[#A89A8A] hover:text-white"
                }`}
              >
                All Retail (Packs + Roasted)
              </button>
              <button
                onClick={() => setRetailFilter("packs")}
                className={`px-4 py-2 rounded-full text-xs font-bold border transition ${
                  retailFilter === "packs"
                    ? "bg-[#D4AF37]/20 border-[#D4AF37] text-[#F5E6C8]"
                    : "bg-[#14100D] border-[#2A211A] text-[#A89A8A] hover:text-white"
                }`}
              >
                Size Packs (250g • 500g • 1KG)
              </button>
              <button
                onClick={() => setRetailFilter("roasted")}
                className={`px-4 py-2 rounded-full text-xs font-bold border transition ${
                  retailFilter === "roasted"
                    ? "bg-[#D4AF37]/20 border-[#D4AF37] text-[#F5E6C8]"
                    : "bg-[#14100D] border-[#2A211A] text-[#A89A8A] hover:text-white"
                }`}
              >
                Flavored Roasted (8 Varieties)
              </button>
            </div>
          )}

          {/* Product Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleProducts.map((product) => {
              const available = product.inStock && product.stock > 0;
              return (
                <div
                  key={product.id}
                  className="group bg-[#14100D] rounded-3xl border border-[#2A211A] hover:border-[#D4AF37]/70 overflow-hidden shadow-2xl transition-all duration-500 flex flex-col"
                >
                  <div className="relative h-72 w-full overflow-hidden bg-[#090706]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14100D] via-transparent to-black/35" />

                    <span className="absolute top-3.5 left-3.5 bg-black/75 backdrop-blur-md border border-[#D4AF37]/40 text-[#F4D58D] text-[11px] font-bold px-3 py-1 rounded-full tracking-wide">
                      {product.badge}
                    </span>

                    {available ? (
                      <span className="absolute top-3.5 right-3.5 bg-black/75 backdrop-blur-md text-emerald-400 border border-emerald-500/30 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        In Stock ({product.stock})
                      </span>
                    ) : (
                      <span className="absolute top-3.5 right-3.5 bg-black/80 backdrop-blur-md text-rose-400 border border-rose-500/30 text-xs font-bold px-3 py-1 rounded-full">
                        Out of Stock
                      </span>
                    )}

                    <div className="absolute bottom-3 left-4 text-[#F5E6C8] text-xs font-semibold flex items-center gap-1.5">
                      <Package className="w-4 h-4 text-[#D4AF37]" />
                      <span>{product.weight}</span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-2">
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#D4AF37]">
                        <Award className="w-3.5 h-3.5" />
                        <span>{product.nutrition}</span>
                      </div>
                      <h4 className="font-extrabold text-xl text-white leading-snug">
                        {product.name}
                      </h4>
                      <p className="text-xs text-[#A89A8A] leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#261E18] flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-extrabold text-[#F5E6C8]">
                          ₹{product.price.toLocaleString("en-IN")}
                        </span>
                        <p className="text-[11px] text-[#8A7C6D]">Template Preview Price</p>
                      </div>

                      <button
                        disabled={!available}
                        onClick={() => addToCart(product.id)}
                        className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition shadow-lg flex items-center gap-1.5 ${
                          available
                            ? "bg-gradient-to-r from-[#F4D58D] to-[#D4AF37] hover:brightness-110 active:scale-95 text-[#0B0908]"
                            : "bg-[#261E18] text-[#7A6A58] cursor-not-allowed"
                        }`}
                      >
                        <Plus className="w-4 h-4" />
                        <span>{available ? "Add to Bag" : "Sold Out"}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="max-w-3xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <span className="inline-block bg-[#1A1410] border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold px-4 py-1 rounded-full tracking-wider">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Collection & Template Details
            </h3>
          </div>

          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-[#14100D] border border-[#2A211A] rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left font-bold text-sm sm:text-base text-[#F5E6C8] flex items-center justify-between gap-4"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#D4AF37] shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-[#B8AA96] leading-relaxed border-t border-[#241C16] pt-3.5">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer & Admin Vault Trigger */}
      <footer className="bg-[#060504] border-t border-[#221B15] text-[#A89A8A] py-14 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8 text-xs sm:text-sm">
          <div className="space-y-3">
            <h4 className="text-[#D4AF37] font-bold text-base tracking-wide">
              MITHILA HERITAGE
            </h4>
            <p className="leading-relaxed">
              Luxury storefront visualization for Mithila makhana packs, flavored
              roasted editions, and bulk export sacks.
            </p>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-[#D4AF37] font-bold">Studio Contact</h4>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>Purnia & Mithila Cluster, Bihar, India</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>+91 98765 43210</span>
            </p>
            <p className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>hello@mithilaheritage.in</span>
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-[#D4AF37] font-bold">Admin Portal Access</h4>
            <p className="text-xs text-[#9C8E7E]">
              Double-click the version label below to manage prices, stock, new items, and global code updates.
            </p>
            <button
              onClick={() => setShowPinModal(true)}
              className="mt-1 inline-flex items-center gap-2 bg-[#16120F] hover:bg-[#221B15] border border-[#D4AF37]/40 text-[#F4D58D] px-4 py-2 rounded-full text-xs font-bold transition"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Open Admin Portal</span>
            </button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-[#1D1611] flex items-center justify-between text-xs text-[#7A6A58]">
          <span
            onDoubleClick={() => setShowPinModal(true)}
            className="cursor-pointer select-none hover:text-[#D4AF37]"
            title="Double-click for Admin Vault"
          >
            © 2026 MITHILA HERITAGE. v6.6
          </span>
          <span>Storefront Visualization Template</span>
        </div>
      </footer>

      {/* Sample Order Bag Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
          <div className="bg-[#14100D] border-l border-[#2A211A] w-full max-w-md h-full p-6 flex flex-col justify-between overflow-y-auto text-white">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#2A211A]">
                <h3 className="font-extrabold text-lg text-[#F5E6C8]">
                  Sample Bag ({totalItems})
                </h3>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full hover:bg-[#261E18]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {totalItems === 0 ? (
                <p className="text-center text-sm text-[#9C8E7E] py-16">
                  Your bag is empty. Add items from the storefront to preview bag totals.
                </p>
              ) : (
                <div className="space-y-4 py-4">
                  {Object.entries(cart).map(([id, qty]) => {
                    const p = products.find((item) => item.id === id);
                    if (!p) return null;
                    return (
                      <div
                        key={id}
                        className="bg-[#0B0908] p-3.5 rounded-2xl border border-[#2A211A] flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="font-bold text-sm text-[#F5E6C8]">{p.name}</div>
                          <div className="text-xs text-[#9C8E7E]">
                            ₹{p.price.toLocaleString("en-IN")} × {qty} = ₹
                            {(p.price * qty).toLocaleString("en-IN")}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateCartQty(id, -1)}
                            className="p-1.5 rounded-lg bg-[#241C16]"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-bold text-sm w-5 text-center">{qty}</span>
                          <button
                            onClick={() => updateCartQty(id, 1)}
                            className="p-1.5 rounded-lg bg-[#241C16]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}

                  <div className="space-y-3 pt-3">
                    <input
                      type="text"
                      placeholder="Visitor / Buyer Name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-[#0B0908] border border-[#362A21] rounded-xl px-3.5 py-2.5 text-sm text-white"
                    />
                    <input
                      type="tel"
                      placeholder="Contact Number"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-[#0B0908] border border-[#362A21] rounded-xl px-3.5 py-2.5 text-sm text-white"
                    />
                  </div>
                </div>
              )}
            </div>

            {totalItems > 0 && (
              <div className="pt-4 border-t border-[#2A211A] space-y-3">
                <div className="flex justify-between font-extrabold text-base text-[#F5E6C8]">
                  <span>Estimated Total</span>
                  <span>₹{totalAmount.toLocaleString("en-IN")}</span>
                </div>

                {orderSuccess ? (
                  <div className="bg-emerald-950 border border-emerald-500/40 text-emerald-300 p-3 rounded-xl text-xs font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Sample inquiry preview recorded for demo walkthrough.</span>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setOrderSuccess(true);
                      setTimeout(() => {
                        setCart({});
                        setOrderSuccess(false);
                        setIsCartOpen(false);
                      }, 2200);
                    }}
                    className="w-full bg-gradient-to-r from-[#F4D58D] to-[#D4AF37] text-[#0B0908] py-3.5 rounded-2xl font-extrabold text-sm shadow-lg"
                  >
                    Preview Bag Submission
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Admin PIN Modal */}
      {showPinModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#14100D] border border-[#362A21] rounded-3xl p-6 w-full max-w-xs space-y-4 shadow-2xl">
            <div className="flex items-center justify-between text-[#F5E6C8]">
              <div className="flex items-center gap-2 font-bold text-sm">
                <Lock className="w-4 h-4 text-[#D4AF37]" />
                <span>Admin Security Vault</span>
              </div>
              <button onClick={() => setShowPinModal(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <input
              type="password"
              maxLength={4}
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Enter 4-digit PIN (2026)"
              className="w-full bg-[#0B0908] border border-[#362A21] rounded-xl px-4 py-2.5 text-center font-bold tracking-widest text-white"
            />
            <button
              onClick={handlePinVerify}
              className="w-full bg-[#D4AF37] text-[#0B0908] py-2.5 rounded-xl font-extrabold text-sm"
            >
              Unlock Admin Portal
            </button>
          </div>
        </div>
      )}

      {/* Full Admin Portal */}
      {isAdminOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#14100D] border border-[#362A21] rounded-3xl p-6 w-full max-w-3xl max-h-[88vh] overflow-y-auto space-y-5 shadow-2xl text-white">
            <div className="flex items-center justify-between border-b border-[#2A211A] pb-3">
              <div>
                <h3 className="font-extrabold text-lg text-[#F5E6C8]">
                  Mithila Heritage Admin Portal
                </h3>
                <p className="text-xs text-[#9C8E7E]">
                  Edit rates, stock, availability, packaging photos, or add/delete items.
                </p>
              </div>
              <button
                onClick={() => setIsAdminOpen(false)}
                className="p-1.5 rounded-full bg-[#241C16]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Admin Tabs */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setAdminTab("inventory")}
                className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                  adminTab === "inventory"
                    ? "bg-[#D4AF37] text-[#0B0908]"
                    : "bg-[#0B0908] text-[#C8B9A6] border border-[#2A211A]"
                }`}
              >
                Inventory & Rates ({draftProducts.length})
              </button>
              <button
                onClick={() => setAdminTab("add")}
                className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                  adminTab === "add"
                    ? "bg-[#D4AF37] text-[#0B0908]"
                    : "bg-[#0B0908] text-[#C8B9A6] border border-[#2A211A]"
                }`}
              >
                + Add New Product / Flavor
              </button>
              <button
                onClick={() => setAdminTab("publish")}
                className={`px-4 py-2 rounded-full text-xs font-bold transition flex items-center gap-1.5 ${
                  adminTab === "publish"
                    ? "bg-[#D4AF37] text-[#0B0908]"
                    : "bg-[#0B0908] text-[#C8B9A6] border border-[#2A211A]"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Publish to All Visitors</span>
              </button>
            </div>

            {saveBanner && (
              <div className="bg-emerald-950/70 border border-emerald-500/40 text-emerald-200 px-4 py-3 rounded-2xl text-xs leading-relaxed">
                {saveBanner}
              </div>
            )}

            {/* Tab 1: Inventory & Rates */}
            {adminTab === "inventory" && (
              <div className="space-y-4">
                {draftProducts.map((prod, idx) => (
                  <div
                    key={prod.id}
                    className="bg-[#0B0908] p-4 rounded-2xl border border-[#2A211A] space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <div className="font-bold text-sm text-[#D4AF37]">{prod.name}</div>
                        <div className="text-[11px] text-[#8A7C6D] uppercase">
                          {prod.mode} • {prod.category}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            const copy = [...draftProducts];
                            copy[idx] = { ...copy[idx], inStock: !copy[idx].inStock };
                            setDraftProducts(copy);
                          }}
                          className={`px-3 py-1 rounded-full text-xs font-bold border ${
                            prod.inStock
                              ? "bg-emerald-950/70 text-emerald-300 border-emerald-500/40"
                              : "bg-rose-950/70 text-rose-300 border-rose-500/40"
                          }`}
                        >
                          {prod.inStock ? "In Stock" : "Out of Stock"}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteItem(prod.id)}
                          className="p-1.5 rounded-lg bg-rose-950/50 hover:bg-rose-900/70 text-rose-300 border border-rose-500/30"
                          title="Delete Item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-2.5 text-xs">
                      <div>
                        <label className="text-[#9C8E7E]">Price / Rate (₹)</label>
                        <input
                          type="number"
                          value={prod.price}
                          onChange={(e) => {
                            const copy = [...draftProducts];
                            copy[idx] = { ...copy[idx], price: Number(e.target.value) };
                            setDraftProducts(copy);
                          }}
                          className="w-full bg-[#14100D] border border-[#362A21] rounded-lg px-2.5 py-1.5 mt-1 font-bold text-white"
                        />
                      </div>

                      <div>
                        <label className="text-[#9C8E7E]">Stock Qty</label>
                        <input
                          type="number"
                          value={prod.stock}
                          onChange={(e) => {
                            const copy = [...draftProducts];
                            copy[idx] = { ...copy[idx], stock: Number(e.target.value) };
                            setDraftProducts(copy);
                          }}
                          className="w-full bg-[#14100D] border border-[#362A21] rounded-lg px-2.5 py-1.5 mt-1 font-bold text-white"
                        />
                      </div>

                      <div>
                        <label className="text-[#9C8E7E]">Packaging Photo Path / URL</label>
                        <input
                          type="text"
                          value={prod.image}
                          onChange={(e) => {
                            const copy = [...draftProducts];
                            copy[idx] = { ...copy[idx], image: e.target.value };
                            setDraftProducts(copy);
                          }}
                          className="w-full bg-[#14100D] border border-[#362A21] rounded-lg px-2.5 py-1.5 mt-1 text-white"
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={commitDraftToStore}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-2xl font-bold text-sm flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Changes</span>
                  </button>
                  <button
                    onClick={() => setIsAdminOpen(false)}
                    className="sm:w-36 bg-[#241C16] hover:bg-[#31261E] text-[#F5E6C8] py-3 rounded-2xl font-bold text-sm"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}

            {/* Tab 2: Add New Item */}
            {adminTab === "add" && (
              <form onSubmit={handleAddNewItem} className="space-y-4 text-xs">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[#9C8E7E]">Product / Flavor Name *</label>
                    <input
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="e.g., Tandoori Masala Roasted"
                      className="w-full bg-[#0B0908] border border-[#362A21] rounded-xl px-3 py-2 mt-1 text-white"
                    />
                  </div>

                  <div>
                    <label className="text-[#9C8E7E]">Segment Type</label>
                    <select
                      value={newCategory}
                      onChange={(e) => {
                        const val = e.target.value as "packs" | "roasted" | "wholesale";
                        setNewCategory(val);
                        setNewMode(val === "wholesale" ? "wholesale" : "retail");
                      }}
                      className="w-full bg-[#0B0908] border border-[#362A21] rounded-xl px-3 py-2 mt-1 text-white"
                    >
                      <option value="roasted">Retail — Flavored Roasted</option>
                      <option value="packs">Retail — Size Pack</option>
                      <option value="wholesale">Wholesale — Bulk Sack</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[#9C8E7E]">Rate / Price (₹)</label>
                    <input
                      type="number"
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      className="w-full bg-[#0B0908] border border-[#362A21] rounded-xl px-3 py-2 mt-1 text-white"
                    />
                  </div>

                  <div>
                    <label className="text-[#9C8E7E]">Stock Quantity</label>
                    <input
                      type="number"
                      value={newStock}
                      onChange={(e) => setNewStock(e.target.value)}
                      className="w-full bg-[#0B0908] border border-[#362A21] rounded-xl px-3 py-2 mt-1 text-white"
                    />
                  </div>

                  <div>
                    <label className="text-[#9C8E7E]">Pack / Weight Label</label>
                    <input
                      type="text"
                      value={newWeight}
                      onChange={(e) => setNewWeight(e.target.value)}
                      className="w-full bg-[#0B0908] border border-[#362A21] rounded-xl px-3 py-2 mt-1 text-white"
                    />
                  </div>

                  <div>
                    <label className="text-[#9C8E7E]">Badge Label</label>
                    <input
                      type="text"
                      value={newBadge}
                      onChange={(e) => setNewBadge(e.target.value)}
                      className="w-full bg-[#0B0908] border border-[#362A21] rounded-xl px-3 py-2 mt-1 text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[#9C8E7E]">
                    Packaging Image Path (/pouch-pink-salt.jpg, /sack-wholesale.png, or URL)
                  </label>
                  <input
                    type="text"
                    value={newImage}
                    onChange={(e) => setNewImage(e.target.value)}
                    className="w-full bg-[#0B0908] border border-[#362A21] rounded-xl px-3 py-2 mt-1 text-white"
                  />
                </div>

                <div>
                  <label className="text-[#9C8E7E]">Highlight Note</label>
                  <input
                    type="text"
                    value={newNutrition}
                    onChange={(e) => setNewNutrition(e.target.value)}
                    className="w-full bg-[#0B0908] border border-[#362A21] rounded-xl px-3 py-2 mt-1 text-white"
                  />
                </div>

                <div>
                  <label className="text-[#9C8E7E]">Short Description</label>
                  <textarea
                    rows={2}
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    className="w-full bg-[#0B0908] border border-[#362A21] rounded-xl px-3 py-2 mt-1 text-white"
                  />
                </div>

                <label className="inline-flex items-center gap-2 cursor-pointer text-[#E5DCD0]">
                  <input
                    type="checkbox"
                    checked={newInStock}
                    onChange={(e) => setNewInStock(e.target.checked)}
                    className="rounded"
                  />
                  <span>Mark as In Stock initially</span>
                </label>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#F4D58D] to-[#D4AF37] text-[#0B0908] py-3 rounded-2xl font-extrabold text-sm"
                >
                  Add Product to Storefront
                </button>
              </form>
            )}

            {/* Tab 3: Publish to All Visitors */}
            {adminTab === "publish" && (
              <div className="space-y-3 text-xs">
                <p className="text-[#C8B9A6] leading-relaxed">
                  Because this is a static template without a live database, changes saved in the browser only stay on that device unless you update{" "}
                  <code className="text-[#F4D58D]">INITIAL_PRODUCTS</code> in{" "}
                  <code className="text-[#F4D58D]">app/page.tsx</code> on GitHub. Copy the snippet below and replace{" "}
                  <code className="text-[#F4D58D]">INITIAL_PRODUCTS</code> in{" "}
                  <code className="text-[#F4D58D]">app/page.tsx</code>:
                </p>

                <button
                  onClick={handleCopyUpdatedCode}
                  className="bg-[#D4AF37] hover:brightness-110 text-[#0B0908] px-4 py-2.5 rounded-xl font-extrabold inline-flex items-center gap-2"
                >
                  {copiedCode ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedCode ? "Copied Updated Catalog Code" : "Copy Updated Catalog Code"}</span>
                </button>

                <pre className="bg-[#0B0908] border border-[#2A211A] rounded-2xl p-4 overflow-x-auto text-[11px] text-[#E5DCD0] max-h-64">
                  {buildUpdatedPageTsx()}
                </pre>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
