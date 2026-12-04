"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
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
  Eye,
  Award,
  Flame,
} from "lucide-react";

const Makhana3DScene = dynamic(() => import("../components/Makhana3DScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[410px] sm:h-[490px] rounded-3xl bg-[#1C1613] border border-[#4A3B30] flex flex-col items-center justify-center text-[#F5E6C8] gap-3">
      <div className="w-10 h-10 border-4 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
      <p className="text-sm font-semibold tracking-wide">Loading 3D Studio Experience...</p>
    </div>
  ),
});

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

const DEFAULT_PRODUCTS: Product[] = [
  {
    id: "ret-1",
    name: "Himalayan Pink Salt",
    tag: "Classic Roasted",
    accent: "#C85A32",
    badge: "BESTSELLER",
    weight: "250g Matte Stand-Up Pouch",
    price: 299,
    stock: 120,
    mode: "retail",
    image:
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=85",
    description:
      "Hand-picked 6 Suta+ Mithila makhana slow-roasted in A2 cow ghee & mineral-rich Himalayan pink salt.",
    nutrition: "9.7g Protein • 0g Trans Fat • Gluten Free",
  },
  {
    id: "ret-2",
    name: "Mithila Pudina Crunch",
    tag: "Garden Mint",
    accent: "#2E6F40",
    badge: "FRESH HARVEST",
    weight: "250g Matte Stand-Up Pouch",
    price: 319,
    stock: 95,
    mode: "retail",
    image:
      "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=900&q=85",
    description:
      "Crisp lotus seeds seasoned with sun-dried Bihar mint leaves, roasted jeera & black salt.",
    nutrition: "9.5g Protein • Rich in Antioxidants",
  },
  {
    id: "ret-3",
    name: "Smoky Peri-Peri Pepper",
    tag: "Bold & Spicy",
    accent: "#9E2A2B",
    badge: "CHEF SPECIAL",
    weight: "250g Matte Stand-Up Pouch",
    price: 329,
    stock: 80,
    mode: "retail",
    image:
      "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=900&q=85",
    description:
      "Fiery bird's eye chili, smoked paprika & crushed Tellicherry pepper over extra-crunchy pops.",
    nutrition: "10g Protein • Zero Artificial Colors",
  },
  {
    id: "whl-1",
    name: "6 Suta+ Export Grade Raw",
    tag: "24mm+ Jumbo Size",
    accent: "#B8860B",
    badge: "EXPORT GRADE",
    weight: "10 kg Jute Burlap Master Sack",
    price: 11800,
    stock: 45,
    mode: "wholesale",
    image:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=85",
    description:
      "Direct from Purnia & Darbhanga clusters. Hand-graded snow-white pops with < 4% moisture.",
    nutrition: "98% Pop Ratio • Lab Tested Batch",
  },
  {
    id: "whl-2",
    name: "5 Suta Commercial Grade",
    tag: "20mm–23mm Uniform",
    accent: "#4A5D23",
    badge: "BULK VALUE",
    weight: "10 kg Jute Burlap Master Sack",
    price: 9600,
    stock: 60,
    mode: "wholesale",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85",
    description:
      "Consistent round pops ideal for D2C private-label brands, commercial roasting & supermarkets.",
    nutrition: "Food-Grade Poly Liner • GST Invoice",
  },
];

export default function Home() {
  const [activeStage, setActiveStage] = useState<number>(0);
  const [storeMode, setStoreMode] = useState<"retail" | "wholesale">("retail");
  const [products, setProducts] = useState<Product[]>(DEFAULT_PRODUCTS);
  const [selectedFlavor, setSelectedFlavor] = useState<Product>(DEFAULT_PRODUCTS[0]);
  const [cart, setCart] = useState<{ [id: string]: number }>({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [pincode, setPincode] = useState("");
  const [deliveryMsg, setDeliveryMsg] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // एडमिन पैनल स्टेट्स
  const [showPinModal, setShowPinModal] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("mithila_products_v5");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setProducts(parsed);
        if (parsed[0]) setSelectedFlavor(parsed[0]);
      } catch {}
    }
  }, []);

  const saveProducts = (updated: Product[]) => {
    setProducts(updated);
    localStorage.setItem("mithila_products_v5", JSON.stringify(updated));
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
      setDeliveryMsg("कृपया सही 6-अंकों का Pincode डालें।");
      return;
    }
    if (pincode.startsWith("8")) {
      setDeliveryMsg(`✅ Pincode ${pincode}: Express 24–48 hrs delivery & VRL Cargo available.`);
    } else {
      setDeliveryMsg(`✅ Pincode ${pincode}: Shiprocket Air / Delhivery Surface (3–5 Days) available.`);
    }
  };

  const handlePinVerify = () => {
    if (pinInput === "2026") {
      setShowPinModal(false);
      setPinInput("");
      setIsAdminOpen(true);
    } else {
      alert("गलत PIN! कृपया पुनः प्रयास करें।");
    }
  };

  const filteredProducts = products.filter((p) => p.mode === storeMode);

  const faqs = [
    {
      q: "4 Suta, 5 Suta और 6 Suta+ मखाना में क्या अंतर है?",
      a: "Suta मखाना के दाने के आकार (Size) को मापने की पारंपरिक इकाई है। 6 Suta+ सबसे बड़ा (24mm+), गोल और एक्सपोर्ट-क्वालिटी का हाथ से चुना हुआ दाना होता है, जबकि 5 Suta प्रीमियम रिटेल पैकिंग और 4 Suta कमर्शियल रोस्टिंग के लिए सबसे उपयुक्त है।",
    },
    {
      q: "क्या आपके मखाना सीधे बिहार के तालाबों से आते हैं?",
      a: "जी हाँ, हमारे सभी मखाना सीधे पूर्णिया, मधुबनी और दरभंगा के GI-टैग वाले पारंपरिक तालाबों से हार्वेस्ट होकर हमारी अपनी भट्टी में प्रोसेस होते हैं।",
    },
    {
      q: "होलसेल (Bulk) ऑर्डर की न्यूनतम मात्रा (MOQ) और GST इनवॉइस की क्या व्यवस्था है?",
      a: "होलसेल ऑर्डर के लिए न्यूनतम मात्रा 10 kg (1 जूट मास्टर सैक) है। हर B2B और B2C ऑर्डर के साथ 100% पक्का GST बिल और FSSAI बैच सर्टिफिकेट दिया जाता है।",
    },
    {
      q: "पैकेजिंग कैसी होती है ताकि मखाना सीले नहीं (Crispy रहे)?",
      a: "रिटेल पैक फूड-ग्रेड रीसीलेबल ज़िपर और नाइट्रोजन-फ्लश्ड मॉइस्चर-बैरियर लाइनिंग वाले Stand-Up Pouches में आते हैं, जबकि होलसेल पैक इनर पॉली-लाइनर के साथ Jute Burlap Sacks में सील होते हैं।",
    },
  ];

  return (
    <div className="min-h-screen bg-[#14100E] text-[#F5EFE6] font-sans selection:bg-[#D4AF37] selection:text-black">
      {/* टॉप ट्रस्ट बार */}
      <div className="bg-[#0D0A09] border-b border-[#2B221C] text-[#D8CBB8] text-xs py-2 px-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
          <span>100% Authentic Bihar GI-Tagged Makhana | FSSAI: 10426000001234</span>
        </div>
        <span className="text-emerald-400 font-medium flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          Direct Purnia Farm Dispatch
        </span>
      </div>

      {/* स्टिकी लग्ज़री हेडर */}
      <header className="sticky top-0 z-30 bg-[#14100E]/90 backdrop-blur-xl border-b border-[#2E241E] px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#9E7322] text-[#14100E] flex items-center justify-center font-serif font-extrabold text-lg shadow-lg">
            M
          </div>
          <div>
            <h1 className="font-bold text-base sm:text-lg tracking-wide text-[#F5E6C8] leading-none">
              MITHILA HERITAGE
            </h1>
            <p className="text-[10px] tracking-[0.25em] text-[#D4AF37] mt-1 font-semibold">
              FARM • ROAST • EXPORT
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsCartOpen(true)}
          className="bg-gradient-to-r from-[#D4AF37] to-[#B88928] hover:brightness-110 active:scale-95 transition text-[#14100E] px-4 py-2.5 rounded-full text-sm font-extrabold flex items-center gap-2 shadow-lg"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Cart ({totalItems})</span>
        </button>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-8 pt-6 pb-20 space-y-20">
        {/* हीरो सेक्शन + लाइव 3D स्टूडियो */}
        <section className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 bg-[#261E19] border border-[#D4AF37]/40 text-[#D4AF37] px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>360° REAL-TIME PACKAGING & FARM VIEW</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
              From Sacred Wetlands to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F4D58D] to-[#D4AF37]">
                Artisanal Crunch.
              </span>
            </h2>

            <p className="text-[#BFB2A2] text-sm sm:text-base leading-relaxed">
              बिहार के तालाबों से चुने गए 6 Suta+ मखानों को पारंपरिक भट्टी में भूनकर, पारदर्शी
              विंडो वाले प्रीमियम पाउच और एक्सपोर्ट जूट बैग्स में सीधे आप तक पहुँचाया जाता है।
            </p>

            {/* 3D व्यू मोड सिलेक्टर */}
            <div className="space-y-2.5 pt-1">
              {[
                {
                  id: 0,
                  title: "360° Packaging & Transparent Window",
                  sub: "अंदर भरे 6 Suta+ मखाने और जूट सैक को घुमाकर देखें",
                },
                {
                  id: 1,
                  title: "Stage 1: Mithila Wetland Pond",
                  sub: "तालाब के कमल पत्तों के बीच तैरते ताज़ा Guri seeds",
                },
                {
                  id: 2,
                  title: "Stage 2: Live Bhatti Roasting",
                  sub: "गरम कड़ाही में उछलते हुए क्रिस्प मखानों का दृश्य",
                },
              ].map((st) => {
                const active = activeStage === st.id;
                return (
                  <button
                    key={st.id}
                    onClick={() => setActiveStage(st.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                      active
                        ? "bg-gradient-to-r from-[#2D221A] to-[#211914] border-[#D4AF37] shadow-lg"
                        : "bg-[#1B1512] hover:bg-[#231B17] border-[#2E241E]"
                    }`}
                  >
                    <div>
                      <div
                        className={`font-bold text-sm sm:text-base ${
                          active ? "text-[#F4D58D]" : "text-[#E5DCD0]"
                        }`}
                      >
                        {st.title}
                      </div>
                      <div className="text-xs text-[#9C8E7E] mt-0.5">{st.sub}</div>
                    </div>
                    <span
                      className={`shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-lg ${
                        active
                          ? "bg-[#D4AF37] text-[#14100E]"
                          : "bg-[#2A211B] text-[#BFB2A2]"
                      }`}
                    >
                      3D Live
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3D व्यूपोर्ट + नीचे क्विक फ़्लेवर स्वैचर */}
          <div className="lg:col-span-7 space-y-3">
            <Makhana3DScene
              activeStage={activeStage}
              selectedFlavor={{
                name: selectedFlavor.name,
                accent: selectedFlavor.accent,
                badge: selectedFlavor.badge,
              }}
            />

            {/* लाइव 3D पाउच कलर/फ़्लेवर प्रीव्यू बार */}
            <div className="bg-[#1B1512] border border-[#2E241E] rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-[#9C8E7E] font-medium pl-1">
                Live 3D Pouch Flavor Preview:
              </span>
              <div className="flex flex-wrap gap-2">
                {products.slice(0, 3).map((fl) => (
                  <button
                    key={fl.id}
                    onClick={() => {
                      setActiveStage(0);
                      setSelectedFlavor(fl);
                    }}
                    className={`text-xs font-bold px-3 py-1.5 rounded-full border transition flex items-center gap-1.5 ${
                      selectedFlavor.id === fl.id
                        ? "border-[#D4AF37] bg-[#2D221A] text-[#F4D58D]"
                        : "border-[#332821] bg-[#14100E] text-[#BFB2A2] hover:text-white"
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: fl.accent }}
                    />
                    <span>{fl.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* डायरेक्ट फार्म स्टोरफ्रंट */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h3 className="text-3xl font-extrabold tracking-tight text-white">
                Direct Farm Storefront
              </h3>
              <p className="text-sm text-[#9C8E7E] mt-1">
                रिटेल पैक या होलसेल बल्क जूट बैग चुनें और 3D में पैकेजिंग इंस्पेक्ट करें
              </p>
            </div>

            <div className="inline-flex bg-[#1E1814] p-1.5 rounded-full border border-[#332821] self-start">
              <button
                onClick={() => setStoreMode("retail")}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition ${
                  storeMode === "retail"
                    ? "bg-[#D4AF37] text-[#14100E] shadow"
                    : "text-[#BFB2A2] hover:text-white"
                }`}
              >
                Retail (Stand-Up Pouches)
              </button>
              <button
                onClick={() => setStoreMode("wholesale")}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition ${
                  storeMode === "wholesale"
                    ? "bg-[#D4AF37] text-[#14100E] shadow"
                    : "text-[#BFB2A2] hover:text-white"
                }`}
              >
                Wholesale (10kg Jute Bags)
              </button>
            </div>
          </div>

          {/* पिनकोड और कार्गो एस्टीमेटर */}
          <div className="bg-[#1B1512] border border-[#2E241E] rounded-3xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-2xl bg-[#D4AF37]/10 text-[#D4AF37] shrink-0">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm sm:text-base text-white">
                  Live Shipping & Cargo Estimator (Shiprocket / Delhivery / VRL)
                </h4>
                <p className="text-xs text-[#9C8E7E] mt-0.5">
                  अपना 6-digit Pincode डाल कर डिलीवरी और ट्रांसपोर्ट उपलब्धता जांचें
                </p>
                {deliveryMsg && (
                  <p className="text-xs font-semibold text-emerald-400 mt-1.5">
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
                className="bg-[#14100E] border border-[#382C24] text-white rounded-2xl px-4 py-2.5 text-sm w-48 focus:outline-none focus:border-[#D4AF37]"
              />
              <button
                onClick={checkPincode}
                className="bg-[#D4AF37] hover:brightness-110 text-[#14100E] px-5 py-2.5 rounded-2xl text-sm font-extrabold transition"
              >
                Check
              </button>
            </div>
          </div>

          {/* प्रोडक्ट कार्ड्स ग्रिड */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-[#1B1512] rounded-3xl border border-[#2E241E] hover:border-[#D4AF37]/60 overflow-hidden shadow-lg transition-all duration-300 flex flex-col"
              >
                {/* हाई-रेज़ोल्यूशन प्रोडक्ट विजुअल */}
                <div className="relative h-60 w-full overflow-hidden bg-[#241C18]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1B1512] via-black/25 to-transparent" />

                  <span
                    style={{ backgroundColor: product.accent }}
                    className="absolute top-3 left-3 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md"
                  >
                    {product.tag}
                  </span>

                  <span className="absolute top-3 right-3 bg-black/75 backdrop-blur-md text-emerald-400 border border-emerald-500/30 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    In Stock ({product.stock})
                  </span>

                  {/* 3D में देखने का बटन */}
                  <button
                    onClick={() => {
                      setActiveStage(0);
                      setSelectedFlavor(product);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="absolute bottom-3 right-3 bg-black/80 hover:bg-[#D4AF37] text-[#F4D58D] hover:text-black border border-[#D4AF37]/50 text-[11px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 transition"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Inspect in 3D</span>
                  </button>

                  <div className="absolute bottom-3 left-3 text-[#F5E6C8] text-xs font-medium flex items-center gap-1.5">
                    <Package className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{product.weight}</span>
                  </div>
                </div>

                {/* कार्ड डिटेल्स */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#D4AF37]">
                      <Award className="w-3.5 h-3.5" />
                      <span>{product.nutrition}</span>
                    </div>
                    <h4 className="font-extrabold text-xl text-white">{product.name}</h4>
                    <p className="text-xs text-[#A89A8A] leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#2E241E] flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-extrabold text-[#F5E6C8]">
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>
                      <p className="text-[11px] text-[#8A7C6D]">Inclusive of all taxes</p>
                    </div>

                    <button
                      onClick={() => addToCart(product.id)}
                      className="bg-gradient-to-r from-[#D4AF37] to-[#B88928] hover:brightness-110 active:scale-95 text-[#14100E] px-4 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition shadow-md flex items-center gap-1"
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

        {/* FAQ सेक्शन */}
        <section className="max-w-3xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <span className="inline-block bg-[#261E19] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold px-3.5 py-1 rounded-full">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              मखाना क्वालिटी, बल्क ऑर्डर और डिलीवरी से जुड़े सवाल
            </h3>
          </div>

          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-[#1B1512] border border-[#2E241E] rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left font-bold text-sm sm:text-base text-[#F5E6C8] flex items-center justify-between gap-4"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#D4AF37] shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-[#B8AA96] leading-relaxed border-t border-[#2A211B] pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* फुटर */}
      <footer className="bg-[#0D0A09] border-t border-[#261E19] text-[#B8AA96] py-12 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs sm:text-sm">
          <div className="space-y-3">
            <h4 className="text-[#D4AF37] font-bold text-base">MITHILA HERITAGE</h4>
            <p className="leading-relaxed">
              Direct from Bihar wetlands to global kitchens. Packaged in matte stand-up
              pouches and export-grade jute burlap sacks.
            </p>
            <p className="text-emerald-400 font-medium">FSSAI Lic: 10426000001234</p>
            <p>GSTIN: 10AABCM1234F1Z5</p>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-[#D4AF37] font-bold">Official Contact & Address</h4>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>Plot 14, Mithila Makhana Agro Park, Purnia - Darbhanga Highway, Bihar 854301</span>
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
              <li>• Selling, Pricing & GST Policy</li>
              <li>• Online Delivery & Cargo Policy</li>
              <li>• Return & Refund Policy (Food Safety)</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-[#D4AF37] font-bold">Security & Payments</h4>
            <ul className="space-y-1.5">
              <li>• Partners: Delhivery, Shiprocket, VRL Cargo</li>
              <li>• Gateway: Razorpay PCI-DSS, UPI (mithilaheritage@okaxis)</li>
              <li>• Protection: Cloudflare WAF + Anti-Brute-Force</li>
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-[#241C17] flex items-center justify-between text-xs text-[#7A6A58]">
          <span
            onDoubleClick={() => setShowPinModal(true)}
            className="cursor-pointer select-none hover:text-[#D4AF37]"
            title="Admin Vault"
          >
            © 2026 MITHILA HERITAGE. v5.0
          </span>
          <span>Crafted in Purnia, Bihar</span>
        </div>
      </footer>

      {/* कार्ट ड्रॉअर */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end">
          <div className="bg-[#1B1512] border-l border-[#2E241E] w-full max-w-md h-full p-6 flex flex-col justify-between overflow-y-auto text-white">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#2E241E]">
                <h3 className="font-extrabold text-lg text-[#F5E6C8]">
                  Your Order Cart ({totalItems})
                </h3>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full hover:bg-[#2A211B]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {totalItems === 0 ? (
                <p className="text-center text-sm text-[#9C8E7E] py-16">
                  आपकी कार्ट अभी खाली है। स्टोरफ्रंट से मखाना पैक जोड़ें।
                </p>
              ) : (
                <div className="space-y-4 py-4">
                  {Object.entries(cart).map(([id, qty]) => {
                    const p = products.find((item) => item.id === id);
                    if (!p) return null;
                    return (
                      <div
                        key={id}
                        className="bg-[#14100E] p-3.5 rounded-2xl border border-[#2E241E] flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="font-bold text-sm text-[#F5E6C8]">{p.name}</div>
                          <div className="text-xs text-[#9C8E7E]">
                            ₹{p.price} × {qty} = ₹{(p.price * qty).toLocaleString("en-IN")}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateCartQty(id, -1)}
                            className="p-1.5 rounded-lg bg-[#2A211B]"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-bold text-sm w-5 text-center">{qty}</span>
                          <button
                            onClick={() => updateCartQty(id, 1)}
                            className="p-1.5 rounded-lg bg-[#2A211B]"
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
                      placeholder="Your Full Name / Business Name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-[#14100E] border border-[#382C24] rounded-xl px-3.5 py-2.5 text-sm text-white"
                    />
                    <input
                      type="tel"
                      placeholder="WhatsApp Mobile Number"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-[#14100E] border border-[#382C24] rounded-xl px-3.5 py-2.5 text-sm text-white"
                    />
                  </div>
                </div>
              )}
            </div>

            {totalItems > 0 && (
              <div className="pt-4 border-t border-[#2E241E] space-y-3">
                <div className="flex justify-between font-extrabold text-base text-[#F5E6C8]">
                  <span>Total Payable (incl. GST)</span>
                  <span>₹{totalAmount.toLocaleString("en-IN")}</span>
                </div>

                {orderSuccess ? (
                  <div className="bg-emerald-950 border border-emerald-500/40 text-emerald-300 p-3 rounded-xl text-xs font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Order Placed! हमारी टीम WhatsApp पर कन्फर्मेशन भेज रही है।</span>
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
                    className="w-full bg-gradient-to-r from-[#D4AF37] to-[#B88928] text-[#14100E] py-3 rounded-2xl font-extrabold text-sm shadow-lg"
                  >
                    Confirm & Place Order
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* एडमिन PIN मोडल */}
      {showPinModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1B1512] border border-[#382C24] rounded-3xl p-6 w-full max-w-xs space-y-4 shadow-2xl">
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
              className="w-full bg-[#14100E] border border-[#382C24] rounded-xl px-4 py-2.5 text-center font-bold tracking-widest text-white"
            />
            <button
              onClick={handlePinVerify}
              className="w-full bg-[#D4AF37] text-[#14100E] py-2.5 rounded-xl font-extrabold text-sm"
            >
              Unlock Panel
            </button>
          </div>
        </div>
      )}

      {/* एडमिन पैनल */}
      {isAdminOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1B1512] border border-[#382C24] rounded-3xl p-6 w-full max-w-2xl max-h-[85vh] overflow-y-auto space-y-5 shadow-2xl text-white">
            <div className="flex items-center justify-between border-b border-[#2E241E] pb-3">
              <h3 className="font-extrabold text-lg text-[#F5E6C8]">
                Mithila Heritage Studio Admin
              </h3>
              <button
                onClick={() => setIsAdminOpen(false)}
                className="p-1.5 rounded-full bg-[#2A211B]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              {products.map((prod, idx) => (
                <div
                  key={prod.id}
                  className="bg-[#14100E] p-4 rounded-2xl border border-[#2E241E] space-y-2.5"
                >
                  <div className="font-bold text-sm text-[#D4AF37]">{prod.name}</div>
                  <div className="grid sm:grid-cols-3 gap-2 text-xs">
                    <div>
                      <label className="text-[#9C8E7E]">Price (₹)</label>
                      <input
                        type="number"
                        value={prod.price}
                        onChange={(e) => {
                          const copy = [...products];
                          copy[idx].price = Number(e.target.value);
                          saveProducts(copy);
                        }}
                        className="w-full bg-[#1B1512] border border-[#382C24] rounded-lg px-2.5 py-1.5 mt-1 font-bold text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[#9C8E7E]">Stock Qty</label>
                      <input
                        type="number"
                        value={prod.stock}
                        onChange={(e) => {
                          const copy = [...products];
                          copy[idx].stock = Number(e.target.value);
                          saveProducts(copy);
                        }}
                        className="w-full bg-[#1B1512] border border-[#382C24] rounded-lg px-2.5 py-1.5 mt-1 font-bold text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[#9C8E7E]">Photo URL</label>
                      <input
                        type="text"
                        value={prod.image}
                        onChange={(e) => {
                          const copy = [...products];
                          copy[idx].image = e.target.value;
                          saveProducts(copy);
                        }}
                        className="w-full bg-[#1B1512] border border-[#382C24] rounded-lg px-2.5 py-1.5 mt-1 text-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setIsAdminOpen(false)}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-2xl font-bold text-sm flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Save & Apply Live Changes</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
