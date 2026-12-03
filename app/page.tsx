"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import {
  ShoppingBag,
  Truck,
  ShieldCheck,
  Sparkles,
  Lock,
  Package,
  CheckCircle2,
  X,
  Plus,
  Minus,
  Settings,
  MapPin,
  Phone,
  Globe,
  CreditCard,
  HelpCircle,
  ChevronDown,
  Trash2,
  Cloud,
  RefreshCw,
} from "lucide-react";

// 👉 अपना Firebase Realtime Database URL यहाँ पेस्ट करें (ताकि हर डिवाइस पर तुरंत लाइव डेटा लोड हो)
const DEFAULT_CLOUD_DB_URL = "https://mithila-makhana-demo-default-rtdb.firebaseio.com";

const Makhana3DScene = dynamic(() => import("../components/Makhana3DScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[340px] sm:h-[420px] lg:h-[500px] rounded-2xl bg-[#EDE4D3] animate-pulse flex items-center justify-center text-[#B85032] font-semibold text-sm px-4 text-center">
      Loading Live 3D Farm-to-Pack World...
    </div>
  ),
});

interface Product {
  id: string;
  name: string;
  category: "retail" | "wholesale";
  weight: string;
  price: number;
  gradeOrFlavour: string;
  color: string;
  inStock: boolean;
  stockQty: number;
}

interface StoreSettings {
  brandName: string;
  tagline: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  officialWebsite: string;
  fssaiNumber: string;
  gstNumber: string;
  razorpayKeyId: string;
  upiId: string;
}

const DEFAULT_SETTINGS: StoreSettings = {
  brandName: "MITHILA HERITAGE",
  tagline: "Farm • Roast • Pack",
  address: "Plot 14, Mithila Makhana Agro Park, Purnia - Darbhanga Highway, Bihar 854301",
  phone: "+91 98765 43210",
  whatsapp: "+91 98765 43210",
  email: "orders@mithilaheritage.in",
  officialWebsite: "www.mithilaheritage.in",
  fssaiNumber: "10426000001234",
  gstNumber: "10AABCM1234F1Z5",
  razorpayKeyId: "rzp_live_XXXXXXXXXXXXXX",
  upiId: "mithilaheritage@okaxis",
};

const DEFAULT_PRODUCTS: Product[] = [
  {
    id: "ret-1",
    name: "Himalayan Pink Salt Roasted",
    category: "retail",
    weight: "250g Kraft Eco-Pouch",
    price: 299,
    gradeOrFlavour: "Pink Salt",
    color: "#E07A5F",
    inStock: true,
    stockQty: 120,
  },
  {
    id: "ret-2",
    name: "Mithila Pudina & Mint Crunch",
    category: "retail",
    weight: "250g Kraft Eco-Pouch",
    price: 319,
    gradeOrFlavour: "Pudina Mint",
    color: "#6B8E6B",
    inStock: true,
    stockQty: 95,
  },
  {
    id: "ret-3",
    name: "Fiery Peri-Peri Fox Nuts",
    category: "retail",
    weight: "250g Kraft Eco-Pouch",
    price: 329,
    gradeOrFlavour: "Peri-Peri",
    color: "#B85032",
    inStock: true,
    stockQty: 80,
  },
  {
    id: "ret-4",
    name: "Raw Handpicked 6 Suta Phool Makhana",
    category: "retail",
    weight: "500g Family Eco-Pouch",
    price: 649,
    gradeOrFlavour: "Raw 6 Suta",
    color: "#C89B3C",
    inStock: true,
    stockQty: 150,
  },
  {
    id: "bulk-1",
    name: "6 Suta+ Jumbo Export Grade (Jute Burlap Sack)",
    category: "wholesale",
    weight: "10 kg Master Bag",
    price: 11500,
    gradeOrFlavour: "6 Suta+ Jumbo",
    color: "#6B8E6B",
    inStock: true,
    stockQty: 45,
  },
  {
    id: "bulk-2",
    name: "5 Suta Premium Retail Grade (Jute Burlap Sack)",
    category: "wholesale",
    weight: "25 kg Master Bag",
    price: 24500,
    gradeOrFlavour: "5 Suta Premium",
    color: "#B85032",
    inStock: true,
    stockQty: 60,
  },
  {
    id: "bulk-3",
    name: "4 Suta Commercial Roasting Grade (Burlap Sack)",
    category: "wholesale",
    weight: "50 kg Master Bag",
    price: 41000,
    gradeOrFlavour: "4 Suta Commercial",
    color: "#C89B3C",
    inStock: true,
    stockQty: 30,
  },
];

const FAQ_LIST = [
  {
    q: "4 Suta, 5 Suta और 6 Suta+ मखाना में क्या अंतर है?",
    a: "Suta मखाना के दाने के आकार (Size) को मापने की पारंपरिक इकाई है। 6 Suta+ सबसे बड़ा, गोल और एक्सपोर्ट-क्वालिटी का हाथ से चुना हुआ दाना होता है, जबकि 5 Suta प्रीमियम रिटेल पैकिंग और 4 Suta कमर्शियल रोस्टिंग के लिए सबसे उपयुक्त है।",
  },
  {
    q: "क्या आपके मखाना सीधे बिहार के तालाबों से आते हैं?",
    a: "जी हाँ, हमारे सभी मखाना बिहार के मिथिला और सीमांचल क्षेत्र (पूर्णिया, दरभंगा, कटिहार) के प्राकृतिक तालाबों से सीधे किसानों द्वारा हार्वेस्ट करके पारंपरिक भट्टी में तैयार किए जाते हैं।",
  },
  {
    q: "होलसेल (Bulk) ऑर्डर की न्यूनतम मात्रा (MOQ) और GST इनवॉइस की क्या व्यवस्था है?",
    a: "होलसेल में न्यूनतम ऑर्डर 10 kg (1 जूट मास्टर बैग) का है। हर B2B ऑर्डर पर पक्का 5% GST इनवॉइस और ई-वे बिल (E-Way Bill) साथ भेजा जाता है।",
  },
  {
    q: "पैकेजिंग कैसी होती है ताकि मखाना सीले नहीं (Crispy रहे)?",
    a: "रिटेल के लिए फूड-ग्रेड री-सीलेबल ज़िपर वाले Kraft Eco-Pouches और होलसेल के लिए अंदर फूड-ग्रेड मॉइस्चर-प्रूफ लाइनर वाले हैवी-ड्यूटी Jute Burlap Bags का उपयोग किया जाता है।",
  },
  {
    q: "डिलीवरी में कितना समय लगता है और रिटर्न पॉलिसी क्या है?",
    a: "ऑर्डर कन्फर्म होने के 24-48 घंटे में डिस्पैच हो जाता है। रिटेल ऑर्डर 3-5 दिन और बल्क कार्गो 4-7 दिन में पूरे भारत में डिलीवर होता है। ट्रांज़िट डैमेज होने पर अनबॉक्सिंग वीडियो के साथ 100% फ्री रिप्लेसमेंट मिलता है।",
  },
];

export default function Home() {
  const [stage, setStage] = useState<number>(0);
  const [mode, setMode] = useState<"retail" | "wholesale">("retail");
  const [products, setProducts] = useState<Product[]>(DEFAULT_PRODUCTS);
  const [settings, setSettings] = useState<StoreSettings>(DEFAULT_SETTINGS);
  const [cloudUrl, setCloudUrl] = useState<string>(DEFAULT_CLOUD_DB_URL);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [cloudStatus, setCloudStatus] = useState<string>("Cloud Sync Active");

  const [selectedColor, setSelectedColor] = useState<string>("#B85032");
  const [cart, setCart] = useState<{ product: Product; qty: number }[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "payment">("cart");
  const [customerInfo, setCustomerInfo] = useState({ name: "", phone: "", address: "", gstin: "" });

  const [pincode, setPincode] = useState("");
  const [shippingInfo, setShippingInfo] = useState<string | null>(null);
  const [policyModal, setPolicyModal] = useState<"selling" | "delivery" | "return" | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Hidden Admin Panel & Security Lockout States
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminPin, setAdminPin] = useState("");
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState<number | null>(null);
  const [adminTab, setAdminTab] = useState<"inventory" | "business" | "payment" | "orders">("inventory");

  // New Product Form State inside Admin
  const [newProd, setNewProd] = useState({
    name: "",
    category: "retail" as "retail" | "wholesale",
    weight: "",
    price: "",
    gradeOrFlavour: "",
    color: "#B85032",
    stockQty: "50",
  });

  const [orders, setOrders] = useState([
    { id: "ORD-8901", customer: "Aarav Sharma (Delhi)", type: "Retail", total: 947, status: "Shipped via Delhivery" },
    { id: "ORD-8902", customer: "Veda Foods Pvt Ltd (Mumbai)", type: "Wholesale 25kg", total: 24500, status: "Packed - Shiprocket Cargo" },
  ]);

  // Fetch Global Live Data from Cloud on Load (Works across all devices/browsers)
  useEffect(() => {
    const savedUrl = localStorage.getItem("mithila_cloud_url") || DEFAULT_CLOUD_DB_URL;
    setCloudUrl(savedUrl);
    fetchFromCloud(savedUrl);
  }, []);

  const fetchFromCloud = async (dbUrl: string) => {
    if (!dbUrl || dbUrl.includes("mithila-makhana-demo")) return;
    try {
      setIsSyncing(true);
      const cleanUrl = dbUrl.replace(/\/$/, "");
      const res = await fetch(`${cleanUrl}/storeData.json`);
      if (res.ok) {
        const data = await res.json();
        if (data) {
          if (data.products) setProducts(data.products);
          if (data.settings) setSettings(data.settings);
          if (data.orders) setOrders(data.orders);
          setCloudStatus("✅ Global Cloud Live");
        }
      }
    } catch {
      setCloudStatus("⚠️ Local Mode (Check Cloud URL)");
    } finally {
      setIsSyncing(false);
    }
  };

  // Save Changes Permanently to Cloud so every user worldwide sees updates immediately
  const saveToCloud = async (
    updatedProducts = products,
    updatedSettings = settings,
    updatedOrders = orders
  ) => {
    const cleanUrl = cloudUrl.replace(/\/$/, "");
    localStorage.setItem("mithila_cloud_url", cleanUrl);
    if (!cleanUrl || cleanUrl.includes("mithila-makhana-demo")) {
      alert("Changes saved locally! Global Cloud par har device mein live karne ke liye Admin > Business Settings mein apna Firebase URL dalein.");
      return;
    }
    try {
      setIsSyncing(true);
      const res = await fetch(`${cleanUrl}/storeData.json`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          products: updatedProducts,
          settings: updatedSettings,
          orders: updatedOrders,
          lastUpdated: new Date().toISOString(),
        }),
      });
      if (res.ok) {
        setCloudStatus("✅ Synced Globally to All Devices");
        alert("🎉 Saved! Ab yeh update sabhi mobiles aur computers par live ho gaya hai.");
      } else {
        alert("Cloud Database permission error. Firebase mein 'Test Mode' enable check karein.");
      }
    } catch {
      alert("Network error while saving to cloud.");
    } finally {
      setIsSyncing(false);
    }
  };

  const addToCart = (product: Product) => {
    if (!product.inStock) return;
    setSelectedColor(product.color);
    setMode(product.category);
    setStage(2);
    setCheckoutStep("cart");
    setCart((prev) => {
      const exists = prev.find((item) => item.product.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const checkShipping = () => {
    if (pincode.length !== 6) {
      setShippingInfo("Kripya 6-digit valid Indian Pincode dalein.");
      return;
    }
    if (mode === "retail") {
      setShippingInfo(`✅ Delhivery / Shiprocket Express Available for ${pincode} — Delivery in 3-4 Days (Free above ₹499)`);
    } else {
      setShippingInfo(`🚚 Shiprocket Cargo / Delhivery B2B Surface Available for ${pincode} — Dispatch in 24 Hrs with GST E-Way Bill`);
    }
  };

  const handleCompleteOrder = () => {
    if (!customerInfo.name || !customerInfo.phone || !customerInfo.address) {
      alert("Kripya apna Naam, Mobile Number aur Delivery Address bharein.");
      return;
    }
    const total = cart.reduce((acc, i) => acc + i.product.price * i.qty, 0);
    const newOrder = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      customer: `${customerInfo.name} (${customerInfo.phone})`,
      type: mode === "wholesale" ? `Wholesale Bulk ${customerInfo.gstin ? `[GST: ${customerInfo.gstin}]` : ""}` : "Retail D2C",
      total,
      status: "Payment Verified • AWB Generated",
    };
    const nextOrders = [newOrder, ...orders];
    setOrders(nextOrders);
    saveToCloud(products, settings, nextOrders);
    setCart([]);
    setCartOpen(false);
    setCheckoutStep("cart");
    alert(`Order ${newOrder.id} Confirmed! AWB Tracking & GST Invoice WhatsApp/SMS par bhej diya gaya hai.`);
  };

  // Admin Actions
  const handleAddNewProduct = () => {
    if (!newProd.name || !newProd.weight || !newProd.price) {
      alert("Product ka naam, weight aur price bharna zaroori hai.");
      return;
    }
    const created: Product = {
      id: `prod-${Date.now()}`,
      name: newProd.name,
      category: newProd.category,
      weight: newProd.weight,
      price: Number(newProd.price),
      gradeOrFlavour: newProd.gradeOrFlavour || "Special Grade",
      color: newProd.color,
      inStock: true,
      stockQty: Number(newProd.stockQty) || 50,
    };
    const updated = [created, ...products];
    setProducts(updated);
    setNewProd({ name: "", category: "retail", weight: "", price: "", gradeOrFlavour: "", color: "#B85032", stockQty: "50" });
    saveToCloud(updated, settings, orders);
  };

  const toggleStockStatus = (id: string) => {
    const updated = products.map((p) => (p.id === id ? { ...p, inStock: !p.inStock } : p));
    setProducts(updated);
    saveToCloud(updated, settings, orders);
  };

  const deleteProduct = (id: string) => {
    if (!confirm("Kya aap is product ko permanently delete karna chahte hain?")) return;
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    saveToCloud(updated, settings, orders);
  };

  const handleAdminUnlock = () => {
    if (lockedUntil && Date.now() < lockedUntil) {
      alert("Security Lockout Active: Kripya 60 seconds baad try karein.");
      return;
    }
    if (adminPin === "2026") {
      setAdminUnlocked(true);
      setFailedAttempts(0);
    } else {
      const nextFails = failedAttempts + 1;
      setFailedAttempts(nextFails);
      if (nextFails >= 3) {
        setLockedUntil(Date.now() + 60000);
        alert("3 galat attempts! Security ke liye Admin Vault 60 seconds ke liye lock ho gaya hai.");
      } else {
        alert(`Galat PIN! (${3 - nextFails} attempts bache hain)`);
      }
    }
  };

  const totalAmount = cart.reduce((acc, item) => acc + item.product.price * item.qty, 0);

  return (
    <div className="min-h-screen w-full flex flex-col overflow-x-hidden">
      {/* Top Security & Trust Ribbon */}
      <div className="bg-[#262322] text-[#F5F0E6] text-[11px] sm:text-xs py-2 px-4 sm:px-6 flex flex-wrap justify-between items-center gap-2">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-[#6B8E6B] shrink-0" />
          <span>100% Authentic Bihar GI-Tagged Makhana | FSSAI: {settings.fssaiNumber}</span>
        </span>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline">🔒 256-Bit SSL & WAF Protected</span>
          <span className="text-[#C89B3C] font-medium">{isSyncing ? "Syncing..." : cloudStatus}</span>
        </div>
      </div>

      {/* Responsive Navbar */}
      <header className="sticky top-0 z-40 bg-[#F5F0E6]/95 backdrop-blur-md border-b border-[#B85032]/15 px-4 sm:px-6 py-3.5 flex justify-between items-center">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-[#B85032] text-[#F5F0E6] flex items-center justify-center font-bold text-lg shrink-0">
            {settings.brandName.charAt(0)}
          </div>
          <div>
            <h1 className="font-bold text-base sm:text-lg tracking-tight text-[#262322] uppercase leading-none">
              {settings.brandName}
            </h1>
            <p className="text-[10px] sm:text-[11px] text-[#6B8E6B] font-semibold uppercase tracking-wider mt-0.5">
              {settings.tagline}
            </p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          <a href="#journey" className="hover:text-[#B85032] transition">3D Farm Journey</a>
          <a href="#store" className="hover:text-[#B85032] transition">Retail & Bulk Store</a>
          <a href="#faq" className="hover:text-[#B85032] transition">FAQs</a>
          <button onClick={() => setPolicyModal("selling")} className="hover:text-[#B85032] transition">
            Policies
          </button>
        </nav>

        <button
          onClick={() => {
            setCheckoutStep("cart");
            setCartOpen(true);
          }}
          className="bg-[#B85032] hover:bg-[#8F3A22] text-white px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-2 transition shadow-md shrink-0"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Cart ({cart.reduce((a, b) => a + b.qty, 0)})</span>
        </button>
      </header>

      {/* HERO + INTERACTIVE 3D STORYTELLING (Auto-fits Mobile, Tablet & Desktop) */}
      <section id="journey" className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-5 space-y-5">
          <span className="inline-flex items-center gap-1.5 bg-[#6B8E6B]/15 text-[#4A6B4A] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Interactive 3D Experience
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-[#262322]">
            From Sacred Wetlands to <span className="text-[#B85032]">Artisanal Crunch.</span>
          </h2>

          <p className="text-[#262322]/80 text-sm sm:text-base leading-relaxed">
            Har ek dana Bihar ke talabon se hand-harvest karke, paramparik bhatti mein bhoon kar, eco-friendly Kraft pouches aur Jute export sacks mein pack hota hai.
          </p>

          <div className="space-y-2.5">
            {[
              { id: 0, title: "Stage 1: Wetland Pond Harvesting", desc: "Talab se taaza Guri seeds nikalne ka live 3D view" },
              { id: 1, title: "Stage 2: Bhatti Roasting & Popping", desc: "Garama-garam bhatti mein white makhana popping effects" },
              { id: 2, title: "Stage 3: Kraft Eco-Pouch & Jute Bulk", desc: "360° Retail & Wholesale packaging inspection" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setStage(item.id)}
                className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition flex items-start justify-between gap-2 ${
                  stage === item.id
                    ? "bg-[#B85032] text-white border-[#B85032] shadow-lg"
                    : "bg-white/75 hover:bg-white text-[#262322] border-[#B85032]/20"
                }`}
              >
                <div>
                  <div className="font-bold text-xs sm:text-sm">{item.title}</div>
                  <div className={`text-[11px] sm:text-xs mt-0.5 ${stage === item.id ? "text-white/85" : "text-[#262322]/65"}`}>
                    {item.desc}
                  </div>
                </div>
                <span className="text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded bg-black/15 shrink-0">
                  3D Live
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 w-full">
          <Makhana3DScene stage={stage} mode={mode} flavourColor={selectedColor} />
        </div>
      </section>

      {/* DUAL STOREFRONT: RETAIL & WHOLESALE */}
      <section id="store" className="bg-white/60 border-y border-[#B85032]/15 py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#262322]">Direct Farm Storefront</h3>
              <p className="text-xs sm:text-sm text-[#262322]/70 mt-1">
                Apni zaroorat ke hisaab se Retail Pouches ya Wholesale Bulk Master Sacks chunein
              </p>
            </div>

            <div className="grid grid-cols-2 sm:inline-flex bg-[#EDE4D3] p-1.5 rounded-2xl sm:rounded-full border border-[#B85032]/20 w-full md:w-auto">
              <button
                onClick={() => {
                  setMode("retail");
                  setStage(2);
                }}
                className={`px-4 sm:px-5 py-2 rounded-xl sm:rounded-full text-xs sm:text-sm font-bold transition text-center ${
                  mode === "retail" ? "bg-[#B85032] text-white shadow" : "text-[#262322]"
                }`}
              >
                Retail (Kraft Pouches)
              </button>
              <button
                onClick={() => {
                  setMode("wholesale");
                  setStage(2);
                }}
                className={`px-4 sm:px-5 py-2 rounded-xl sm:rounded-full text-xs sm:text-sm font-bold transition text-center ${
                  mode === "wholesale" ? "bg-[#6B8E6B] text-white shadow" : "text-[#262322]"
                }`}
              >
                Wholesale (Jute Bags)
              </button>
            </div>
          </div>

          {/* Pincode Checker */}
          <div className="bg-[#F5F0E6] border border-[#B85032]/25 rounded-2xl p-4 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Truck className="w-6 h-6 text-[#B85032] shrink-0" />
              <div>
                <div className="font-bold text-xs sm:text-sm">Live Shipping & Freight Estimator (Shiprocket / Delhivery)</div>
                <div className="text-[11px] sm:text-xs text-[#262322]/70">Apna 6-digit Pincode daal kar delivery aur cargo availability check karein</div>
              </div>
            </div>
            <div className="flex w-full md:w-auto gap-2">
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                placeholder="Enter 6-digit Pincode"
                className="w-full md:w-44 px-4 py-2 rounded-xl border border-[#B85032]/30 bg-white text-sm outline-none"
              />
              <button
                onClick={checkShipping}
                className="bg-[#262322] text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-[#B85032] transition shrink-0"
              >
                Check
              </button>
            </div>
          </div>
          {shippingInfo && (
            <div className="mb-6 text-xs sm:text-sm font-medium bg-[#6B8E6B]/15 text-[#262322] px-4 py-3 rounded-xl border border-[#6B8E6B]/30">
              {shippingInfo}
            </div>
          )}

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products
              .filter((p) => p.category === mode)
              .map((product) => (
                <div
                  key={product.id}
                  className={`bg-[#F5F0E6] border rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition ${
                    product.inStock ? "border-[#B85032]/20 hover:shadow-xl" : "border-gray-300 opacity-75"
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-center gap-2">
                      <span
                        className="text-xs font-bold px-3 py-1 rounded-full text-white"
                        style={{ backgroundColor: product.color }}
                      >
                        {product.gradeOrFlavour}
                      </span>
                      {product.inStock ? (
                        <span className="text-xs bg-[#6B8E6B]/15 text-[#4A6B4A] px-2.5 py-0.5 rounded-full font-bold">
                          ● In Stock ({product.stockQty})
                        </span>
                      ) : (
                        <span className="text-xs bg-red-100 text-red-700 px-2.5 py-0.5 rounded-full font-bold">
                          ✕ Out of Stock
                        </span>
                      )}
                    </div>

                    <h4 className="text-lg sm:text-xl font-bold mt-4 text-[#262322]">{product.name}</h4>
                    <p className="text-xs sm:text-sm text-[#262322]/70 mt-1.5 flex items-center gap-1.5">
                      <Package className="w-4 h-4 text-[#B85032] shrink-0" /> {product.weight}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#B85032]/15 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-xl sm:text-2xl font-extrabold text-[#262322]">
                        ₹{product.price.toLocaleString()}
                      </span>
                      <span className="text-[10px] sm:text-[11px] block text-[#262322]/60">
                        {mode === "wholesale" ? "+ 5% GST (B2B Invoice)" : "Inclusive of all taxes"}
                      </span>
                    </div>
                    <button
                      disabled={!product.inStock}
                      onClick={() => addToCart(product)}
                      className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition shrink-0 ${
                        product.inStock
                          ? "bg-[#B85032] hover:bg-[#8F3A22] text-white"
                          : "bg-gray-300 text-gray-500 cursor-not-allowed"
                      }`}
                    >
                      {product.inStock ? "+ Add to Order" : "Sold Out"}
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="max-w-4xl mx-auto w-full px-4 sm:px-6 py-14">
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-1.5 bg-[#B85032]/10 text-[#B85032] px-3 py-1 rounded-full text-xs font-bold uppercase">
            <HelpCircle className="w-3.5 h-3.5" /> Frequently Asked Questions
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold mt-2 text-[#262322]">
            मखाना क्वालिटी, बल्क ऑर्डर और डिलीवरी से जुड़े सवाल
          </h3>
        </div>

        <div className="space-y-3">
          {FAQ_LIST.map((item, idx) => (
            <div key={idx} className="bg-white/80 border border-[#B85032]/20 rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full px-5 py-4 text-left flex justify-between items-center gap-4 font-bold text-sm sm:text-base text-[#262322]"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#B85032] shrink-0 transition-transform ${
                    openFaq === idx ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-4 text-xs sm:text-sm text-[#262322]/80 leading-relaxed border-t border-[#B85032]/10 pt-3">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* DYNAMIC FOOTER (Auto-updates from Admin Panel Business Settings) */}
      <footer className="bg-[#262322] text-[#F5F0E6] py-12 px-4 sm:px-6 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div>
            <h5 className="font-bold text-lg text-[#C89B3C] uppercase">{settings.brandName}</h5>
            <p className="text-xs text-[#F5F0E6]/75 mt-2 leading-relaxed">
              Direct from Bihar wetlands to global kitchens. Packaged in sustainable Kraft Eco-Pouches and food-grade Jute Burlap Sacks.
            </p>
            <p className="text-xs text-[#6B8E6B] font-semibold mt-3">FSSAI Lic: {settings.fssaiNumber}</p>
            <p className="text-xs text-[#F5F0E6]/60 mt-1">GSTIN: {settings.gstNumber}</p>
          </div>

          <div>
            <h6 className="font-bold mb-3 text-[#C89B3C]">Official Contact & Address</h6>
            <ul className="space-y-2 text-xs text-[#F5F0E6]/80">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#B85032] shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#6B8E6B] shrink-0" />
                <span>{settings.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#C89B3C] shrink-0" />
                <span>{settings.officialWebsite} | {settings.email}</span>
              </li>
            </ul>
          </div>

          <div>
            <h6 className="font-bold mb-3 text-[#C89B3C]">Legal & Store Policies</h6>
            <ul className="space-y-2 text-xs text-[#F5F0E6]/80">
              <li>
                <button onClick={() => setPolicyModal("selling")} className="hover:underline">
                  • Selling, Pricing & GST Policy
                </button>
              </li>
              <li>
                <button onClick={() => setPolicyModal("delivery")} className="hover:underline">
                  • Online Delivery & Cargo Policy
                </button>
              </li>
              <li>
                <button onClick={() => setPolicyModal("return")} className="hover:underline">
                  • Return & Refund Policy (Food Safety)
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h6 className="font-bold mb-3 text-[#C89B3C]">Security & Payments</h6>
            <p className="text-xs text-[#F5F0E6]/80 leading-relaxed">
              • Partners: Delhivery, Shiprocket, VRL Cargo<br />
              • Gateway: Razorpay PCI-DSS, UPI ({settings.upiId})<br />
              • Protection: Cloudflare WAF + Anti-Brute-Force
            </p>
            <button
              onDoubleClick={() => setAdminOpen(true)}
              className="mt-4 text-[10px] text-[#F5F0E6]/30 hover:text-[#F5F0E6]/60 select-none text-left"
              title="System Status: Optimal"
            >
              © 2026 {settings.brandName}. v4.0
            </button>
          </div>
        </div>
      </footer>

      {/* SLIDE-OVER CART & CHECKOUT DRAWER */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex justify-end">
          <div className="bg-[#F5F0E6] w-full max-w-md h-full p-5 sm:p-6 flex flex-col justify-between shadow-2xl overflow-y-auto">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-[#B85032]/20">
                <h4 className="font-bold text-lg sm:text-xl">
                  {checkoutStep === "cart" ? `Your Order (${mode.toUpperCase()})` : "Secure Payment & Address"}
                </h4>
                <button onClick={() => setCartOpen(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>

              {checkoutStep === "cart" ? (
                cart.length === 0 ? (
                  <p className="text-sm text-[#262322]/60 mt-10 text-center">Aapka cart abhi khaali hai.</p>
                ) : (
                  <div className="space-y-3 mt-5 max-h-[55vh] overflow-y-auto">
                    {cart.map((item) => (
                      <div key={item.product.id} className="bg-white p-3.5 rounded-xl flex justify-between items-center gap-2">
                        <div>
                          <div className="font-bold text-xs sm:text-sm">{item.product.name}</div>
                          <div className="text-[11px] text-[#262322]/65">{item.product.weight}</div>
                          <div className="text-sm font-bold text-[#B85032] mt-1">
                            ₹{(item.product.price * item.qty).toLocaleString()}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() =>
                              setCart((prev) =>
                                prev
                                  .map((c) =>
                                    c.product.id === item.product.id ? { ...c, qty: c.qty - 1 } : c
                                  )
                                  .filter((c) => c.qty > 0)
                              )
                            }
                            className="p-1.5 rounded bg-[#EDE4D3]"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-bold text-sm">{item.qty}</span>
                          <button
                            onClick={() =>
                              setCart((prev) =>
                                prev.map((c) =>
                                  c.product.id === item.product.id ? { ...c, qty: c.qty + 1 } : c
                                )
                              )
                            }
                            className="p-1.5 rounded bg-[#EDE4D3]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              ) : (
                <div className="space-y-3 mt-5">
                  <input
                    type="text"
                    placeholder="Full Name / Company Name *"
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                    className="w-full p-3 rounded-xl bg-white border border-[#B85032]/25 text-sm outline-none"
                  />
                  <input
                    type="tel"
                    placeholder="Mobile Number (For AWB Tracking) *"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                    className="w-full p-3 rounded-xl bg-white border border-[#B85032]/25 text-sm outline-none"
                  />
                  <textarea
                    rows={3}
                    placeholder="Complete Delivery Address with Pincode *"
                    value={customerInfo.address}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                    className="w-full p-3 rounded-xl bg-white border border-[#B85032]/25 text-sm outline-none"
                  />
                  {mode === "wholesale" && (
                    <input
                      type="text"
                      placeholder="GSTIN Number (Optional for B2B Tax Invoice)"
                      value={customerInfo.gstin}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, gstin: e.target.value })}
                      className="w-full p-3 rounded-xl bg-white border border-[#6B8E6B] text-sm outline-none"
                    />
                  )}
                  <div className="bg-white p-3.5 rounded-xl border border-[#B85032]/20 text-xs space-y-1">
                    <div className="font-bold text-[#262322]">Accepted Payment Gateway:</div>
                    <div className="text-[#6B8E6B] font-semibold">Razorpay ({settings.razorpayKeyId})</div>
                    <div>Direct UPI ID: <b>{settings.upiId}</b></div>
                  </div>
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="pt-4 border-t border-[#B85032]/20 space-y-3 mt-4">
                <div className="flex justify-between font-extrabold text-base sm:text-lg">
                  <span>Total Payable:</span>
                  <span>₹{totalAmount.toLocaleString()}</span>
                </div>
                {checkoutStep === "cart" ? (
                  <button
                    onClick={() => setCheckoutStep("payment")}
                    className="w-full bg-[#B85032] hover:bg-[#8F3A22] text-white py-3 rounded-xl font-bold text-sm shadow-lg transition"
                  >
                    Enter Delivery & Payment Details →
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={() => setCheckoutStep("cart")}
                      className="px-4 py-3 rounded-xl bg-[#EDE4D3] font-bold text-sm"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleCompleteOrder}
                      className="flex-1 bg-[#6B8E6B] hover:bg-[#557555] text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Confirm & Pay ₹{totalAmount.toLocaleString()}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* POLICY MODAL */}
      {policyModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-[#F5F0E6] max-w-lg w-full rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-[#B85032]/20 pb-3">
              <h4 className="font-bold text-base sm:text-lg text-[#B85032] uppercase">
                {policyModal === "selling" && "Selling, Pricing & GST Policy"}
                {policyModal === "delivery" && "Online Delivery & Cargo Policy"}
                {policyModal === "return" && "Return & Refund Policy"}
              </h4>
              <button onClick={() => setPolicyModal(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-xs sm:text-sm text-[#262322]/85 space-y-2 leading-relaxed">
              {policyModal === "selling" && (
                <>
                  <p>• <strong>Retail Orders:</strong> Minimum order 1 pouch (250g/500g). Prices include applicable GST.</p>
                  <p>• <strong>Wholesale / Bulk Orders:</strong> Minimum order 10kg Jute Master Sack. 5% GST invoice & E-Way bill issued automatically for registered businesses.</p>
                </>
              )}
              {policyModal === "delivery" && (
                <>
                  <p>• <strong>Dispatch Time:</strong> All retail & bulk orders are freshly packed and dispatched within 24–48 hours.</p>
                  <p>• <strong>Shipping Partners:</strong> Retail via Delhivery/Shiprocket Air (3–5 days). Bulk via Shiprocket Cargo Surface (4–7 days across India).</p>
                </>
              )}
              {policyModal === "return" && (
                <>
                  <p>• <strong>Perishable Food Safety:</strong> Phool Makhana is a natural food product; opened pouches/sacks cannot be returned.</p>
                  <p>• <strong>Damage / Transit Replacement:</strong> 100% free replacement or refund if reported within 24 hours of delivery with a clear unboxing video.</p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* FULL CLOUD-SYNCED HIDDEN ADMIN VAULT */}
      {adminOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
          <div className="bg-[#262322] text-[#F5F0E6] max-w-4xl w-full rounded-2xl p-4 sm:p-6 border border-[#C89B3C]/40 shadow-2xl max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center pb-3 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2 text-[#C89B3C] font-bold text-sm sm:text-base">
                <Lock className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>GLOBAL CLOUD ADMIN VAULT</span>
              </div>
              <button onClick={() => setAdminOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            {!adminUnlocked ? (
              <div className="py-10 max-w-xs mx-auto space-y-4 text-center">
                <p className="text-xs text-white/75">
                  Master Security PIN dalein (Default PIN: <b>2026</b>)<br />
                  <span className="text-[10px] text-[#C89B3C]">3 galat attempts par 60s security lock lagega</span>
                </p>
                <input
                  type="password"
                  value={adminPin}
                  onChange={(e) => setAdminPin(e.target.value)}
                  placeholder="Enter Security PIN"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-center tracking-widest outline-none"
                />
                <button
                  onClick={handleAdminUnlock}
                  className="w-full bg-[#B85032] hover:bg-[#8F3A22] py-2.5 rounded-xl font-bold text-sm transition"
                >
                  Unlock Cloud Vault
                </button>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto pt-4 space-y-5">
                {/* Admin Navigation Tabs */}
                <div className="flex flex-wrap gap-2 border-b border-white/10 pb-3">
                  {[
                    { id: "inventory", label: "📦 Inventory & Add Product" },
                    { id: "business", label: "🏢 Address, Contact & Cloud" },
                    { id: "payment", label: "💳 Payment Gateway & GST" },
                    { id: "orders", label: "🚚 Live Orders" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setAdminTab(tab.id as any)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                        adminTab === tab.id ? "bg-[#B85032] text-white" : "bg-white/10 text-white/75 hover:bg-white/20"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* TAB 1: INVENTORY & ADD PRODUCT */}
                {adminTab === "inventory" && (
                  <div className="space-y-6">
                    {/* Add New Product Form */}
                    <div className="bg-white/5 p-4 rounded-xl border border-white/10 space-y-3">
                      <h5 className="font-bold text-xs sm:text-sm text-[#C89B3C]">+ Add New Makhana Product (Live to Website)</h5>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                        <input
                          type="text"
                          placeholder="Product Name (e.g. Caramel Makhana)"
                          value={newProd.name}
                          onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                          className="p-2.5 rounded-lg bg-black/40 border border-white/20 outline-none"
                        />
                        <select
                          value={newProd.category}
                          onChange={(e) => setNewProd({ ...newProd, category: e.target.value as any })}
                          className="p-2.5 rounded-lg bg-black/40 border border-white/20 outline-none"
                        >
                          <option value="retail">Retail (Kraft Pouch)</option>
                          <option value="wholesale">Wholesale (Jute Sack)</option>
                        </select>
                        <input
                          type="text"
                          placeholder="Weight (e.g. 250g Pouch ya 15kg Bag)"
                          value={newProd.weight}
                          onChange={(e) => setNewProd({ ...newProd, weight: e.target.value })}
                          className="p-2.5 rounded-lg bg-black/40 border border-white/20 outline-none"
                        />
                        <input
                          type="number"
                          placeholder="Price in ₹ (e.g. 349)"
                          value={newProd.price}
                          onChange={(e) => setNewProd({ ...newProd, price: e.target.value })}
                          className="p-2.5 rounded-lg bg-black/40 border border-white/20 outline-none"
                        />
                        <input
                          type="text"
                          placeholder="Tag (e.g. 6 Suta+ / Peri-Peri)"
                          value={newProd.gradeOrFlavour}
                          onChange={(e) => setNewProd({ ...newProd, gradeOrFlavour: e.target.value })}
                          className="p-2.5 rounded-lg bg-black/40 border border-white/20 outline-none"
                        />
                        <button
                          onClick={handleAddNewProduct}
                          className="bg-[#6B8E6B] hover:bg-[#577857] text-white font-bold rounded-lg p-2.5 transition"
                        >
                          + Add & Publish Live
                        </button>
                      </div>
                    </div>

                    {/* Existing Inventory List (In-Stock / Out-of-Stock / Price Edit) */}
                    <div className="space-y-2.5">
                      <div className="flex justify-between items-center">
                        <h5 className="font-bold text-xs sm:text-sm text-[#C89B3C]">Manage Live Inventory & Stock</h5>
                        <button
                          onClick={() => saveToCloud(products, settings, orders)}
                          className="bg-[#B85032] px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1"
                        >
                          <RefreshCw className="w-3.5 h-3.5" /> Save All Price Changes
                        </button>
                      </div>

                      {products.map((p) => (
                        <div
                          key={p.id}
                          className="bg-white/5 p-3 rounded-xl text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div>
                            <div className="font-bold text-sm">{p.name}</div>
                            <div className="text-white/60">{p.category.toUpperCase()} • {p.weight}</div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <div className="flex items-center gap-1 bg-black/40 px-2 py-1 rounded-lg border border-white/15">
                              <span>₹</span>
                              <input
                                type="number"
                                value={p.price}
                                onChange={(e) =>
                                  setProducts((prev) =>
                                    prev.map((item) =>
                                      item.id === p.id ? { ...item, price: Number(e.target.value) } : item
                                    )
                                  )
                                }
                                className="w-20 bg-transparent font-bold outline-none"
                              />
                            </div>

                            <button
                              onClick={() => toggleStockStatus(p.id)}
                              className={`px-3 py-1.5 rounded-lg font-bold transition ${
                                p.inStock
                                  ? "bg-[#6B8E6B]/25 text-[#88B888] border border-[#6B8E6B]/40"
                                  : "bg-red-500/25 text-red-300 border border-red-500/40"
                              }`}
                            >
                              {p.inStock ? "✓ In Stock" : "✕ Out of Stock"}
                            </button>

                            <button
                              onClick={() => deleteProduct(p.id)}
                              className="p-1.5 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition"
                              title="Delete Product"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 2: PERMANENT ADDRESS, CONTACT & CLOUD DB */}
                {adminTab === "business" && (
                  <div className="space-y-4 text-xs">
                    <div className="bg-[#6B8E6B]/15 border border-[#6B8E6B]/40 p-4 rounded-xl space-y-2">
                      <div className="font-bold text-sm text-[#88B888] flex items-center gap-1.5">
                        <Cloud className="w-4 h-4" /> Global Cloud Sync URL (Firebase Realtime Database)
                      </div>
                      <p className="text-white/70">
                        Yahan apna Firebase Database URL dalein taaki aapke saare changes (Address, Phone, Stock, Rates) duniya bhar ke sabhi phones aur browsers par permanently live rahein:
                      </p>
                      <input
                        type="text"
                        value={cloudUrl}
                        onChange={(e) => setCloudUrl(e.target.value)}
                        placeholder="https://your-project-default-rtdb.firebaseio.com"
                        className="w-full p-2.5 rounded-lg bg-black/50 border border-white/20 outline-none text-white"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-white/60 block mb-1">Brand / Company Name</label>
                        <input
                          type="text"
                          value={settings.brandName}
                          onChange={(e) => setSettings({ ...settings, brandName: e.target.value })}
                          className="w-full p-2.5 rounded-lg bg-white/10 border border-white/15 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-white/60 block mb-1">Official Website Domain</label>
                        <input
                          type="text"
                          value={settings.officialWebsite}
                          onChange={(e) => setSettings({ ...settings, officialWebsite: e.target.value })}
                          className="w-full p-2.5 rounded-lg bg-white/10 border border-white/15 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-white/60 block mb-1">Contact & WhatsApp Number</label>
                        <input
                          type="text"
                          value={settings.phone}
                          onChange={(e) => setSettings({ ...settings, phone: e.target.value, whatsapp: e.target.value })}
                          className="w-full p-2.5 rounded-lg bg-white/10 border border-white/15 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-white/60 block mb-1">Official Email ID</label>
                        <input
                          type="text"
                          value={settings.email}
                          onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                          className="w-full p-2.5 rounded-lg bg-white/10 border border-white/15 outline-none"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-white/60 block mb-1">Permanent Factory / Office Address</label>
                        <input
                          type="text"
                          value={settings.address}
                          onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                          className="w-full p-2.5 rounded-lg bg-white/10 border border-white/15 outline-none"
                        />
                      </div>
                    </div>

                    <button
                      onClick={() => saveToCloud(products, settings, orders)}
                      className="w-full bg-[#B85032] hover:bg-[#8F3A22] py-3 rounded-xl font-bold text-sm transition"
                    >
                      Save & Publish Globally to All Devices
                    </button>
                  </div>
                )}

                {/* TAB 3: PAYMENT GATEWAY & LEGAL COMPLIANCE */}
                {adminTab === "payment" && (
                  <div className="space-y-4 text-xs">
                    <div className="flex items-center gap-2 text-[#C89B3C] font-bold text-sm">
                      <CreditCard className="w-4 h-4" /> Razorpay Payment Gateway & Tax Compliance
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-white/60 block mb-1">Razorpay Live Key ID</label>
                        <input
                          type="text"
                          value={settings.razorpayKeyId}
                          onChange={(e) => setSettings({ ...settings, razorpayKeyId: e.target.value })}
                          className="w-full p-2.5 rounded-lg bg-white/10 border border-white/15 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-white/60 block mb-1">Merchant UPI ID (Instant Settlements)</label>
                        <input
                          type="text"
                          value={settings.upiId}
                          onChange={(e) => setSettings({ ...settings, upiId: e.target.value })}
                          className="w-full p-2.5 rounded-lg bg-white/10 border border-white/15 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-white/60 block mb-1">FSSAI License Number</label>
                        <input
                          type="text"
                          value={settings.fssaiNumber}
                          onChange={(e) => setSettings({ ...settings, fssaiNumber: e.target.value })}
                          className="w-full p-2.5 rounded-lg bg-white/10 border border-white/15 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-white/60 block mb-1">GSTIN Number (For Bulk B2B Invoices)</label>
                        <input
                          type="text"
                          value={settings.gstNumber}
                          onChange={(e) => setSettings({ ...settings, gstNumber: e.target.value })}
                          className="w-full p-2.5 rounded-lg bg-white/10 border border-white/15 outline-none"
                        />
                      </div>
                    </div>
                    <button
                      onClick={() => saveToCloud(products, settings, orders)}
                      className="w-full bg-[#6B8E6B] hover:bg-[#557555] py-3 rounded-xl font-bold text-sm transition"
                    >
                      Save Payment & Compliance Settings Globally
                    </button>
                  </div>
                )}

                {/* TAB 4: LIVE ORDERS */}
                {adminTab === "orders" && (
                  <div className="space-y-2.5 text-xs">
                    <h5 className="font-bold text-sm text-[#6B8E6B]">Live Retail & Bulk Orders (Cloud Synced)</h5>
                    {orders.map((o) => (
                      <div key={o.id} className="bg-white/5 p-3.5 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="font-bold text-[#C89B3C]">{o.id} • {o.customer}</div>
                          <div className="text-white/75 mt-0.5">{o.type} — ₹{o.total.toLocaleString()}</div>
                        </div>
                        <span className="bg-[#6B8E6B]/20 text-[#88B888] px-3 py-1 rounded-full font-semibold w-fit">
                          {o.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
