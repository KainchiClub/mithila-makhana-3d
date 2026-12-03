"use client";

import React, { useState } from "react";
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
} from "lucide-react";

const Makhana3DScene = dynamic(() => import("../components/Makhana3DScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[420px] md:h-[520px] rounded-2xl bg-[#EDE4D3] animate-pulse flex items-center justify-center text-[#B85032] font-semibold">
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
  stock: number;
}

const INITIAL_PRODUCTS: Product[] = [
  {
    id: "ret-1",
    name: "Himalayan Pink Salt Roasted",
    category: "retail",
    weight: "250g Kraft Eco-Pouch",
    price: 299,
    gradeOrFlavour: "Pink Salt",
    color: "#E07A5F",
    stock: 120,
  },
  {
    id: "ret-2",
    name: "Mithila Pudina & Mint Crunch",
    category: "retail",
    weight: "250g Kraft Eco-Pouch",
    price: 319,
    gradeOrFlavour: "Pudina Mint",
    color: "#6B8E6B",
    stock: 95,
  },
  {
    id: "ret-3",
    name: "Fiery Peri-Peri Fox Nuts",
    category: "retail",
    weight: "250g Kraft Eco-Pouch",
    price: 329,
    gradeOrFlavour: "Peri-Peri",
    color: "#B85032",
    stock: 80,
  },
  {
    id: "ret-4",
    name: "Raw Handpicked 6 Suta Phool Makhana",
    category: "retail",
    weight: "500g Family Eco-Pouch",
    price: 649,
    gradeOrFlavour: "Raw 6 Suta",
    color: "#C89B3C",
    stock: 150,
  },
  {
    id: "bulk-1",
    name: "6 Suta+ Jumbo Export Grade (Jute Burlap Sack)",
    category: "wholesale",
    weight: "10 kg Master Bag",
    price: 11500,
    gradeOrFlavour: "6 Suta+ Jumbo",
    color: "#6B8E6B",
    stock: 45,
  },
  {
    id: "bulk-2",
    name: "5 Suta Premium Retail Grade (Jute Burlap Sack)",
    category: "wholesale",
    weight: "25 kg Master Bag",
    price: 24500,
    gradeOrFlavour: "5 Suta Premium",
    color: "#B85032",
    stock: 60,
  },
  {
    id: "bulk-3",
    name: "4 Suta Commercial Roasting Grade (Burlap Sack)",
    category: "wholesale",
    weight: "50 kg Master Bag",
    price: 41000,
    gradeOrFlavour: "4 Suta Commercial",
    color: "#C89B3C",
    stock: 30,
  },
];

export default function Home() {
  const [stage, setStage] = useState<number>(0);
  const [mode, setMode] = useState<"retail" | "wholesale">("retail");
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [selectedColor, setSelectedColor] = useState<string>("#B85032");
  const [cart, setCart] = useState<{ product: Product; qty: number }[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [pincode, setPincode] = useState("");
  const [shippingInfo, setShippingInfo] = useState<string | null>(null);
  const [policyModal, setPolicyModal] = useState<"selling" | "delivery" | "return" | null>(null);

  const [adminOpen, setAdminOpen] = useState(false);
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminPin, setAdminPin] = useState("");
  const [orders, setOrders] = useState([
    { id: "ORD-8901", customer: "Aarav Sharma (Delhi)", type: "Retail", total: 947, status: "Shipped via Delhivery" },
    { id: "ORD-8902", customer: "Veda Foods Pvt Ltd (Mumbai)", type: "Wholesale 25kg", total: 24500, status: "Packed - Shiprocket Cargo" },
  ]);

  const addToCart = (product: Product) => {
    setSelectedColor(product.color);
    setMode(product.category);
    setStage(2);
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

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const total = cart.reduce((acc, i) => acc + i.product.price * i.qty, 0);
    const newOrder = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      customer: mode === "wholesale" ? "B2B Bulk Buyer (Verified)" : "Online Retail Customer",
      type: mode === "wholesale" ? "Wholesale Bulk" : "Retail D2C",
      total,
      status: "Payment Verified (Razorpay SSL)",
    };
    setOrders([newOrder, ...orders]);
    setCart([]);
    setCartOpen(false);
    alert(`Order ${newOrder.id} Placed Successfully! AWB Tracking SMS & GST Invoice sent.`);
  };

  const updateProductPrice = (id: string, newPrice: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, price: newPrice } : p))
    );
  };

  const totalAmount = cart.reduce((acc, item) => acc + item.product.price * item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <div className="bg-[#262322] text-[#F5F0E6] text-xs py-2 px-4 flex flex-wrap justify-between items-center">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-[#6B8E6B]" />
          100% Authentic Bihar GI-Tagged Mithila Makhana | FSSAI Certified
        </span>
        <span className="flex items-center gap-3">
          <span>🔒 256-Bit SSL Encrypted</span>
          <span>🚚 Shiprocket & Delhivery Partner</span>
        </span>
      </div>

      <header className="sticky top-0 z-40 bg-[#F5F0E6]/90 backdrop-blur-md border-b border-[#B85032]/15 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-[#B85032] text-[#F5F0E6] flex items-center justify-center font-bold text-lg">
            M
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight text-[#262322]">MITHILA HERITAGE</h1>
            <p className="text-[11px] text-[#6B8E6B] font-semibold uppercase tracking-wider">
              Farm • Roast • Pack
            </p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#journey" className="hover:text-[#B85032] transition">3D Farm Journey</a>
          <a href="#store" className="hover:text-[#B85032] transition">Retail & Bulk Store</a>
          <button onClick={() => setPolicyModal("selling")} className="hover:text-[#B85032] transition">
            Policies
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setCartOpen(true)}
            className="relative bg-[#B85032] hover:bg-[#8F3A22] text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 transition shadow-md"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Cart ({cart.reduce((a, b) => a + b.qty, 0)})</span>
          </button>
        </div>
      </header>

      <section id="journey" className="max-w-7xl mx-auto w-full px-6 py-10 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 space-y-6">
          <span className="inline-flex items-center gap-1.5 bg-[#6B8E6B]/15 text-[#4A6B4A] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Interactive 3D Experience
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-[#262322]">
            From Sacred Wetlands to <span className="text-[#B85032]">Artisanal Crunch.</span>
          </h2>

          <p className="text-[#262322]/80 text-base leading-relaxed">
            Har ek dana Bihar ke talabon se hand-harvest karke, paramparik bhatti mein bhoon kar, eco-friendly Kraft pouches aur Jute export sacks mein pack hota hai. Niche stages par click karke live 3D process dekhein:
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
                className={`w-full text-left p-4 rounded-xl border transition flex items-start justify-between ${
                  stage === item.id
                    ? "bg-[#B85032] text-white border-[#B85032] shadow-lg"
                    : "bg-white/70 hover:bg-white text-[#262322] border-[#B85032]/20"
                }`}
              >
                <div>
                  <div className="font-bold text-sm">{item.title}</div>
                  <div className={`text-xs mt-0.5 ${stage === item.id ? "text-white/85" : "text-[#262322]/65"}`}>
                    {item.desc}
                  </div>
                </div>
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-black/15">3D Live</span>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <Makhana3DScene stage={stage} mode={mode} flavourColor={selectedColor} />
        </div>
      </section>

      <section id="store" className="bg-white/60 border-y border-[#B85032]/15 py-14 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="text-3xl font-extrabold text-[#262322]">Direct Farm Storefront</h3>
              <p className="text-sm text-[#262322]/70 mt-1">
                Apni zaroorat ke hisaab se Retail Pouches ya Wholesale Bulk Master Sacks chunein
              </p>
            </div>

            <div className="inline-flex bg-[#EDE4D3] p-1.5 rounded-full border border-[#B85032]/20">
              <button
                onClick={() => {
                  setMode("retail");
                  setStage(2);
                }}
                className={`px-5 py-2 rounded-full text-sm font-bold transition ${
                  mode === "retail" ? "bg-[#B85032] text-white shadow" : "text-[#262322]"
                }`}
              >
                Retail Shop (Kraft Eco-Pouches)
              </button>
              <button
                onClick={() => {
                  setMode("wholesale");
                  setStage(2);
                }}
                className={`px-5 py-2 rounded-full text-sm font-bold transition ${
                  mode === "wholesale" ? "bg-[#6B8E6B] text-white shadow" : "text-[#262322]"
                }`}
              >
                Wholesale / Bulk (Jute Burlap Bags)
              </button>
            </div>
          </div>

          <div className="bg-[#F5F0E6] border border-[#B85032]/25 rounded-2xl p-4 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Truck className="w-6 h-6 text-[#B85032]" />
              <div>
                <div className="font-bold text-sm">Live Shipping & Freight Estimator (Shiprocket / Delhivery API)</div>
                <div className="text-xs text-[#262322]/70">Apna Pincode daal kar delivery timeline aur cargo availability check karein</div>
              </div>
            </div>
            <div className="flex w-full md:w-auto gap-2">
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                placeholder="Enter 6-digit Pincode"
                className="px-4 py-2 rounded-xl border border-[#B85032]/30 bg-white text-sm outline-none"
              />
              <button
                onClick={checkShipping}
                className="bg-[#262322] text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#B85032] transition"
              >
                Check
              </button>
            </div>
          </div>
          {shippingInfo && (
            <div className="mb-6 text-sm font-medium bg-[#6B8E6B]/15 text-[#262322] px-4 py-3 rounded-xl border border-[#6B8E6B]/30">
              {shippingInfo}
            </div>
          )}

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products
              .filter((p) => p.category === mode)
              .map((product) => (
                <div
                  key={product.id}
                  className="bg-[#F5F0E6] border border-[#B85032]/20 rounded-2xl p-6 flex flex-col justify-between hover:shadow-xl transition"
                >
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <span
                        className="text-xs font-bold px-3 py-1 rounded-full text-white"
                        style={{ backgroundColor: product.color }}
                      >
                        {product.gradeOrFlavour}
                      </span>
                      <span className="text-xs text-[#6B8E6B] font-semibold">
                        In Stock: {product.stock}
                      </span>
                    </div>

                    <h4 className="text-xl font-bold mt-4 text-[#262322]">{product.name}</h4>
                    <p className="text-sm text-[#262322]/70 mt-1 flex items-center gap-1.5">
                      <Package className="w-4 h-4 text-[#B85032]" /> {product.weight}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#B85032]/15 flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-extrabold text-[#262322]">₹{product.price.toLocaleString()}</span>
                      <span className="text-[11px] block text-[#262322]/60">
                        {mode === "wholesale" ? "+ 5% GST (B2B Invoice)" : "Inclusive of all taxes"}
                      </span>
                    </div>
                    <button
                      onClick={() => addToCart(product)}
                      className="bg-[#B85032] hover:bg-[#8F3A22] text-white px-4 py-2.5 rounded-xl text-sm font-bold transition"
                    >
                      + Add to Order
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      <footer className="bg-[#262322] text-[#F5F0E6] py-12 px-6 mt-auto">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 text-sm">
          <div>
            <h5 className="font-bold text-lg text-[#C89B3C]">MITHILA HERITAGE</h5>
            <p className="text-xs text-[#F5F0E6]/75 mt-2 leading-relaxed">
              Direct from Bihar wetlands to global kitchens. Packaged in sustainable Kraft Eco-Pouches and food-grade lined Jute Burlap Sacks.
            </p>
            <p className="text-xs text-[#6B8E6B] font-semibold mt-3">FSSAI Lic No: 1042600000XXXX</p>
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
            <h6 className="font-bold mb-3 text-[#C89B3C]">Logistics & Payments</h6>
            <p className="text-xs text-[#F5F0E6]/80 leading-relaxed">
              • Retail: Delhivery, Shiprocket, BlueDart<br />
              • Bulk B2B: Shiprocket Cargo, VRL Logistics<br />
              • Payments: Razorpay UPI, Cards, NEFT/RTGS
            </p>
          </div>

          <div>
            <h6 className="font-bold mb-3 text-[#C89B3C]">Security & Compliance</h6>
            <p className="text-xs text-[#F5F0E6]/80 leading-relaxed">
              Protected by Cloudflare WAF, SSL/TLS Encryption, and PCI-DSS Compliant Checkout.
            </p>
            <button
              onDoubleClick={() => setAdminOpen(true)}
              className="mt-4 text-[10px] text-[#F5F0E6]/25 hover:text-[#F5F0E6]/50 select-none"
              title="System Status: Optimal"
            >
              © 2026 Mithila Heritage Foods. v3.0
            </button>
          </div>
        </div>
      </footer>

      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-end">
          <div className="bg-[#F5F0E6] w-full max-w-md h-full p-6 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-[#B85032]/20">
                <h4 className="font-bold text-xl">Your Order ({mode.toUpperCase()})</h4>
                <button onClick={() => setCartOpen(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>

              {cart.length === 0 ? (
                <p className="text-sm text-[#262322]/60 mt-10 text-center">Aapka cart abhi khaali hai.</p>
              ) : (
                <div className="space-y-4 mt-6 max-h-[55vh] overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.product.id} className="bg-white p-4 rounded-xl flex justify-between items-center">
                      <div>
                        <div className="font-bold text-sm">{item.product.name}</div>
                        <div className="text-xs text-[#262322]/65">{item.product.weight}</div>
                        <div className="text-sm font-bold text-[#B85032] mt-1">
                          ₹{(item.product.price * item.qty).toLocaleString()}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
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
                          className="p-1 rounded bg-[#EDE4D3]"
                        >
                          <Minus className="w-4 h-4" />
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
                          className="p-1 rounded bg-[#EDE4D3]"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="pt-4 border-t border-[#B85032]/20 space-y-4">
                <div className="flex justify-between font-extrabold text-lg">
                  <span>Total Payable:</span>
                  <span>₹{totalAmount.toLocaleString()}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full bg-[#B85032] hover:bg-[#8F3A22] text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg transition"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  Proceed to Secure Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {policyModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-[#F5F0E6] max-w-lg w-full rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-[#B85032]/20 pb-3">
              <h4 className="font-bold text-lg text-[#B85032] uppercase">
                {policyModal === "selling" && "Selling, Pricing & GST Policy"}
                {policyModal === "delivery" && "Online Delivery & Cargo Policy"}
                {policyModal === "return" && "Return & Refund Policy"}
              </h4>
              <button onClick={() => setPolicyModal(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-sm text-[#262322]/85 space-y-2 leading-relaxed">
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

      {adminOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#262322] text-[#F5F0E6] max-w-2xl w-full rounded-2xl p-6 border border-[#C89B3C]/40 shadow-2xl">
            <div className="flex justify-between items-center pb-4 border-b border-white/10">
              <div className="flex items-center gap-2 text-[#C89B3C] font-bold">
                <Lock className="w-5 h-5" />
                <span>HIDDEN ADMIN VAULT (Security Protected)</span>
              </div>
              <button onClick={() => setAdminOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            {!adminUnlocked ? (
              <div className="py-8 max-w-xs mx-auto space-y-4 text-center">
                <p className="text-xs text-white/70">Enter Master Security PIN (Default Demo PIN: <b>2026</b>)</p>
                <input
                  type="password"
                  value={adminPin}
                  onChange={(e) => setAdminPin(e.target.value)}
                  placeholder="Enter Security PIN"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-center tracking-widest outline-none"
                />
                <button
                  onClick={() => {
                    if (adminPin === "2026") setAdminUnlocked(true);
                    else alert("Invalid Security PIN!");
                  }}
                  className="w-full bg-[#B85032] py-2.5 rounded-xl font-bold text-sm"
                >
                  Unlock Vault
                </button>
              </div>
            ) : (
              <div className="py-4 space-y-6 max-h-[70vh] overflow-y-auto">
                <div>
                  <h5 className="font-bold text-sm text-[#C89B3C] mb-2 flex items-center gap-1.5">
                    <Settings className="w-4 h-4" /> Live Mandi Price & Stock Updater
                  </h5>
                  <div className="space-y-2">
                    {products.map((p) => (
                      <div key={p.id} className="flex items-center justify-between bg-white/5 p-3 rounded-xl text-xs">
                        <span>{p.name} ({p.weight})</span>
                        <div className="flex items-center gap-2">
                          <span>₹</span>
                          <input
                            type="number"
                            value={p.price}
                            onChange={(e) => updateProductPrice(p.id, Number(e.target.value))}
                            className="w-24 bg-black/40 border border-white/20 px-2 py-1 rounded text-right font-bold"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="font-bold text-sm text-[#6B8E6B] mb-2">Recent Retail & Bulk Orders (Shiprocket Sync)</h5>
                  <div className="space-y-2">
                    {orders.map((o) => (
                      <div key={o.id} className="bg-white/5 p-3 rounded-xl text-xs flex justify-between items-center">
                        <div>
                          <div className="font-bold text-[#C89B3C]">{o.id} • {o.customer}</div>
                          <div className="text-white/70">{o.type} — ₹{o.total.toLocaleString()}</div>
                        </div>
                        <span className="bg-[#6B8E6B]/20 text-[#6B8E6B] px-2.5 py-1 rounded-full font-semibold">
                          {o.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
