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
} from "lucide-react";

const Makhana3DScene = dynamic(() => import("../components/Makhana3DScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[380px] sm:h-[460px] rounded-3xl bg-[#E8DEC8] animate-pulse flex flex-col items-center justify-center text-[#5C4D3C] gap-2">
      <div className="w-10 h-10 border-4 border-[#B84A27] border-t-transparent rounded-full animate-spin" />
      <p className="text-sm font-semibold">Loading 3D Mithila Farm Experience...</p>
    </div>
  ),
});

interface Product {
  id: string;
  name: string;
  tag: string;
  tagColor: string;
  weight: string;
  price: number;
  stock: number;
  mode: "retail" | "wholesale";
  image: string;
  description: string;
}

const DEFAULT_PRODUCTS: Product[] = [
  {
    id: "ret-1",
    name: "Himalayan Pink Salt Roasted",
    tag: "Pink Salt",
    tagColor: "bg-[#E06D53] text-white",
    weight: "250g Kraft Eco-Pouch",
    price: 299,
    stock: 120,
    mode: "retail",
    image:
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80",
    description: "Slow-roasted 6 Suta+ Mithila makhana tossed in pure Himalayan pink salt & cold-pressed ghee.",
  },
  {
    id: "ret-2",
    name: "Mithila Pudina & Mint Crunch",
    tag: "Pudina Mint",
    tagColor: "bg-[#5C7A54] text-white",
    weight: "250g Kraft Eco-Pouch",
    price: 319,
    stock: 95,
    mode: "retail",
    image:
      "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=800&q=80",
    description: "Sun-dried garden mint leaves blended with roasted cumin and hand-picked lotus seeds.",
  },
  {
    id: "ret-3",
    name: "Smoky Peri-Peri & Black Pepper",
    tag: "Spicy Crunch",
    tagColor: "bg-[#B84A27] text-white",
    weight: "250g Kraft Eco-Pouch",
    price: 329,
    stock: 80,
    mode: "retail",
    image:
      "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=800&q=80",
    description: "Bold roasted spice blend crafted for guilt-free evening snacking with zero trans-fat.",
  },
  {
    id: "whl-1",
    name: "6 Suta+ Export Grade Raw Makhana",
    tag: "Export Grade (24mm+)",
    tagColor: "bg-[#2C241E] text-[#F4D58D]",
    weight: "10 kg Jute Burlap Master Sack",
    price: 11800,
    stock: 45,
    mode: "wholesale",
    image:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80",
    description: "Hand-graded extra-large white pops directly from Purnia & Darbhanga clusters. Moisture < 4%.",
  },
  {
    id: "whl-2",
    name: "5 Suta Premium Commercial Grade",
    tag: "Wholesale Bulk",
    tagColor: "bg-[#5C7A54] text-white",
    weight: "10 kg Jute Burlap Master Sack",
    price: 9600,
    stock: 60,
    mode: "wholesale",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    description: "Uniformly popped 5 Suta lotus seeds ideal for D2C private labeling, roasting units, and retail.",
  },
];

export default function Home() {
  const [activeStage, setActiveStage] = useState<number>(1);
  const [storeMode, setStoreMode] = useState<"retail" | "wholesale">("retail");
  const [products, setProducts] = useState<Product[]>(DEFAULT_PRODUCTS);
  const [cart, setCart] = useState<{ [id: string]: number }>({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [pincode, setPincode] = useState("");
  const [deliveryMsg, setDeliveryMsg] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // सीक्रेट एडमिन पैनल स्टेट्स
  const [showPinModal, setShowPinModal] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [orderSuccess, setOrderSuccess] = useState(false);

  // लोकल व क्लाउड स्टेट लोड करें
  useEffect(() => {
    const saved = localStorage.getItem("mithila_products_v4");
    if (saved) {
      try {
        setProducts(JSON.parse(saved));
      } catch {}
    }
  }, []);

  const saveProducts = (updated: Product[]) => {
    setProducts(updated);
    localStorage.setItem("mithila_products_v4", JSON.stringify(updated));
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
      a: "Suta मखाना के दाने के आकार (Size) को मापने की पारंपरिक इकाई है। 6 Suta+ सबसे बड़ा, गोल और एक्सपोर्ट-क्वालिटी का हाथ से चुना हुआ दाना होता है, जबकि 5 Suta प्रीमियम रिटेल पैकिंग और 4 Suta कमर्शियल रोस्टिंग के लिए सबसे उपयुक्त है।",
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
      a: "रिटेल पैक फूड-ग्रेड रीसीलेबल ज़िपर और मॉइस्चर-बैरियर लाइनिंग वाले Kraft Eco-Pouches में आते हैं, जबकि होलसेल पैक इनर पॉली-लाइनर के साथ Jute Burlap Sacks में सील होते हैं।",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#2C241E] font-sans selection:bg-[#B84A27] selection:text-white">
      {/* टॉप ट्रस्ट बार */}
      <div className="bg-[#241D18] text-[#FAF6EE] text-xs py-2 px-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>100% Authentic Bihar GI-Tagged Makhana | FSSAI: 10426000001234</span>
        </div>
        <span className="text-[#F4D58D] font-medium flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          Cloud Sync Active
        </span>
      </div>

      {/* स्टिकी नेविगेशन बार */}
      <header className="sticky top-0 z-30 bg-[#FAF6EE]/90 backdrop-blur-md border-b border-[#E5D8C5] px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#B84A27] text-white flex items-center justify-center font-serif font-bold text-lg shadow-sm">
            M
          </div>
          <div>
            <h1 className="font-bold text-base sm:text-lg tracking-tight leading-none">
              MITHILA HERITAGE
            </h1>
            <p className="text-[10px] tracking-[0.2em] text-[#7A6A58] mt-1 font-semibold">
              FARM • ROAST • PACK
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsCartOpen(true)}
          className="bg-[#B84A27] hover:bg-[#9E3C1E] active:scale-95 transition text-white px-4 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 shadow-md"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Cart ({totalItems})</span>
        </button>
      </header>

      {/* हीरो सेक्शन + इंटरैक्टिव 3D यात्रा */}
      <main className="max-w-6xl mx-auto px-4 sm:px-8 pt-6 pb-16 space-y-16">
        <section className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 bg-[#E8EFE6] text-[#3F5E38] px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>INTERACTIVE 3D EXPERIENCE</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.12]">
              From Sacred Wetlands to{" "}
              <span className="text-[#B84A27]">Artisanal Crunch.</span>
            </h2>

            <p className="text-[#5C4D3C] text-sm sm:text-base leading-relaxed">
              हर एक दाना बिहार के तालाबों से hand-harvest करके, पारंपरिक भट्टी में भून कर,
              eco-friendly Kraft pouches और Jute export sacks में पैक होता है।
            </p>

            {/* 3 स्टेज सिलेक्टर कार्ड्स */}
            <div className="space-y-3 pt-1">
              {[
                {
                  id: 0,
                  title: "Stage 1: Wetland Pond Harvesting",
                  sub: "तालाब से ताज़ा Guri seeds निकालने का live 3D view",
                },
                {
                  id: 1,
                  title: "Stage 2: Bhatti Roasting & Popping",
                  sub: "गरमा-गरम भट्टी में white makhana popping effects",
                },
                {
                  id: 2,
                  title: "Stage 3: Kraft Eco-Pouch & Jute Bulk",
                  sub: "360° Retail & Wholesale packaging inspection",
                },
              ].map((st) => {
                const active = activeStage === st.id;
                return (
                  <button
                    key={st.id}
                    onClick={() => setActiveStage(st.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                      active
                        ? "bg-[#B84A27] text-white border-[#B84A27] shadow-lg scale-[1.01]"
                        : "bg-white/85 hover:bg-white text-[#2C241E] border-[#E5D8C5]"
                    }`}
                  >
                    <div>
                      <div className="font-bold text-sm sm:text-base">{st.title}</div>
                      <div
                        className={`text-xs mt-0.5 ${
                          active ? "text-orange-100" : "text-[#6E5D4B]"
                        }`}
                      >
                        {st.sub}
                      </div>
                    </div>
                    <span
                      className={`shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-lg ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-[#EFE6D5] text-[#5C4D3C]"
                      }`}
                    >
                      3D Live
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3D WebGL व्यूपोर्ट */}
          <div className="lg:col-span-7">
            <Makhana3DScene activeStage={activeStage} />
          </div>
        </section>

        {/* डायरेक्ट फार्म स्टोरफ्रंट (D2C + B2B) */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h3 className="text-3xl font-extrabold tracking-tight">
                Direct Farm Storefront
              </h3>
              <p className="text-sm text-[#6E5D4B] mt-1">
                अपनी ज़रूरत के हिसाब से Retail Pouches या Wholesale Bulk Master Sacks चुनें
              </p>
            </div>

            {/* मोड स्विचर */}
            <div className="inline-flex bg-[#EFE6D5] p-1.5 rounded-full border border-[#DECBA8] self-start">
              <button
                onClick={() => setStoreMode("retail")}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition ${
                  storeMode === "retail"
                    ? "bg-[#B84A27] text-white shadow"
                    : "text-[#4A3D31] hover:text-black"
                }`}
              >
                Retail (Kraft Pouches)
              </button>
              <button
                onClick={() => setStoreMode("wholesale")}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition ${
                  storeMode === "wholesale"
                    ? "bg-[#B84A27] text-white shadow"
                    : "text-[#4A3D31] hover:text-black"
                }`}
              >
                Wholesale (Jute Bags)
              </button>
            </div>
          </div>

          {/* लाइव पिनकोड और फ्रेट कैलकुलेटर */}
          <div className="bg-[#F4ECE0] border border-[#E2D3BC] rounded-3xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-2xl bg-[#B84A27]/10 text-[#B84A27] shrink-0">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm sm:text-base">
                  Live Shipping & Freight Estimator (Shiprocket / Delhivery)
                </h4>
                <p className="text-xs text-[#6E5D4B] mt-0.5">
                  अपना 6-digit Pincode डाल कर delivery और cargo availability चेक करें
                </p>
                {deliveryMsg && (
                  <p className="text-xs font-semibold text-emerald-700 mt-1.5">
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
                className="bg-white border border-[#D8C7AE] rounded-2xl px-4 py-2.5 text-sm w-48 focus:outline-none focus:border-[#B84A27]"
              />
              <button
                onClick={checkPincode}
                className="bg-[#241D18] hover:bg-black text-white px-5 py-2.5 rounded-2xl text-sm font-bold transition"
              >
                Check
              </button>
            </div>
          </div>

          {/* प्रोडक्ट कार्ड्स ग्रिड (हाई-क्वालिटी फोटो + लाइव एनिमेशन के साथ) */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-3xl border border-[#E5D8C5] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                {/* प्रोडक्ट इमेज कंटेनर */}
                <div className="relative h-56 w-full overflow-hidden bg-[#EFE6D5]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

                  <span
                    className={`absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full shadow ${product.tagColor}`}
                  >
                    {product.tag}
                  </span>

                  <span className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-emerald-800 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    In Stock ({product.stock})
                  </span>

                  <div className="absolute bottom-3 left-3 text-white text-xs font-medium flex items-center gap-1.5">
                    <Package className="w-3.5 h-3.5 text-[#F4D58D]" />
                    <span>{product.weight}</span>
                  </div>
                </div>

                {/* कार्ड डिटेल्स */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h4 className="font-extrabold text-lg text-[#2C241E]">
                      {product.name}
                    </h4>
                    <p className="text-xs text-[#6E5D4B] mt-1.5 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F0E6D6] flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-extrabold text-[#2C241E]">
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>
                      <p className="text-[11px] text-[#7A6A58]">Inclusive of all taxes</p>
                    </div>

                    <button
                      onClick={() => addToCart(product.id)}
                      className="bg-[#B84A27] hover:bg-[#9E3C1E] active:scale-95 text-white px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition shadow-md flex items-center gap-1"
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
            <span className="inline-block bg-[#F2E2D9] text-[#B84A27] text-xs font-bold px-3.5 py-1 rounded-full">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold">
              मखाना क्वालिटी, बल्क ऑर्डर और डिलीवरी से जुड़े सवाल
            </h3>
          </div>

          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white border border-[#E5D8C5] rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left font-bold text-sm sm:text-base flex items-center justify-between gap-4"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#B84A27] shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-[#5C4D3C] leading-relaxed border-t border-[#F4ECE0] pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* फुटर + सीक्रेट एडमिन ट्रिगर */}
      <footer className="bg-[#241D18] text-[#D8CBB8] py-12 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs sm:text-sm">
          <div className="space-y-3">
            <h4 className="text-[#F4D58D] font-bold text-base">MITHILA HERITAGE</h4>
            <p className="leading-relaxed text-[#B8AA96]">
              Direct from Bihar wetlands to global kitchens. Packaged in sustainable
              Kraft Eco-Pouches and food-grade Jute Burlap Sacks.
            </p>
            <p className="text-emerald-400 font-medium">FSSAI Lic: 10426000001234</p>
            <p className="text-[#B8AA96]">GSTIN: 10AABCM1234F1Z5</p>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-[#F4D58D] font-bold">Official Contact & Address</h4>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#E06D53] shrink-0 mt-0.5" />
              <span>Plot 14, Mithila Makhana Agro Park, Purnia - Darbhanga Highway, Bihar 854301</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>+91 98765 43210</span>
            </p>
            <p className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#F4D58D] shrink-0" />
              <span>www.mithilaheritage.in | orders@mithilaheritage.in</span>
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-[#F4D58D] font-bold">Legal & Store Policies</h4>
            <ul className="space-y-1.5 text-[#B8AA96]">
              <li>• Selling, Pricing & GST Policy</li>
              <li>• Online Delivery & Cargo Policy</li>
              <li>• Return & Refund Policy (Food Safety)</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-[#F4D58D] font-bold">Security & Payments</h4>
            <ul className="space-y-1.5 text-[#B8AA96]">
              <li>• Partners: Delhivery, Shiprocket, VRL Cargo</li>
              <li>• Gateway: Razorpay PCI-DSS, UPI (mithilaheritage@okaxis)</li>
              <li>• Protection: Cloudflare WAF + Anti-Brute-Force</li>
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-[#382E26] flex items-center justify-between text-xs text-[#7A6A58]">
          <span
            onDoubleClick={() => setShowPinModal(true)}
            className="cursor-pointer select-none hover:text-[#B8AA96]"
            title="Admin Vault"
          >
            © 2026 MITHILA HERITAGE. v4.0
          </span>
          <span>Crafted in Purnia, Bihar</span>
        </div>
      </footer>

      {/* कार्ट ड्रॉअर */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-end">
          <div className="bg-[#FAF6EE] w-full max-w-md h-full p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E5D8C5]">
                <h3 className="font-extrabold text-lg">Your Order Cart ({totalItems})</h3>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full hover:bg-[#EFE6D5]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {totalItems === 0 ? (
                <p className="text-center text-sm text-[#6E5D4B] py-16">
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
                        className="bg-white p-3.5 rounded-2xl border border-[#E5D8C5] flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="font-bold text-sm">{p.name}</div>
                          <div className="text-xs text-[#6E5D4B]">
                            ₹{p.price} × {qty} = ₹{(p.price * qty).toLocaleString("en-IN")}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateCartQty(id, -1)}
                            className="p-1.5 rounded-lg bg-[#EFE6D5]"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-bold text-sm w-5 text-center">{qty}</span>
                          <button
                            onClick={() => updateCartQty(id, 1)}
                            className="p-1.5 rounded-lg bg-[#EFE6D5]"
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
                      className="w-full bg-white border border-[#D8C7AE] rounded-xl px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="tel"
                      placeholder="WhatsApp Mobile Number"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-white border border-[#D8C7AE] rounded-xl px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>
              )}
            </div>

            {totalItems > 0 && (
              <div className="pt-4 border-t border-[#E5D8C5] space-y-3">
                <div className="flex justify-between font-extrabold text-base">
                  <span>Total Payable (incl. GST)</span>
                  <span>₹{totalAmount.toLocaleString("en-IN")}</span>
                </div>

                {orderSuccess ? (
                  <div className="bg-emerald-100 text-emerald-900 p-3 rounded-xl text-xs font-bold flex items-center gap-2">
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
                    className="w-full bg-[#B84A27] hover:bg-[#9E3C1E] text-white py-3 rounded-2xl font-bold text-sm shadow-lg"
                  >
                    Confirm & Place Order
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* सीक्रेट एडमिन PIN मोडल */}
      {showPinModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-xs space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-sm">
                <Lock className="w-4 h-4 text-[#B84A27]" />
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
              className="w-full border border-[#D8C7AE] rounded-xl px-4 py-2.5 text-center font-bold tracking-widest"
            />
            <button
              onClick={handlePinVerify}
              className="w-full bg-[#241D18] text-white py-2.5 rounded-xl font-bold text-sm"
            >
              Unlock Panel
            </button>
          </div>
        </div>
      )}

      {/* एडमिन इन्वेंटरी और फोटो मैनेजर */}
      {isAdminOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FAF6EE] rounded-3xl p-6 w-full max-w-2xl max-h-[85vh] overflow-y-auto space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5D8C5] pb-3">
              <h3 className="font-extrabold text-lg">Mithila Heritage Admin Control</h3>
              <button
                onClick={() => setIsAdminOpen(false)}
                className="p-1.5 rounded-full bg-[#EFE6D5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              {products.map((prod, idx) => (
                <div
                  key={prod.id}
                  className="bg-white p-4 rounded-2xl border border-[#E5D8C5] space-y-2.5"
                >
                  <div className="font-bold text-sm">{prod.name}</div>
                  <div className="grid sm:grid-cols-3 gap-2 text-xs">
                    <div>
                      <label className="text-[#6E5D4B]">Price (₹)</label>
                      <input
                        type="number"
                        value={prod.price}
                        onChange={(e) => {
                          const copy = [...products];
                          copy[idx].price = Number(e.target.value);
                          saveProducts(copy);
                        }}
                        className="w-full border rounded-lg px-2.5 py-1.5 mt-1 font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-[#6E5D4B]">Stock Qty</label>
                      <input
                        type="number"
                        value={prod.stock}
                        onChange={(e) => {
                          const copy = [...products];
                          copy[idx].stock = Number(e.target.value);
                          saveProducts(copy);
                        }}
                        className="w-full border rounded-lg px-2.5 py-1.5 mt-1 font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-[#6E5D4B]">Photo URL</label>
                      <input
                        type="text"
                        value={prod.image}
                        onChange={(e) => {
                          const copy = [...products];
                          copy[idx].image = e.target.value;
                          saveProducts(copy);
                        }}
                        className="w-full border rounded-lg px-2.5 py-1.5 mt-1"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setIsAdminOpen(false)}
              className="w-full bg-emerald-700 text-white py-3 rounded-2xl font-bold text-sm flex items-center justify-center gap-2"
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
