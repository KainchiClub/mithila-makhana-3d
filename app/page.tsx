"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  ShoppingBag,
  ShieldCheck,
  Truck,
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
  Copy,
  Check,
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  tag: string;
  accent: string;
  badge: string;
  weight: string;
  price: number;
  stock: number;
  mode: "retail" | "wholesale";
  image: string;
  description: string;
  nutrition: string;
}

const STORAGE_KEY = "mithila_products_v6_2";

const DEFAULT_PRODUCTS: Product[] = [
  {
    id: "ret-1",
    name: "Himalayan Pink Salt Roasted",
    tag: "250g • 500g • 1kg Packs",
    accent: "#D4AF37",
    badge: "SIGNATURE EDITION",
    weight: "250g Matte Gold Zipper Pouch",
    price: 299,
    stock: 140,
    mode: "retail",
    image: "/pouch-retail.png",
    description:
      "Hand-selected 6 Suta+ snow-white Mithila makhana slow-roasted over traditional clay hearths with pure Himalayan rock salt.",
    nutrition: "9.7g Protein • 0g Trans Fat • GI-Tagged Bihar Origin",
  },
  {
    id: "ret-2",
    name: "Royal Family Reserve Pack",
    tag: "500g Value Pouch",
    accent: "#B88928",
    badge: "MOST POPULAR",
    weight: "500g Matte Black & Gold Pouch",
    price: 549,
    stock: 85,
    mode: "retail",
    image: "/pouch-retail.png",
    description:
      "Extra-crunchy jumbo lotus pops sealed in nitrogen-flushed moisture-lock pouches for lasting freshness.",
    nutrition: "High Fiber • Gluten Free • Zero Preservatives",
  },
  {
    id: "ret-3",
    name: "Artisanal Connoisseur Tower",
    tag: "1 KG Tall Reserve",
    accent: "#C85A32",
    badge: "LIMITED HARVEST",
    weight: "1 KG Luxury Tall Zipper Pouch",
    price: 999,
    stock: 50,
    mode: "retail",
    image: "/pouch-retail.png",
    description:
      "Our flagship 1 KG collector pouch filled with unbroken 24mm+ export-grade roasted fox nuts.",
    nutrition: "100% Natural • Lab Tested < 3.5% Moisture",
  },
  {
    id: "whl-1",
    name: "6 Suta+ Export Grade Master Sack",
    tag: "24mm+ Jumbo Whole Pops",
    accent: "#D4AF37",
    badge: "EXPORT GRADE",
    weight: "10 KG Food-Grade Woven Sack",
    price: 11800,
    stock: 45,
    mode: "wholesale",
    image: "/sack-wholesale.png",
    description:
      "Directly sourced from Purnia & Darbhanga wetland clusters. Hand-graded snow-white pops ideal for global export and luxury retail.",
    nutrition: "98.5% Pop Ratio • FSSAI & Phytosanitary Ready",
  },
  {
    id: "whl-2",
    name: "5 Suta Commercial Bulk Grade",
    tag: "20mm–23mm Uniform Grade",
    accent: "#8C6D23",
    badge: "B2B WHOLESALE",
    weight: "10 KG Food-Grade Woven Sack",
    price: 9600,
    stock: 70,
    mode: "wholesale",
    image: "/sack-wholesale.png",
    description:
      "Uniformly popped 5 Suta fox nuts engineered for D2C private-label brands, commercial roasting units, and gourmet distributors.",
    nutrition: "Inner Poly-Liner Sealed • Full GST Invoice",
  },
];

export default function Home() {
  const [storeMode, setStoreMode] = useState<"retail" | "wholesale">("retail");
  const [products, setProducts] = useState<Product[]>(DEFAULT_PRODUCTS);
  const [draftProducts, setDraftProducts] = useState<Product[]>(DEFAULT_PRODUCTS);
  const [cart, setCart] = useState<{ [id: string]: number }>({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [pincode, setPincode] = useState("");
  const [deliveryMsg, setDeliveryMsg] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  const [showPinModal, setShowPinModal] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [copiedPrices, setCopiedPrices] = useState(false);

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

  const openAdminWithDraft = () => {
    setDraftProducts(products.map((item) => ({ ...item })));
    setSaveNotice(null);
    setIsAdminOpen(true);
  };

  const handleSaveAdminChanges = () => {
    const cleaned = draftProducts.map((item) => ({
      ...item,
      price: Number.isFinite(Number(item.price)) && Number(item.price) >= 0 ? Number(item.price) : 0,
      stock: Number.isFinite(Number(item.stock)) && Number(item.stock) >= 0 ? Number(item.stock) : 0,
    }));
    setProducts(cleaned);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned));
      setSaveNotice("Pricing & stock saved in this browser.");
    } catch {
      setSaveNotice("Updated on current screen (browser storage blocked).");
    }
  };

  const copyPriceSummary = () => {
    const summary = draftProducts
      .map((p) => `${p.name} (${p.mode}): ₹${p.price} | Stock: ${p.stock}`)
      .join("\n");
    if (navigator.clipboard) {
      navigator.clipboard.writeText(summary).catch(() => {});
    }
    setCopiedPrices(true);
    setTimeout(() => setCopiedPrices(false), 2000);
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

  const checkPincode = () => {
    if (pincode.length !== 6) {
      setDeliveryMsg("Please enter a valid 6-digit Indian Pincode.");
      return;
    }
    if (pincode.startsWith("8")) {
      setDeliveryMsg(
        `✅ Pincode ${pincode}: Express 24–48 hrs dispatch & VRL Bulk Cargo available.`
      );
    } else {
      setDeliveryMsg(
        `✅ Pincode ${pincode}: Shiprocket Air / Delhivery Surface (3–5 Business Days) available.`
      );
    }
  };

  const handlePinVerify = () => {
    if (pinInput === "2026") {
      setShowPinModal(false);
      setPinInput("");
      openAdminWithDraft();
    } else {
      alert("Incorrect PIN. Please try again.");
    }
  };

  const filteredProducts = products.filter((p) => p.mode === storeMode);

  const faqs = [
    {
      q: "What is the difference between 4 Suta, 5 Suta, and 6 Suta+ Makhana?",
      a: "Suta is the traditional unit used to measure lotus seed diameter. 6 Suta+ (24mm+) represents the largest, roundest, hand-graded export-quality pops, whereas 5 Suta is ideal for premium retail pouches and 4 Suta is tailored for commercial seasoning and roasting.",
    },
    {
      q: "Are your fox nuts harvested directly from Mithila wetlands in Bihar?",
      a: "Yes. Every batch is hand-harvested from GI-tagged wetlands across Purnia, Madhubani, and Darbhanga, popped over traditional clay hearths (Bhatti) using wooden paddles, and sealed immediately to preserve natural crunch.",
    },
    {
      q: "What is the Minimum Order Quantity (MOQ) and GST documentation for Wholesale?",
      a: "Our wholesale bulk orders start at just 10 KG (1 food-grade woven master sack). Every B2B and retail order includes a compliant GST tax invoice, FSSAI batch traceability, and moisture test certification.",
    },
    {
      q: "How do you ensure the Makhana stays crisp during long-distance transit?",
      a: "Retail packs utilize multi-layer matte barrier pouches with airtight resealable zippers, while wholesale sacks are lined with food-grade moisture-proof poly liners to maintain < 4% moisture content.",
    },
    {
      q: "What are the shipping timelines and return policies?",
      a: "Retail orders are dispatched within 24 hours via Shiprocket/Delhivery (3–5 days pan-India). Wholesale cargo dispatches via VRL/SafeExpress. If any seal is damaged upon delivery, we offer an instant 100% replacement guarantee.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0B0908] text-[#F5EFE6] font-sans selection:bg-[#D4AF37] selection:text-black">
      {/* Top Luxury Bar */}
      <div className="bg-[#060504] border-b border-[#241D17] text-[#C8B9A6] text-[11px] sm:text-xs py-2 px-4 sm:px-8 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
          <span>100% Authentic GI-Tagged Mithila Makhana • FSSAI: 10426000001234</span>
        </div>
        <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          Direct Purnia Farm-to-Door Dispatch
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
            Explore Storefront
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
            poster="/pouch-retail.png"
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
            src="/pouch-retail.png"
            alt="Mithila Heritage Craft Showcase"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0908] via-[#0B0908]/45 to-black/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0908]/85 via-[#0B0908]/35 to-transparent" />

        {/* Top Video Controls Bar */}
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
                {isPlaying ? <Pause className="w-3.5 h-3.5 text-[#D4AF37]" /> : <Play className="w-3.5 h-3.5 text-[#D4AF37]" />}
                <span>{isPlaying ? "Pause" : "Play"}</span>
              </button>
              <button
                onClick={toggleMute}
                className="bg-black/75 hover:bg-black text-[#F5E6C8] border border-[#D4AF37]/45 px-3 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 transition"
                title={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5 text-[#D4AF37]" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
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
              Witness the authentic journey: hand-harvested lotus seeds from Bihar’s
              ancient wetlands, roasted over clay hearths, popped by master artisans, and
              sealed in luxury pouches.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#storefront"
                onClick={() => setStoreMode("retail")}
                className="bg-gradient-to-r from-[#F4D58D] via-[#D4AF37] to-[#B88928] hover:brightness-110 text-[#0B0908] px-7 py-3.5 rounded-full text-sm font-extrabold tracking-wide shadow-xl transition"
              >
                Shop Retail Pouches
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
                <span>04. Global Dispatch</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Farm Storefront */}
      <main id="storefront" className="max-w-6xl mx-auto px-4 sm:px-8 pt-16 pb-24 space-y-20">
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div>
              <span className="text-xs font-bold tracking-[0.22em] text-[#D4AF37] uppercase">
                Curated Collection
              </span>
              <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-1">
                Direct Farm Storefront
              </h3>
              <p className="text-sm text-[#A89A8A] mt-1">
                Select between luxury stand-up retail pouches or 10kg export-grade wholesale sacks.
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
                Retail (250g – 1kg Pouches)
              </button>
              <button
                onClick={() => setStoreMode("wholesale")}
                className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition ${
                  storeMode === "wholesale"
                    ? "bg-gradient-to-r from-[#F4D58D] to-[#D4AF37] text-[#0B0908] shadow-md"
                    : "text-[#BFB2A2] hover:text-white"
                }`}
              >
                Wholesale (10kg Bulk Sacks)
              </button>
            </div>
          </div>

          {/* Pincode & Cargo Availability */}
          <div className="bg-[#14100D] border border-[#2A211A] rounded-3xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
            <div className="flex items-start gap-3.5">
              <div className="p-3 rounded-2xl bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 shrink-0">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm sm:text-base text-white">
                  Live Shipping & Cargo Availability (Shiprocket / Delhivery / VRL)
                </h4>
                <p className="text-xs text-[#9C8E7E] mt-0.5">
                  Enter your 6-digit Pincode to check express air delivery or bulk freight transit time.
                </p>
                {deliveryMsg && (
                  <p className="text-xs font-semibold text-emerald-400 mt-2">
                    {deliveryMsg}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                placeholder="Enter 6-digit Pincode"
                className="bg-[#0B0908] border border-[#362A21] text-white rounded-2xl px-4 py-3 text-sm w-48 focus:outline-none focus:border-[#D4AF37]"
              />
              <button
                onClick={checkPincode}
                className="bg-[#D4AF37] hover:brightness-110 text-[#0B0908] px-6 py-3 rounded-2xl text-sm font-extrabold transition"
              >
                Check
              </button>
            </div>
          </div>

          {/* Luxury Product Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product) => (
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

                  <span className="absolute top-3.5 right-3.5 bg-black/75 backdrop-blur-md text-emerald-400 border border-emerald-500/30 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    In Stock ({product.stock})
                  </span>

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
                      <p className="text-[11px] text-[#8A7C6D]">Inclusive of GST</p>
                    </div>

                    <button
                      onClick={() => addToCart(product.id)}
                      className="bg-gradient-to-r from-[#F4D58D] to-[#D4AF37] hover:brightness-110 active:scale-95 text-[#0B0908] px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition shadow-lg flex items-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add to Order</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* English FAQ Section */}
        <section className="max-w-3xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <span className="inline-block bg-[#1A1410] border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold px-4 py-1 rounded-full tracking-wider">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Quality Grades, Wholesale Orders & Shipping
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

      {/* Footer & Admin Vault */}
      <footer className="bg-[#060504] border-t border-[#221B15] text-[#A89A8A] py-14 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs sm:text-sm">
          <div className="space-y-3">
            <h4 className="text-[#D4AF37] font-bold text-base tracking-wide">
              MITHILA HERITAGE
            </h4>
            <p className="leading-relaxed">
              From Bihar’s sacred wetlands to global gourmet kitchens. Packaged in
              luxury matte pouches and export-grade bulk sacks.
            </p>
            <p className="text-emerald-400 font-medium">FSSAI Lic: 10426000001234</p>
            <p>GSTIN: 10AABCM1234F1Z5</p>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-[#D4AF37] font-bold">Official Contact & Address</h4>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>
                Plot 14, Mithila Makhana Agro Park, Purnia - Darbhanga Highway, Bihar 854301
              </span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>+91 98765 43210</span>
            </p>
            <p className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>www.mithilaheritage.in | orders@mithilaheritage.in</span>
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-[#D4AF37] font-bold">Legal & Store Policies</h4>
            <ul className="space-y-1.5">
              <li>• Selling, Pricing & GST Compliance</li>
              <li>• Pan-India Air & Bulk Cargo Policy</li>
              <li>• 100% Seal-Integrity Replacement Guarantee</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-[#D4AF37] font-bold">Logistics & Payments</h4>
            <ul className="space-y-1.5">
              <li>• Logistics: Delhivery, Shiprocket, VRL Cargo</li>
              <li>• Payments: Razorpay PCI-DSS, UPI (mithilaheritage@okaxis)</li>
              <li>• Security: Cloudflare Edge Protection</li>
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-[#1D1611] flex items-center justify-between text-xs text-[#7A6A58]">
          <span
            onDoubleClick={() => setShowPinModal(true)}
            className="cursor-pointer select-none hover:text-[#D4AF37]"
            title="Double-click for Admin Vault"
          >
            © 2026 MITHILA HERITAGE. v6.2
          </span>
          <span>Harvested & Roasted in Purnia, Bihar</span>
        </div>
      </footer>

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
          <div className="bg-[#14100D] border-l border-[#2A211A] w-full max-w-md h-full p-6 flex flex-col justify-between overflow-y-auto text-white">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#2A211A]">
                <h3 className="font-extrabold text-lg text-[#F5E6C8]">
                  Your Order Bag ({totalItems})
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
                  Your bag is currently empty. Add retail pouches or bulk sacks from the storefront.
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
                      placeholder="Full Name / Company Name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-[#0B0908] border border-[#362A21] rounded-xl px-3.5 py-2.5 text-sm text-white"
                    />
                    <input
                      type="tel"
                      placeholder="WhatsApp Mobile Number"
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
                  <span>Total Payable (incl. GST)</span>
                  <span>₹{totalAmount.toLocaleString("en-IN")}</span>
                </div>

                {orderSuccess ? (
                  <div className="bg-emerald-950 border border-emerald-500/40 text-emerald-300 p-3 rounded-xl text-xs font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Order Confirmed! Dispatch details are being sent via WhatsApp.</span>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setOrderSuccess(true);
                      setTimeout(() => {
                        setCart({});
                        setOrderSuccess(false);
                        setIsCartOpen(false);
                      }, 2500);
                    }}
                    className="w-full bg-gradient-to-r from-[#F4D58D] to-[#D4AF37] text-[#0B0908] py-3.5 rounded-2xl font-extrabold text-sm shadow-lg"
                  >
                    Confirm & Place Order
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
              Unlock Panel
            </button>
          </div>
        </div>
      )}

      {/* Admin Panel */}
      {isAdminOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#14100D] border border-[#362A21] rounded-3xl p-6 w-full max-w-2xl max-h-[85vh] overflow-y-auto space-y-5 shadow-2xl text-white">
            <div className="flex items-center justify-between border-b border-[#2A211A] pb-3">
              <h3 className="font-extrabold text-lg text-[#F5E6C8]">
                Mithila Heritage Studio Admin
              </h3>
              <button
                onClick={() => setIsAdminOpen(false)}
                className="p-1.5 rounded-full bg-[#241C16]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {saveNotice && (
              <div className="bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 px-4 py-2.5 rounded-2xl text-xs font-semibold flex items-center justify-between gap-2">
                <span>{saveNotice}</span>
                <button
                  onClick={copyPriceSummary}
                  className="bg-emerald-700/60 hover:bg-emerald-700 text-white px-2.5 py-1 rounded-lg flex items-center gap-1 shrink-0"
                >
                  {copiedPrices ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPrices ? "Copied" : "Copy Prices"}</span>
                </button>
              </div>
            )}

            <div className="space-y-4">
              {draftProducts.map((prod, idx) => (
                <div
                  key={prod.id}
                  className="bg-[#0B0908] p-4 rounded-2xl border border-[#2A211A] space-y-2.5"
                >
                  <div className="font-bold text-sm text-[#D4AF37]">{prod.name}</div>
                  <div className="grid sm:grid-cols-3 gap-2 text-xs">
                    <div>
                      <label className="text-[#9C8E7E]">Price (₹)</label>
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
                      <label className="text-[#9C8E7E]">Photo Path / URL</label>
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
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleSaveAdminChanges}
                className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-2xl font-bold text-sm flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Pricing & Stock</span>
              </button>
              <button
                onClick={() => setIsAdminOpen(false)}
                className="sm:w-36 bg-[#241C16] hover:bg-[#31261E] text-[#F5E6C8] py-3 rounded-2xl font-bold text-sm"
              >
                Done / Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
