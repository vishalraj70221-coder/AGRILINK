import { useState, useEffect, useRef } from "react";
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area, ComposedChart,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell
} from "recharts";
import {
  ShoppingCart, Package, TrendingUp, MapPin, LogOut, Plus, Upload,
  Truck, CheckCircle, BarChart2, Leaf, Search, ArrowUp, ArrowDown,
  X, Activity, Zap, Star, Tag, RefreshCw, Bell, FileText, Target,
  Minus, Users, Sprout, Home, Settings, ChevronRight, Clock, Eye,
  IndianRupee, AlertTriangle, TrendingDown, Minus as MinusIcon
} from "lucide-react";

// ─── PALETTE ────────────────────────────────────────────────
const C = {
  bg: "#f5f0e8",
  card: "#ffffff",
  primary: "#1a4d2e",
  primaryHover: "#245e38",
  accent: "#d4820a",
  accentBg: "#fdf3e0",
  green: "#1a8a45",
  greenBg: "#e6f7ed",
  red: "#c0392b",
  redBg: "#fdecea",
  blue: "#1a5fa0",
  blueBg: "#e6f0fa",
  yellow: "#b8860b",
  yellowBg: "#fef9e3",
  text: "#1a1a1a",
  textMid: "#5a5a5a",
  textLight: "#9a9a9a",
  border: "#e4dbd0",
  sidebar: "#0c1f14",
  sidebarHover: "#1a3a27",
  sidebarActive: "#1a4d2e",
};

const shadow = "0 2px 16px rgba(0,0,0,0.07)";
const shadowMd = "0 4px 24px rgba(0,0,0,0.12)";
const r = "14px";
const rSm = "10px";

// ─── DATA ───────────────────────────────────────────────────
const GST_RATES = { Grains: 0, Pulses: 0, Vegetables: 0, Fruits: 5, Oilseeds: 0, Commercial: 5, Spices: 5, Dairy: 5 };
const CATS = Object.keys(GST_RATES);
const LOCS = ["Punjab", "Maharashtra", "Karnataka", "UP", "Rajasthan", "Bihar", "Gujarat", "Tamil Nadu"];
const UNITS = ["kg", "quintal", "dozen", "piece", "litre", "bundle", "ton"];

const INIT_CROPS = [
  { id: "c1", fId: "f1", fName: "Rajan Kumar", name: "Basmati Rice", cat: "Grains", price: 85, unit: "kg", stock: 500, loc: "Punjab", emoji: "🌾", desc: "Premium aged basmati, long grain variety, naturally fragrant", rating: 4.8, sales: 1240, imgData: null },
  { id: "c2", fId: "f1", fName: "Rajan Kumar", name: "Wheat", cat: "Grains", price: 32, unit: "kg", stock: 1000, loc: "Punjab", emoji: "🌾", desc: "HD-2967 variety, fresh harvest, high protein content 12.5%", rating: 4.5, sales: 2100, imgData: null },
  { id: "c5", fId: "f1", fName: "Rajan Kumar", name: "Mustard", cat: "Oilseeds", price: 55, unit: "kg", stock: 300, loc: "Punjab", emoji: "🌿", desc: "Yellow mustard seeds, high oil content 38%, machine cleaned", rating: 4.6, sales: 680, imgData: null },
  { id: "c7", fId: "f1", fName: "Rajan Kumar", name: "Chickpea", cat: "Pulses", price: 95, unit: "kg", stock: 400, loc: "Punjab", emoji: "🫘", desc: "Kabuli chana, large white variety, high protein 23g/100g", rating: 4.7, sales: 420, imgData: null },
  { id: "c3", fId: "f2", fName: "Priya Sharma", name: "Alphonso Mango", cat: "Fruits", price: 450, unit: "dozen", stock: 200, loc: "Maharashtra", emoji: "🥭", desc: "GI-tagged Ratnagiri Alphonso – the king of mangoes", rating: 5.0, sales: 380, imgData: null },
  { id: "c4", fId: "f2", fName: "Priya Sharma", name: "Onion", cat: "Vegetables", price: 28, unit: "kg", stock: 600, loc: "Maharashtra", emoji: "🧅", desc: "Nashik red onions, fresh harvest, Grade-A export quality", rating: 4.3, sales: 890, imgData: null },
  { id: "c6", fId: "f2", fName: "Priya Sharma", name: "Tomato", cat: "Vegetables", price: 45, unit: "kg", stock: 350, loc: "Maharashtra", emoji: "🍅", desc: "Hybrid Roma tomatoes, vine-ripened, firm texture", rating: 4.4, sales: 760, imgData: null },
  { id: "c8", fId: "f2", fName: "Priya Sharma", name: "Sugarcane", cat: "Commercial", price: 35, unit: "kg", stock: 800, loc: "Maharashtra", emoji: "🌿", desc: "Fresh stalks, 18–20% sucrose content", rating: 4.2, sales: 420, imgData: null },
];

const INIT_ORDERS = [
  { id: "o1", bId: "b1", bName: "Amit Patel", bCity: "Delhi", fId: "f1", items: [{ id: "c1", name: "Basmati Rice", qty: 10, price: 85, unit: "kg", gst: 0 }], sub: 850, gstAmt: 0, total: 850, status: "delivered", addr: "123 Karol Bagh, New Delhi - 110005", date: "Dec 15, 2024", pay: "COD" },
  { id: "o3", bId: "b1", bName: "Amit Patel", bCity: "Delhi", fId: "f1", items: [{ id: "c2", name: "Wheat", qty: 50, price: 32, unit: "kg", gst: 0 }], sub: 1600, gstAmt: 0, total: 1600, status: "in-transit", addr: "123 Karol Bagh, New Delhi - 110005", date: "Jan 18, 2025", pay: "COD" },
  { id: "o5", bId: "b1", bName: "Amit Patel", bCity: "Delhi", fId: "f1", items: [{ id: "c5", name: "Mustard", qty: 20, price: 55, unit: "kg", gst: 0 }], sub: 1100, gstAmt: 0, total: 1100, status: "confirmed", addr: "123 Karol Bagh, New Delhi - 110005", date: "Jan 22, 2025", pay: "COD" },
  { id: "o2", bId: "b2", bName: "Sneha Reddy", bCity: "Bangalore", fId: "f2", items: [{ id: "c3", name: "Alphonso Mango", qty: 2, price: 450, unit: "dozen", gst: 5 }], sub: 900, gstAmt: 45, total: 945, status: "delivered", addr: "456 Koramangala, Bangalore - 560034", date: "Jan 5, 2025", pay: "COD" },
  { id: "o4", bId: "b2", bName: "Sneha Reddy", bCity: "Bangalore", fId: "f1", items: [{ id: "c7", name: "Chickpea", qty: 5, price: 95, unit: "kg", gst: 0 }], sub: 475, gstAmt: 0, total: 475, status: "processing", addr: "789 HSR Layout, Bangalore - 560102", date: "Jan 23, 2025", pay: "COD" },
];

const MONTHLY = [
  { m: "Aug", rev: 12400, ord: 28 }, { m: "Sep", rev: 15800, ord: 35 },
  { m: "Oct", rev: 18200, ord: 42 }, { m: "Nov", rev: 21500, ord: 48 },
  { m: "Dec", rev: 19800, ord: 44 }, { m: "Jan", rev: 24600, ord: 56 },
];
const FUTURE = [
  { m: "Feb", pred: 26800 }, { m: "Mar", pred: 29200 },
  { m: "Apr", pred: 27500 }, { m: "May", pred: 31800 },
];
const PERF = [
  { name: "Basmati", rev: 105400, qty: 1240 }, { name: "Wheat", rev: 67200, qty: 2100 },
  { name: "Mustard", rev: 37400, qty: 680 }, { name: "Chickpea", rev: 39900, qty: 420 },
];
const PIE_DATA = [
  { name: "Grains", value: 52 }, { name: "Pulses", value: 18 },
  { name: "Oilseeds", value: 17 }, { name: "Others", value: 13 },
];
const PIE_COLORS = ["#1a4d2e", "#d4820a", "#2980b9", "#7f8c8d"];

const DEMAND = [
  { crop: "Basmati Rice", score: 92, dir: "up", pct: "+8%", why: "Festival season boost in North India" },
  { crop: "Wheat", score: 78, dir: "stable", pct: "+2%", why: "Steady urban consumption pattern" },
  { crop: "Mustard", score: 85, dir: "up", pct: "+12%", why: "Export orders rising from UP traders" },
  { crop: "Chickpea", score: 65, dir: "down", pct: "-5%", why: "Market oversupply this month" },
];
const SUGGESTIONS = [
  { crop: "Basmati Rice", cur: 85, sug: 92, conf: 88, why: "High demand + festival season. Nearby farms charging ₹90–95/kg" },
  { crop: "Wheat", cur: 32, sug: 35, conf: 72, why: "Supply shortage in Punjab. Market rate climbed to ₹34–36/kg" },
  { crop: "Mustard", cur: 55, sug: 62, conf: 81, why: "Export surge — Delhi traders paying ₹60–65/kg premium" },
  { crop: "Chickpea", cur: 95, sug: 88, conf: 76, why: "Oversupply detected. Reduce price to boost sales velocity" },
];
const BASE_PRICES = {
  "Basmati Rice": 88, "Wheat": 30, "Alphonso Mango": 478, "Onion": 24,
  "Mustard": 58, "Tomato": 42, "Chickpea": 97, "Sugarcane": 33,
};

const STATUS_STYLE = {
  delivered: { bg: C.greenBg, color: C.green, label: "✅ Delivered" },
  "in-transit": { bg: C.blueBg, color: C.blue, label: "🚚 In Transit" },
  confirmed: { bg: "#e0f7fa", color: "#006978", label: "✔ Confirmed" },
  processing: { bg: C.yellowBg, color: C.yellow, label: "⏳ Processing" },
};

// ─── HELPERS ────────────────────────────────────────────────
const fmt = (n) => "₹" + Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });
const Tag2 = ({ label, bg, color }) => (
  <span style={{ background: bg, color, padding: "3px 10px", borderRadius: "20px", fontSize: 12, fontWeight: 600 }}>{label}</span>
);

// ─── LOGIN PAGE ─────────────────────────────────────────────
function LoginPage({ onLogin }) {
  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(135deg, #0c1f14 0%, #1a4d2e 60%, #2d6a3f 100%)`, display: "flex", alignItems: "center", justifyContent: "center", padding: 24, fontFamily: "'Outfit', sans-serif" }}>
      <div style={{ width: "100%", maxWidth: 480 }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ fontSize: 56, marginBottom: 8 }}>🌱</div>
          <div style={{ fontFamily: "'Fraunces', serif", fontSize: 42, fontWeight: 700, color: "#fff", letterSpacing: "-1px" }}>AgriLink</div>
          <div style={{ color: "#a8d5b5", fontSize: 16, marginTop: 4 }}>Farm-to-Table Marketplace</div>
          <div style={{ width: 60, height: 3, background: C.accent, margin: "16px auto 0", borderRadius: 2 }} />
        </div>

        {/* Role Cards */}
        <div style={{ marginBottom: 24 }}>
          <p style={{ color: "#c8e6d0", textAlign: "center", marginBottom: 20, fontSize: 15 }}>Choose your role to continue</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[
              { role: "farmer", emoji: "👨‍🌾", title: "Farmer", sub: "Sell your harvest", demo: "Demo: Rajan Kumar • Punjab", color: "#e8f8f0", textColor: "#1a4d2e" },
              { role: "buyer", emoji: "🛒", title: "Buyer", sub: "Buy fresh produce", demo: "Demo: Amit Patel • Delhi", color: "#fdf3e0", textColor: "#8b5e00" },
            ].map(({ role, emoji, title, sub, demo, color, textColor }) => (
              <button key={role} onClick={() => onLogin(role)}
                style={{ background: "rgba(255,255,255,0.07)", border: "1.5px solid rgba(255,255,255,0.15)", borderRadius: r, padding: "28px 16px", cursor: "pointer", transition: "all 0.25s", textAlign: "center" }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.14)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.07)"; e.currentTarget.style.transform = "translateY(0)"; }}>
                <div style={{ fontSize: 40, marginBottom: 10 }}>{emoji}</div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: 18 }}>{title}</div>
                <div style={{ color: "#a8d5b5", fontSize: 13, marginTop: 4 }}>{sub}</div>
                <div style={{ background: color, color: textColor, borderRadius: 8, padding: "6px 8px", marginTop: 14, fontSize: 11, fontWeight: 600 }}>{demo}</div>
              </button>
            ))}
          </div>
        </div>

        <div style={{ textAlign: "center", color: "rgba(255,255,255,0.35)", fontSize: 12 }}>
          🔒 Secured with HTTPS • No account needed for demo
        </div>
      </div>
    </div>
  );
}

// ─── SIDEBAR ────────────────────────────────────────────────
function Sidebar({ user, view, setView, navItems, onLogout, cartCount = 0 }) {
  return (
    <div style={{ width: 240, minHeight: "100vh", background: C.sidebar, display: "flex", flexDirection: "column", flexShrink: 0 }}>
      {/* Brand */}
      <div style={{ padding: "24px 20px 20px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <div style={{ fontSize: 28 }}>🌱</div>
          <div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 18, fontFamily: "'Fraunces', serif" }}>AgriLink</div>
            <div style={{ color: "#5a9a6e", fontSize: 11 }}>Marketplace</div>
          </div>
        </div>
        <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: rSm, padding: "10px 12px", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: C.primaryHover, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
            {user.role === "farmer" ? "👨‍🌾" : "🧑"}
          </div>
          <div>
            <div style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>{user.name}</div>
            <div style={{ color: "#5a9a6e", fontSize: 11 }}>{user.role === "farmer" ? "🌾 Farmer" : "🛒 Buyer"} • {user.loc}</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 12px" }}>
        {navItems.map(({ id, icon: Icon, label, badge }) => {
          const active = view === id;
          return (
            <button key={id} onClick={() => setView(id)}
              style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "11px 12px", borderRadius: rSm, border: "none", cursor: "pointer", marginBottom: 2, background: active ? C.sidebarActive : "transparent", color: active ? "#fff" : "#7ab890", fontWeight: active ? 600 : 400, fontSize: 14, textAlign: "left", transition: "all 0.18s" }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.background = C.sidebarHover; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}>
              <Icon size={17} />
              <span style={{ flex: 1 }}>{label}</span>
              {badge > 0 && <span style={{ background: C.accent, color: "#fff", borderRadius: "10px", padding: "1px 7px", fontSize: 11, fontWeight: 700 }}>{badge}</span>}
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <div style={{ padding: "12px 12px 20px" }}>
        <button onClick={onLogout}
          style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "11px 12px", borderRadius: rSm, border: "1px solid rgba(255,255,255,0.08)", cursor: "pointer", background: "transparent", color: "#7ab890", fontSize: 14 }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.05)"}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
          <LogOut size={17} /> Logout
        </button>
      </div>
    </div>
  );
}

// ─── FARMER PORTAL ──────────────────────────────────────────
function FarmerPortal({ user, crops, orders, marketPrices, view, setView, onLogout, onAddCrop }) {
  const myCrops = crops.filter(c => c.fId === user.id);
  const myOrders = orders.filter(o => o.fId === user.id);
  const totalRev = myOrders.reduce((s, o) => s + o.total, 0);
  const navItems = [
    { id: "crops", icon: Leaf, label: "My Crops" },
    { id: "market", icon: TrendingUp, label: "Market Prices" },
    { id: "insights", icon: Zap, label: "Smart Insights" },
    { id: "orders", icon: Package, label: "Orders", badge: myOrders.filter(o => o.status === "processing").length },
    { id: "analytics", icon: BarChart2, label: "Analytics" },
  ];

  const renderView = () => {
    switch (view) {
      case "crops": return <MyCropsView crops={myCrops} onAddCrop={onAddCrop} />;
      case "market": return <MarketPricesView crops={myCrops} marketPrices={marketPrices} />;
      case "insights": return <SmartInsightsView />;
      case "orders": return <FarmerOrdersView orders={myOrders} />;
      case "analytics": return <AnalyticsView orders={myOrders} totalRev={totalRev} cropCount={myCrops.length} />;
      default: return <MyCropsView crops={myCrops} onAddCrop={onAddCrop} />;
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Outfit', sans-serif", background: C.bg }}>
      <Sidebar user={{ ...user, loc: user.location }} view={view} setView={setView} navItems={navItems} onLogout={onLogout} />
      <main style={{ flex: 1, overflow: "auto", padding: "32px 32px" }}>
        {renderView()}
      </main>
    </div>
  );
}

// ─── MY CROPS VIEW ──────────────────────────────────────────
function MyCropsView({ crops, onAddCrop }) {
  const [showModal, setShowModal] = useState(false);
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: C.text, margin: 0, fontFamily: "'Fraunces', serif" }}>My Crops</h1>
          <p style={{ color: C.textLight, margin: "4px 0 0", fontSize: 14 }}>{crops.length} listings active</p>
        </div>
        <button onClick={() => setShowModal(true)}
          style={{ background: C.primary, color: "#fff", border: "none", borderRadius: rSm, padding: "11px 20px", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontWeight: 600, fontSize: 14 }}>
          <Plus size={16} /> Add Crop
        </button>
      </div>

      {crops.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 0", color: C.textLight }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🌱</div>
          <div style={{ fontSize: 16 }}>No crops listed yet. Add your first crop!</div>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
          {crops.map(crop => <FarmerCropCard key={crop.id} crop={crop} />)}
        </div>
      )}

      {showModal && <AddCropModal onClose={() => setShowModal(false)} onAdd={(data) => { onAddCrop(data); setShowModal(false); }} />}
    </div>
  );
}

function FarmerCropCard({ crop }) {
  const gst = GST_RATES[crop.cat] || 0;
  return (
    <div style={{ background: C.card, borderRadius: r, overflow: "hidden", boxShadow: shadow, border: `1px solid ${C.border}` }}>
      <div style={{ height: 140, background: crop.imgData ? `url(${crop.imgData}) center/cover` : `linear-gradient(135deg, ${C.primary}22, ${C.primary}44)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52, position: "relative" }}>
        {!crop.imgData && crop.emoji}
        <span style={{ position: "absolute", top: 10, right: 10, background: C.greenBg, color: C.green, borderRadius: "20px", padding: "3px 10px", fontSize: 11, fontWeight: 700 }}>{crop.cat}</span>
      </div>
      <div style={{ padding: "16px" }}>
        <div style={{ fontWeight: 700, fontSize: 16, color: C.text, marginBottom: 4 }}>{crop.name}</div>
        <div style={{ color: C.textLight, fontSize: 12, marginBottom: 12, lineHeight: 1.4 }}>{crop.desc}</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontSize: 13 }}>
          <div style={{ background: C.accentBg, borderRadius: rSm, padding: "8px 10px" }}>
            <div style={{ color: C.textLight, fontSize: 11 }}>Your Price</div>
            <div style={{ fontWeight: 700, color: C.accent }}>{fmt(crop.price)}/{crop.unit}</div>
          </div>
          <div style={{ background: "#f0f7f0", borderRadius: rSm, padding: "8px 10px" }}>
            <div style={{ color: C.textLight, fontSize: 11 }}>Stock</div>
            <div style={{ fontWeight: 700, color: C.primary }}>{crop.stock} {crop.unit}</div>
          </div>
          <div style={{ background: C.bg, borderRadius: rSm, padding: "8px 10px" }}>
            <div style={{ color: C.textLight, fontSize: 11 }}>Total Sales</div>
            <div style={{ fontWeight: 700, color: C.text }}>{crop.sales} {crop.unit}</div>
          </div>
          <div style={{ background: C.bg, borderRadius: rSm, padding: "8px 10px" }}>
            <div style={{ color: C.textLight, fontSize: 11 }}>GST Rate</div>
            <div style={{ fontWeight: 700, color: gst > 0 ? C.accent : C.green }}>{gst > 0 ? `${gst}%` : "Exempt"}</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 12 }}>
          <MapPin size={12} color={C.textLight} />
          <span style={{ fontSize: 12, color: C.textLight }}>{crop.loc}</span>
          <span style={{ margin: "0 4px", color: C.border }}>•</span>
          <Star size={12} color="#f5a623" fill="#f5a623" />
          <span style={{ fontSize: 12, color: C.textMid }}>{crop.rating}</span>
        </div>
      </div>
    </div>
  );
}

function AddCropModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ name: "", cat: "Grains", price: "", unit: "kg", stock: "", loc: "Punjab", emoji: "🌾", desc: "", imgData: null });
  const fileRef = useRef();

  const handleImg = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setForm(f => ({ ...f, imgData: ev.target.result }));
    reader.readAsDataURL(file);
  };

  const submit = () => {
    if (!form.name || !form.price || !form.stock) return alert("Please fill all required fields.");
    onAdd({ ...form, price: +form.price, stock: +form.stock });
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 20 }}>
      <div style={{ background: C.card, borderRadius: r, width: "100%", maxWidth: 520, maxHeight: "90vh", overflow: "auto", padding: 28 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ margin: 0, fontFamily: "'Fraunces', serif", fontSize: 22 }}>Add New Crop</h2>
          <button onClick={onClose} style={{ background: C.bg, border: "none", borderRadius: "50%", width: 32, height: 32, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><X size={16} /></button>
        </div>

        {/* Photo Upload */}
        <div onClick={() => fileRef.current.click()}
          style={{ height: 140, borderRadius: rSm, border: `2px dashed ${C.border}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", marginBottom: 20, background: form.imgData ? `url(${form.imgData}) center/cover` : C.bg, position: "relative", overflow: "hidden" }}>
          {!form.imgData && <><Upload size={24} color={C.textLight} /><p style={{ color: C.textLight, margin: "8px 0 0", fontSize: 13 }}>Click to upload crop photo</p></>}
          {form.imgData && <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ color: "#fff", fontSize: 13 }}>Click to change photo</span></div>}
        </div>
        <input ref={fileRef} type="file" accept="image/*" onChange={handleImg} style={{ display: "none" }} />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {[
            { label: "Crop Name *", key: "name", type: "text", full: true },
            { label: "Category", key: "cat", type: "select", opts: CATS },
            { label: "Price (₹)", key: "price", type: "number" },
            { label: "Unit", key: "unit", type: "select", opts: UNITS },
            { label: "Stock Quantity", key: "stock", type: "number" },
            { label: "Location", key: "loc", type: "select", opts: LOCS },
          ].map(({ label, key, type, opts, full }) => (
            <div key={key} style={{ gridColumn: full ? "1/-1" : "auto" }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: C.textMid, display: "block", marginBottom: 5 }}>{label}</label>
              {type === "select" ? (
                <select value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                  style={{ width: "100%", padding: "9px 12px", borderRadius: rSm, border: `1.5px solid ${C.border}`, fontSize: 14, background: C.bg, color: C.text }}>
                  {opts.map(o => <option key={o}>{o}</option>)}
                </select>
              ) : (
                <input type={type} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} placeholder={label.replace(" *", "")}
                  style={{ width: "100%", padding: "9px 12px", borderRadius: rSm, border: `1.5px solid ${C.border}`, fontSize: 14, background: C.bg, color: C.text, boxSizing: "border-box" }} />
              )}
            </div>
          ))}
          <div style={{ gridColumn: "1/-1" }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: C.textMid, display: "block", marginBottom: 5 }}>Description</label>
            <textarea value={form.desc} onChange={e => setForm(f => ({ ...f, desc: e.target.value }))} rows={3} placeholder="Describe quality, variety, harvesting details..."
              style={{ width: "100%", padding: "9px 12px", borderRadius: rSm, border: `1.5px solid ${C.border}`, fontSize: 14, background: C.bg, color: C.text, resize: "vertical", boxSizing: "border-box" }} />
          </div>
        </div>

        <div style={{ marginTop: 8, background: C.accentBg, borderRadius: rSm, padding: "10px 12px", fontSize: 13, color: C.textMid }}>
          💡 GST for <strong>{form.cat}</strong>: <strong style={{ color: GST_RATES[form.cat] > 0 ? C.accent : C.green }}>{GST_RATES[form.cat] > 0 ? `${GST_RATES[form.cat]}%` : "0% (Exempt)"}</strong>
          {form.price && <span> • Buyer pays: <strong>{fmt(+form.price * (1 + (GST_RATES[form.cat] || 0) / 100))}/{form.unit}</strong></span>}
        </div>

        <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
          <button onClick={onClose} style={{ flex: 1, padding: "11px", borderRadius: rSm, border: `1.5px solid ${C.border}`, background: "transparent", cursor: "pointer", fontWeight: 600, fontSize: 14, color: C.text }}>Cancel</button>
          <button onClick={submit} style={{ flex: 2, padding: "11px", borderRadius: rSm, border: "none", background: C.primary, color: "#fff", cursor: "pointer", fontWeight: 600, fontSize: 14 }}>🌾 List Crop</button>
        </div>
      </div>
    </div>
  );
}

// ─── MARKET PRICES VIEW ─────────────────────────────────────
function MarketPricesView({ crops, marketPrices }) {
  const [tick, setTick] = useState(0);
  useEffect(() => { const t = setInterval(() => setTick(p => p + 1), 5000); return () => clearInterval(t); }, []);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: C.text, margin: 0, fontFamily: "'Fraunces', serif" }}>Live Market Prices</h1>
          <p style={{ color: C.textLight, margin: "4px 0 0", fontSize: 14 }}>Auto-refreshes every 5 seconds • Mandis across India</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, background: C.greenBg, color: C.green, borderRadius: rSm, padding: "8px 14px", fontSize: 13, fontWeight: 600 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.green, animation: "pulse 1.5s infinite" }} /> LIVE
        </div>
      </div>

      <div style={{ background: C.card, borderRadius: r, boxShadow: shadow, overflow: "hidden", border: `1px solid ${C.border}` }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr 1.5fr", padding: "12px 20px", background: C.bg, fontSize: 12, fontWeight: 700, color: C.textLight, textTransform: "uppercase", letterSpacing: "0.5px", borderBottom: `1px solid ${C.border}` }}>
          <span>Crop</span><span>Your Price</span><span>Mandi Price</span><span>Diff</span><span>GST</span><span>Buyer Pays</span>
        </div>
        {crops.map((crop, i) => {
          const mp = marketPrices[crop.name] || crop.price;
          const diff = (((crop.price - mp) / mp) * 100).toFixed(1);
          const gstRate = GST_RATES[crop.cat] || 0;
          const buyerPrice = +(crop.price * (1 + gstRate / 100)).toFixed(2);
          const isAbove = crop.price > mp;
          return (
            <div key={crop.id} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr 1.5fr", padding: "16px 20px", borderBottom: i < crops.length - 1 ? `1px solid ${C.border}` : "none", alignItems: "center", background: i % 2 === 0 ? C.card : "#fdfdfd" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 24 }}>{crop.emoji}</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: C.text }}>{crop.name}</div>
                  <div style={{ color: C.textLight, fontSize: 12 }}>{crop.cat} • {crop.loc}</div>
                </div>
              </div>
              <div style={{ fontWeight: 700, color: C.primary, fontSize: 15 }}>{fmt(crop.price)}<span style={{ color: C.textLight, fontWeight: 400, fontSize: 11 }}>/{crop.unit}</span></div>
              <div style={{ fontWeight: 600, color: C.textMid, fontSize: 15 }}>{fmt(mp)}<span style={{ color: C.textLight, fontWeight: 400, fontSize: 11 }}>/{crop.unit}</span></div>
              <div style={{ fontWeight: 700, color: isAbove ? C.red : C.green, fontSize: 14 }}>
                {isAbove ? <ArrowUp size={12} /> : <ArrowDown size={12} />} {Math.abs(diff)}%
              </div>
              <div>
                <Tag2 label={gstRate > 0 ? `${gstRate}% GST` : "Exempt"} bg={gstRate > 0 ? C.yellowBg : C.greenBg} color={gstRate > 0 ? C.yellow : C.green} />
              </div>
              <div style={{ fontWeight: 700, color: C.accent, fontSize: 15 }}>{fmt(buyerPrice)}/{crop.unit}</div>
            </div>
          );
        })}
      </div>

      <div style={{ background: C.accentBg, border: `1px solid #f5c96a`, borderRadius: r, padding: "16px 20px", marginTop: 20, display: "flex", gap: 12, alignItems: "flex-start" }}>
        <AlertTriangle size={20} color={C.accent} style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <div style={{ fontWeight: 700, color: C.accent, marginBottom: 4 }}>How GST works for Agricultural Produce</div>
          <div style={{ fontSize: 13, color: C.textMid, lineHeight: 1.6 }}>
            Most essential crops (Grains, Pulses, Vegetables, Oilseeds) are <strong>GST exempt (0%)</strong>. Fruits and commercial produce attract <strong>5% GST</strong>. The buyer pays the final price including GST — you receive the base price and GST is remitted to the government via AgriLink's registered GST infrastructure.
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SMART INSIGHTS VIEW ────────────────────────────────────
function SmartInsightsView() {
  const [locFilter, setLocFilter] = useState("All");

  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 700, color: C.text, margin: "0 0 4px", fontFamily: "'Fraunces', serif" }}>Smart Insights</h1>
      <p style={{ color: C.textLight, margin: "0 0 28px", fontSize: 14 }}>AI-powered pricing, demand intelligence & location trends</p>

      {/* Smart Price Suggestions */}
      <div style={{ background: C.card, borderRadius: r, padding: 24, boxShadow: shadow, marginBottom: 24, border: `1px solid ${C.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
          <div style={{ background: C.accentBg, borderRadius: rSm, padding: "8px", display: "flex" }}><Zap size={20} color={C.accent} /></div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 17, color: C.text }}>Smart Price Suggestions</div>
            <div style={{ color: C.textLight, fontSize: 12 }}>Based on real-time demand, competitor pricing & supply data</div>
          </div>
        </div>
        {SUGGESTIONS.map((s, i) => {
          const gain = s.sug - s.cur;
          const isUp = gain > 0;
          return (
            <div key={i} style={{ background: C.bg, borderRadius: rSm, padding: "16px", marginBottom: i < SUGGESTIONS.length - 1 ? 12 : 0, display: "flex", gap: 16, alignItems: "flex-start" }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, color: C.text, marginBottom: 4 }}>{s.crop}</div>
                <div style={{ fontSize: 13, color: C.textMid, lineHeight: 1.5 }}>💡 {s.why}</div>
                <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ background: "#e8e8e8", color: C.textMid, borderRadius: "20px", padding: "4px 12px", fontSize: 12, fontWeight: 600 }}>Current: {fmt(s.cur)}</span>
                  <ChevronRight size={16} color={C.textLight} style={{ alignSelf: "center" }} />
                  <span style={{ background: isUp ? C.greenBg : C.redBg, color: isUp ? C.green : C.red, borderRadius: "20px", padding: "4px 12px", fontSize: 12, fontWeight: 700 }}>Suggested: {fmt(s.sug)}</span>
                  <span style={{ background: isUp ? C.greenBg : C.redBg, color: isUp ? C.green : C.red, borderRadius: "20px", padding: "4px 12px", fontSize: 12, fontWeight: 700 }}>
                    {isUp ? <ArrowUp size={11} /> : <ArrowDown size={11} />} {isUp ? "+" : ""}{fmt(Math.abs(gain))}/unit
                  </span>
                </div>
              </div>
              <div style={{ textAlign: "center", flexShrink: 0 }}>
                <div style={{ fontSize: 11, color: C.textLight, marginBottom: 2 }}>AI Confidence</div>
                <div style={{ width: 52, height: 52, borderRadius: "50%", background: `conic-gradient(${s.conf >= 80 ? C.green : s.conf >= 65 ? C.accent : C.red} ${s.conf * 3.6}deg, #eee 0)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: 38, height: 38, borderRadius: "50%", background: C.card, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: C.text }}>{s.conf}%</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Demand Indicators */}
      <div style={{ background: C.card, borderRadius: r, padding: 24, boxShadow: shadow, marginBottom: 24, border: `1px solid ${C.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
          <div style={{ background: C.blueBg, borderRadius: rSm, padding: "8px", display: "flex" }}><Activity size={20} color={C.blue} /></div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 17, color: C.text }}>Demand Indicators</div>
            <div style={{ color: C.textLight, fontSize: 12 }}>Market demand score for your crops</div>
          </div>
        </div>
        {DEMAND.map((d, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: i < DEMAND.length - 1 ? 14 : 0 }}>
            <div style={{ width: 130, fontWeight: 600, fontSize: 13, color: C.text, flexShrink: 0 }}>{d.crop}</div>
            <div style={{ flex: 1, background: "#eee", borderRadius: "20px", height: 10, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${d.score}%`, background: d.score >= 80 ? C.green : d.score >= 65 ? C.accent : C.red, borderRadius: "20px", transition: "width 1s ease" }} />
            </div>
            <div style={{ width: 36, fontWeight: 700, fontSize: 14, color: C.text, textAlign: "right", flexShrink: 0 }}>{d.score}</div>
            <Tag2 label={d.pct} bg={d.dir === "up" ? C.greenBg : d.dir === "down" ? C.redBg : "#f0f0f0"} color={d.dir === "up" ? C.green : d.dir === "down" ? C.red : C.textMid} />
            <div style={{ color: C.textLight, fontSize: 12, width: 200, flexShrink: 0 }}>{d.why}</div>
          </div>
        ))}
      </div>

      {/* Location Filter */}
      <div style={{ background: C.card, borderRadius: r, padding: 24, boxShadow: shadow, border: `1px solid ${C.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
          <div style={{ background: "#e8f0fa", borderRadius: rSm, padding: "8px", display: "flex" }}><MapPin size={20} color={C.blue} /></div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 17, color: C.text }}>Location-Based Demand Heatmap</div>
            <div style={{ color: C.textLight, fontSize: 12 }}>Filter demand by buyer region</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
          {["All", ...LOCS].map(loc => (
            <button key={loc} onClick={() => setLocFilter(loc)}
              style={{ padding: "6px 14px", borderRadius: "20px", border: `1.5px solid ${locFilter === loc ? C.primary : C.border}`, background: locFilter === loc ? C.primary : "transparent", color: locFilter === loc ? "#fff" : C.textMid, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              {loc}
            </button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 12 }}>
          {[
            { city: "Delhi", demand: 94, buyers: 1240, top: "Rice, Wheat" },
            { city: "Mumbai", demand: 87, buyers: 890, top: "Mango, Onion" },
            { city: "Bangalore", demand: 79, buyers: 720, top: "Chickpea, Rice" },
            { city: "Chennai", demand: 72, buyers: 560, top: "Rice, Pulses" },
            { city: "Kolkata", demand: 68, buyers: 480, top: "Mustard, Rice" },
            { city: "Hyderabad", demand: 83, buyers: 640, top: "Tomato, Onion" },
          ].filter(c => locFilter === "All" || c.city === locFilter || true).slice(0, locFilter === "All" ? 6 : 2).map((city, i) => (
            <div key={i} style={{ background: C.bg, borderRadius: rSm, padding: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: C.text }}>{city.city}</div>
                <Tag2 label={`${city.demand}%`} bg={city.demand >= 80 ? C.greenBg : C.yellowBg} color={city.demand >= 80 ? C.green : C.yellow} />
              </div>
              <div style={{ fontSize: 12, color: C.textLight }}>{city.buyers.toLocaleString()} active buyers</div>
              <div style={{ fontSize: 12, color: C.textMid, marginTop: 4 }}>🔥 {city.top}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── FARMER ORDERS VIEW ─────────────────────────────────────
function FarmerOrdersView({ orders }) {
  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 700, color: C.text, margin: "0 0 4px", fontFamily: "'Fraunces', serif" }}>Order Tracking</h1>
      <p style={{ color: C.textLight, margin: "0 0 28px", fontSize: 14 }}>{orders.length} total orders</p>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {orders.map((o) => {
          const s = STATUS_STYLE[o.status];
          return (
            <div key={o.id} style={{ background: C.card, borderRadius: r, padding: "20px 24px", boxShadow: shadow, border: `1px solid ${C.border}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
                    <span style={{ fontWeight: 700, fontSize: 15, color: C.text }}>Order #{o.id.toUpperCase()}</span>
                    <Tag2 label={s?.label || o.status} bg={s?.bg || C.bg} color={s?.color || C.textMid} />
                  </div>
                  <div style={{ fontSize: 13, color: C.textLight }}>
                    <strong style={{ color: C.textMid }}>{o.bName}</strong> • {o.bCity} • {o.date}
                  </div>
                  <div style={{ fontSize: 12, color: C.textLight, marginTop: 4 }}>
                    📍 Deliver to: {o.addr}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: C.primary }}>{fmt(o.total)}</div>
                  <div style={{ fontSize: 12, color: C.textLight }}>{o.pay} • {o.items.reduce((s, i) => s + i.qty, 0)} items</div>
                </div>
              </div>
              <div style={{ marginTop: 14, display: "flex", gap: 8, flexWrap: "wrap" }}>
                {o.items.map((item, i) => (
                  <span key={i} style={{ background: C.bg, borderRadius: rSm, padding: "4px 12px", fontSize: 13, color: C.textMid }}>
                    {item.name} × {item.qty} {item.unit}
                  </span>
                ))}
              </div>
              {/* Progress bar */}
              <div style={{ marginTop: 16 }}>
                {["confirmed", "processing", "in-transit", "delivered"].map((step, i) => {
                  const steps = ["confirmed", "processing", "in-transit", "delivered"];
                  const cur = steps.indexOf(o.status);
                  const done = i <= cur;
                  return (
                    <span key={step} style={{ display: "inline-flex", alignItems: "center" }}>
                      <span style={{ width: 22, height: 22, borderRadius: "50%", background: done ? C.primary : C.border, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                        {done ? <CheckCircle size={12} color="#fff" /> : <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#fff" }} />}
                      </span>
                      <span style={{ fontSize: 11, color: done ? C.primary : C.textLight, marginLeft: 4 }}>{step.replace("-", " ")}</span>
                      {i < 3 && <span style={{ width: 30, height: 2, background: i < cur ? C.primary : C.border, margin: "0 6px", display: "inline-block" }} />}
                    </span>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── ANALYTICS VIEW ─────────────────────────────────────────
function AnalyticsView({ orders, totalRev, cropCount }) {
  const totalOrders = orders.length;
  const avgOrder = totalOrders > 0 ? totalRev / totalOrders : 0;
  const delivered = orders.filter(o => o.status === "delivered").length;
  const combinedData = [...MONTHLY.map(d => ({ ...d, type: "actual" })), ...FUTURE.map(d => ({ m: d.m, pred: d.pred, type: "forecast" }))];

  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 700, color: C.text, margin: "0 0 4px", fontFamily: "'Fraunces', serif" }}>Analytics Dashboard</h1>
      <p style={{ color: C.textLight, margin: "0 0 28px", fontSize: 14 }}>Sales performance, revenue trends & crop analytics</p>

      {/* KPI Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Total Revenue", val: fmt(totalRev), icon: IndianRupee, color: C.primary, bg: "#e8f0ea" },
          { label: "Total Orders", val: totalOrders, icon: Package, color: C.blue, bg: C.blueBg },
          { label: "Avg Order Value", val: fmt(avgOrder), icon: TrendingUp, color: C.accent, bg: C.accentBg },
          { label: "Active Crops", val: cropCount, icon: Leaf, color: C.green, bg: C.greenBg },
        ].map(({ label, val, icon: Icon, color, bg }) => (
          <div key={label} style={{ background: C.card, borderRadius: r, padding: "20px", boxShadow: shadow, border: `1px solid ${C.border}` }}>
            <div style={{ background: bg, width: 40, height: 40, borderRadius: rSm, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
              <Icon size={20} color={color} />
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.text }}>{val}</div>
            <div style={{ fontSize: 12, color: C.textLight, marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Revenue Trend */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20, marginBottom: 20 }}>
        <div style={{ background: C.card, borderRadius: r, padding: "24px", boxShadow: shadow, border: `1px solid ${C.border}` }}>
          <div style={{ fontWeight: 700, fontSize: 16, color: C.text, marginBottom: 4 }}>Revenue Trend + Forecast</div>
          <div style={{ fontSize: 12, color: C.textLight, marginBottom: 20 }}>Actual (dark) vs AI Predicted (amber)</div>
          <ResponsiveContainer width="100%" height={200}>
            <ComposedChart data={[...MONTHLY.map(d => ({ m: d.m, rev: d.rev })), ...FUTURE.map(d => ({ m: d.m, pred: d.pred }))]}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis dataKey="m" fontSize={12} tick={{ fill: C.textLight }} />
              <YAxis fontSize={11} tick={{ fill: C.textLight }} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(v, n) => [fmt(v), n === "rev" ? "Actual" : "Forecast"]} />
              <Bar dataKey="rev" fill={C.primary} radius={[4, 4, 0, 0]} name="Actual" />
              <Bar dataKey="pred" fill={C.accent} radius={[4, 4, 0, 0]} name="Forecast" opacity={0.7} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: C.card, borderRadius: r, padding: "24px", boxShadow: shadow, border: `1px solid ${C.border}` }}>
          <div style={{ fontWeight: 700, fontSize: 16, color: C.text, marginBottom: 4 }}>Category Split</div>
          <div style={{ fontSize: 12, color: C.textLight, marginBottom: 16 }}>Revenue by crop category</div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={72} dataKey="value">
                {PIE_DATA.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
              </Pie>
              <Tooltip formatter={(v) => `${v}%`} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
            {PIE_DATA.map((d, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ width: 10, height: 10, borderRadius: "2px", background: PIE_COLORS[i] }} />
                <span style={{ fontSize: 12, color: C.textMid }}>{d.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Crop Performance + Orders Trend */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        <div style={{ background: C.card, borderRadius: r, padding: "24px", boxShadow: shadow, border: `1px solid ${C.border}` }}>
          <div style={{ fontWeight: 700, fontSize: 16, color: C.text, marginBottom: 4 }}>Crop Performance</div>
          <div style={{ fontSize: 12, color: C.textLight, marginBottom: 20 }}>Revenue by crop</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={PERF} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke={C.border} />
              <XAxis type="number" fontSize={11} tick={{ fill: C.textLight }} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
              <YAxis dataKey="name" type="category" fontSize={12} tick={{ fill: C.textMid }} width={60} />
              <Tooltip formatter={(v) => fmt(v)} />
              <Bar dataKey="rev" fill={C.primaryHover} radius={[0, 4, 4, 0]} name="Revenue" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: C.card, borderRadius: r, padding: "24px", boxShadow: shadow, border: `1px solid ${C.border}` }}>
          <div style={{ fontWeight: 700, fontSize: 16, color: C.text, marginBottom: 4 }}>Monthly Orders</div>
          <div style={{ fontSize: 12, color: C.textLight, marginBottom: 20 }}>Order volume trend</div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={MONTHLY}>
              <defs>
                <linearGradient id="ordGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.primary} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={C.primary} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis dataKey="m" fontSize={12} tick={{ fill: C.textLight }} />
              <YAxis fontSize={11} tick={{ fill: C.textLight }} />
              <Tooltip />
              <Area dataKey="ord" stroke={C.primary} fill="url(#ordGrad)" strokeWidth={2} name="Orders" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sales Report Table */}
      <div style={{ background: C.card, borderRadius: r, padding: "24px", boxShadow: shadow, border: `1px solid ${C.border}` }}>
        <div style={{ fontWeight: 700, fontSize: 16, color: C.text, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
          <FileText size={18} color={C.primary} /> Sales Report
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: C.bg }}>
                {["Order ID", "Buyer", "City", "Items", "Subtotal", "GST", "Total", "Payment", "Status"].map(h => (
                  <th key={h} style={{ padding: "10px 14px", fontSize: 12, fontWeight: 700, color: C.textLight, textAlign: "left", textTransform: "uppercase", letterSpacing: "0.4px", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((o, i) => {
                const s = STATUS_STYLE[o.status];
                return (
                  <tr key={o.id} style={{ borderBottom: `1px solid ${C.border}`, background: i % 2 === 0 ? C.card : "#fdfdfd" }}>
                    <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 600, color: C.primary }}>{o.id.toUpperCase()}</td>
                    <td style={{ padding: "12px 14px", fontSize: 13, color: C.text }}>{o.bName}</td>
                    <td style={{ padding: "12px 14px", fontSize: 13, color: C.textMid }}>{o.bCity}</td>
                    <td style={{ padding: "12px 14px", fontSize: 13, color: C.textMid }}>{o.items.map(i => `${i.name}×${i.qty}`).join(", ")}</td>
                    <td style={{ padding: "12px 14px", fontSize: 13, color: C.text }}>{fmt(o.sub)}</td>
                    <td style={{ padding: "12px 14px", fontSize: 13, color: o.gstAmt > 0 ? C.accent : C.green }}>{o.gstAmt > 0 ? fmt(o.gstAmt) : "—"}</td>
                    <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 700, color: C.primary }}>{fmt(o.total)}</td>
                    <td style={{ padding: "12px 14px", fontSize: 13, color: C.textMid }}>💵 {o.pay}</td>
                    <td style={{ padding: "12px 14px" }}><Tag2 label={s?.label || o.status} bg={s?.bg || C.bg} color={s?.color || C.textMid} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── BUYER PORTAL ───────────────────────────────────────────
function BuyerPortal({ user, crops, orders, cart, marketPrices, view, setView, onLogout, onAddToCart, onRemoveFromCart, onUpdateQty, onPlaceOrder }) {
  const myOrders = orders.filter(o => o.bId === user.id);
  const navItems = [
    { id: "browse", icon: Sprout, label: "Browse Crops" },
    { id: "cart", icon: ShoppingCart, label: "My Cart", badge: cart.length },
    { id: "myorders", icon: Package, label: "My Orders" },
  ];

  const renderView = () => {
    switch (view) {
      case "browse": return <BrowseView crops={crops} marketPrices={marketPrices} cart={cart} onAddToCart={onAddToCart} />;
      case "cart": return <CartView cart={cart} onRemove={onRemoveFromCart} onUpdateQty={onUpdateQty} onPlaceOrder={onPlaceOrder} user={user} />;
      case "myorders": return <BuyerOrdersView orders={myOrders} />;
      default: return <BrowseView crops={crops} marketPrices={marketPrices} cart={cart} onAddToCart={onAddToCart} />;
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Outfit', sans-serif", background: C.bg }}>
      <Sidebar user={{ ...user, loc: user.location }} view={view} setView={setView} navItems={navItems} onLogout={onLogout} cartCount={cart.length} />
      <main style={{ flex: 1, overflow: "auto", padding: "32px 32px" }}>
        {renderView()}
      </main>
    </div>
  );
}

// ─── BROWSE VIEW ────────────────────────────────────────────
function BrowseView({ crops, marketPrices, cart, onAddToCart }) {
  const [search, setSearch] = useState("");
  const [locFilter, setLocFilter] = useState("All");
  const [catFilter, setCatFilter] = useState("All");
  const [qtys, setQtys] = useState({});

  const filtered = crops.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) &&
    (locFilter === "All" || c.loc === locFilter) &&
    (catFilter === "All" || c.cat === catFilter)
  );

  const getQty = (id) => qtys[id] || 1;
  const inCart = (id) => cart.some(i => i.id === id);

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: C.text, margin: "0 0 4px", fontFamily: "'Fraunces', serif" }}>Fresh Produce Market</h1>
        <p style={{ color: C.textLight, margin: "0 0 20px", fontSize: 14 }}>Direct from farmers — live prices updated every 5 seconds</p>

        {/* Search + Filters */}
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
            <Search size={16} color={C.textLight} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search crops..."
              style={{ width: "100%", padding: "10px 12px 10px 38px", borderRadius: rSm, border: `1.5px solid ${C.border}`, fontSize: 14, background: C.card, color: C.text, boxSizing: "border-box" }} />
          </div>
          <select value={locFilter} onChange={e => setLocFilter(e.target.value)}
            style={{ padding: "10px 14px", borderRadius: rSm, border: `1.5px solid ${C.border}`, fontSize: 14, background: C.card, color: C.text }}>
            <option value="All">All Locations</option>
            {LOCS.map(l => <option key={l}>{l}</option>)}
          </select>
          <select value={catFilter} onChange={e => setCatFilter(e.target.value)}
            style={{ padding: "10px 14px", borderRadius: rSm, border: `1.5px solid ${C.border}`, fontSize: 14, background: C.card, color: C.text }}>
            <option value="All">All Categories</option>
            {CATS.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 0", color: C.textLight }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
          <div>No crops found matching your search.</div>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: 20 }}>
          {filtered.map(crop => {
            const mp = marketPrices[crop.name] || crop.price;
            const gstRate = GST_RATES[crop.cat] || 0;
            const total = +(crop.price * (1 + gstRate / 100)).toFixed(2);
            const isInCart = inCart(crop.id);

            return (
              <div key={crop.id} style={{ background: C.card, borderRadius: r, overflow: "hidden", boxShadow: shadow, border: `1px solid ${C.border}`, transition: "box-shadow 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = shadowMd}
                onMouseLeave={e => e.currentTarget.style.boxShadow = shadow}>
                <div style={{ height: 150, background: crop.imgData ? `url(${crop.imgData}) center/cover` : `linear-gradient(135deg, ${C.primary}15, ${C.primary}30)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56, position: "relative" }}>
                  {!crop.imgData && crop.emoji}
                  <div style={{ position: "absolute", top: 10, left: 10 }}>
                    <Tag2 label={crop.cat} bg="rgba(255,255,255,0.9)" color={C.primary} />
                  </div>
                  {gstRate > 0 && (
                    <div style={{ position: "absolute", top: 10, right: 10 }}>
                      <Tag2 label={`+${gstRate}% GST`} bg={C.yellowBg} color={C.yellow} />
                    </div>
                  )}
                </div>
                <div style={{ padding: "16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                    <div style={{ fontWeight: 700, fontSize: 16, color: C.text }}>{crop.name}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
                      <Star size={12} color="#f5a623" fill="#f5a623" />
                      <span style={{ fontSize: 12, color: C.textMid }}>{crop.rating}</span>
                    </div>
                  </div>
                  <div style={{ color: C.textLight, fontSize: 12, marginBottom: 10, lineHeight: 1.4 }}>{crop.desc}</div>

                  {/* Price info */}
                  <div style={{ background: C.bg, borderRadius: rSm, padding: "10px 12px", marginBottom: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                      <span style={{ fontSize: 12, color: C.textLight }}>Price</span>
                      <span style={{ fontWeight: 700, color: C.primary, fontSize: 15 }}>{fmt(crop.price)}/{crop.unit}</span>
                    </div>
                    {gstRate > 0 && (
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                        <span style={{ fontSize: 12, color: C.textLight }}>+ GST ({gstRate}%)</span>
                        <span style={{ fontSize: 13, color: C.accent }}>+{fmt(crop.price * gstRate / 100)}</span>
                      </div>
                    )}
                    <div style={{ display: "flex", justifyContent: "space-between", borderTop: `1px solid ${C.border}`, paddingTop: 5 }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: C.text }}>Total / {crop.unit}</span>
                      <span style={{ fontWeight: 800, color: C.primary, fontSize: 16 }}>{fmt(total)}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                      <span style={{ fontSize: 11, color: C.textLight }}>🏪 Mandi price</span>
                      <span style={{ fontSize: 12, color: C.textLight }}>{fmt(mp)}/{crop.unit}</span>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", border: `1.5px solid ${C.border}`, borderRadius: rSm, overflow: "hidden" }}>
                      <button onClick={() => setQtys(q => ({ ...q, [crop.id]: Math.max(1, (q[crop.id] || 1) - 1) }))}
                        style={{ padding: "7px 10px", border: "none", background: "transparent", cursor: "pointer", fontSize: 16, color: C.textMid }}>−</button>
                      <span style={{ padding: "0 8px", fontSize: 14, fontWeight: 600, minWidth: 28, textAlign: "center" }}>{getQty(crop.id)}</span>
                      <button onClick={() => setQtys(q => ({ ...q, [crop.id]: (q[crop.id] || 1) + 1 }))}
                        style={{ padding: "7px 10px", border: "none", background: "transparent", cursor: "pointer", fontSize: 16, color: C.textMid }}>+</button>
                    </div>
                    <button onClick={() => onAddToCart(crop, getQty(crop.id))}
                      style={{ flex: 1, padding: "9px 14px", borderRadius: rSm, border: "none", background: isInCart ? C.greenBg : C.primary, color: isInCart ? C.green : "#fff", fontWeight: 700, cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                      {isInCart ? <><CheckCircle size={14} /> Added!</> : <><ShoppingCart size={14} /> Add to Cart</>}
                    </button>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 10 }}>
                    <MapPin size={12} color={C.textLight} />
                    <span style={{ fontSize: 12, color: C.textLight }}>{crop.fName} • {crop.loc}</span>
                    <span style={{ marginLeft: "auto", fontSize: 12, color: crop.stock > 100 ? C.green : C.accent }}>{crop.stock > 100 ? "✅ In Stock" : `⚠️ ${crop.stock} left`}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── CART VIEW ──────────────────────────────────────────────
function CartView({ cart, onRemove, onUpdateQty, onPlaceOrder, user }) {
  const [showCheckout, setShowCheckout] = useState(false);

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const gstTotal = cart.reduce((s, i) => s + i.price * i.qty * (GST_RATES[i.cat] || 0) / 100, 0);
  const total = subtotal + gstTotal;

  if (cart.length === 0) return (
    <div style={{ textAlign: "center", padding: "80px 0" }}>
      <div style={{ fontSize: 64, marginBottom: 16 }}>🛒</div>
      <div style={{ fontSize: 20, fontWeight: 700, color: C.text, marginBottom: 8 }}>Your cart is empty</div>
      <div style={{ color: C.textLight }}>Browse fresh produce from farmers across India!</div>
    </div>
  );

  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 700, color: C.text, margin: "0 0 28px", fontFamily: "'Fraunces', serif" }}>My Cart ({cart.length} items)</h1>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 24, alignItems: "start" }}>
        {/* Items */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {cart.map(item => {
            const gstRate = GST_RATES[item.cat] || 0;
            const itemTotal = item.price * item.qty * (1 + gstRate / 100);
            return (
              <div key={item.id} style={{ background: C.card, borderRadius: r, padding: "20px", boxShadow: shadow, border: `1px solid ${C.border}` }}>
                <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div style={{ width: 70, height: 70, borderRadius: rSm, background: item.imgData ? `url(${item.imgData}) center/cover` : `${C.primary}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, flexShrink: 0 }}>
                    {!item.imgData && item.emoji}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 15, color: C.text, marginBottom: 2 }}>{item.name}</div>
                    <div style={{ fontSize: 12, color: C.textLight, marginBottom: 8 }}>{item.fName} • {item.loc} • {item.cat}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ display: "flex", alignItems: "center", border: `1.5px solid ${C.border}`, borderRadius: rSm, overflow: "hidden" }}>
                        <button onClick={() => onUpdateQty(item.id, item.qty - 1)} style={{ padding: "5px 10px", border: "none", background: "transparent", cursor: "pointer", fontSize: 16 }}>−</button>
                        <span style={{ padding: "0 10px", fontSize: 14, fontWeight: 600 }}>{item.qty}</span>
                        <button onClick={() => onUpdateQty(item.id, item.qty + 1)} style={{ padding: "5px 10px", border: "none", background: "transparent", cursor: "pointer", fontSize: 16 }}>+</button>
                      </div>
                      <span style={{ fontSize: 12, color: C.textLight }}>{item.unit} × {fmt(item.price)}</span>
                      {gstRate > 0 && <Tag2 label={`+${gstRate}% GST`} bg={C.yellowBg} color={C.yellow} />}
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 18, fontWeight: 800, color: C.primary }}>{fmt(itemTotal)}</div>
                    {gstRate > 0 && <div style={{ fontSize: 11, color: C.textLight }}>incl. {fmt(item.price * item.qty * gstRate / 100)} GST</div>}
                    <button onClick={() => onRemove(item.id)} style={{ background: C.redBg, border: "none", borderRadius: rSm, padding: "4px 10px", marginTop: 8, cursor: "pointer", color: C.red, fontSize: 12, fontWeight: 600 }}>Remove</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div style={{ background: C.card, borderRadius: r, padding: "24px", boxShadow: shadow, border: `1px solid ${C.border}`, position: "sticky", top: 0 }}>
          <div style={{ fontWeight: 700, fontSize: 18, color: C.text, marginBottom: 20 }}>Order Summary</div>

          {/* GST breakdown */}
          <div style={{ marginBottom: 16 }}>
            {cart.map(item => {
              const gstRate = GST_RATES[item.cat] || 0;
              return (
                <div key={item.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                  <span style={{ color: C.textMid }}>{item.name} × {item.qty}</span>
                  <span style={{ color: C.text, fontWeight: 600 }}>{fmt(item.price * item.qty)}</span>
                </div>
              );
            })}
          </div>

          <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 14, display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
              <span style={{ color: C.textMid }}>Subtotal</span>
              <span style={{ fontWeight: 600 }}>{fmt(subtotal)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
              <span style={{ color: C.textMid }}>GST (varied)</span>
              <span style={{ fontWeight: 600, color: gstTotal > 0 ? C.accent : C.green }}>{gstTotal > 0 ? fmt(gstTotal) : "₹0 (Exempt)"}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
              <span style={{ color: C.textMid }}>Delivery</span>
              <span style={{ fontWeight: 600, color: C.green }}>FREE</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", borderTop: `2px solid ${C.primary}`, paddingTop: 12, marginTop: 4 }}>
              <span style={{ fontWeight: 800, fontSize: 18, color: C.text }}>Total</span>
              <span style={{ fontWeight: 800, fontSize: 22, color: C.primary }}>{fmt(total)}</span>
            </div>
          </div>

          <div style={{ background: C.accentBg, borderRadius: rSm, padding: "10px 12px", marginTop: 16, display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
            <span style={{ fontSize: 20 }}>💵</span>
            <div>
              <div style={{ fontWeight: 700, color: C.accent }}>Cash on Delivery</div>
              <div style={{ color: C.textMid, fontSize: 12 }}>Pay when you receive your order</div>
            </div>
          </div>

          <button onClick={() => setShowCheckout(true)}
            style={{ width: "100%", padding: "14px", marginTop: 16, borderRadius: rSm, border: "none", background: C.primary, color: "#fff", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>
            Proceed to Checkout →
          </button>

          {/* GST Info */}
          {gstTotal > 0 && (
            <div style={{ marginTop: 14, fontSize: 12, color: C.textLight, lineHeight: 1.5 }}>
              *GST applied as per government mandate. Fresh vegetables, grains & pulses are GST-exempt. Fruits & processed items attract 5% GST.
            </div>
          )}
        </div>
      </div>

      {showCheckout && (
        <CheckoutModal total={total} subtotal={subtotal} gstAmt={gstTotal} user={user}
          onClose={() => setShowCheckout(false)}
          onConfirm={(addr) => { onPlaceOrder(addr); setShowCheckout(false); }} />
      )}
    </div>
  );
}

// ─── CHECKOUT MODAL ─────────────────────────────────────────
function CheckoutModal({ total, subtotal, gstAmt, user, onClose, onConfirm }) {
  const [addr, setAddr] = useState({ name: user.name, phone: user.phone || "", street: "", city: user.location || "", state: "", pin: "" });
  const [placed, setPlaced] = useState(false);

  const handlePlace = () => {
    if (!addr.street || !addr.city || !addr.pin || !addr.phone) return alert("Please fill all required fields.");
    setPlaced(true);
    setTimeout(() => {
      onConfirm(`${addr.street}, ${addr.city}, ${addr.state} - ${addr.pin} | 📞 ${addr.phone}`);
    }, 2000);
  };

  if (placed) return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
      <div style={{ background: C.card, borderRadius: r, padding: 48, textAlign: "center", maxWidth: 400 }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
        <div style={{ fontFamily: "'Fraunces', serif", fontSize: 24, fontWeight: 700, color: C.primary, marginBottom: 8 }}>Order Placed!</div>
        <div style={{ color: C.textMid, fontSize: 15 }}>Your order of <strong>{fmt(total)}</strong> is confirmed.<br />Cash on Delivery — pay when it arrives!</div>
      </div>
    </div>
  );

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 20 }}>
      <div style={{ background: C.card, borderRadius: r, width: "100%", maxWidth: 500, maxHeight: "90vh", overflow: "auto", padding: 28 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ margin: 0, fontFamily: "'Fraunces', serif", fontSize: 22 }}>Checkout</h2>
          <button onClick={onClose} style={{ background: C.bg, border: "none", borderRadius: "50%", width: 32, height: 32, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><X size={16} /></button>
        </div>

        <div style={{ fontWeight: 700, fontSize: 14, color: C.textMid, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
          <MapPin size={16} color={C.primary} /> Delivery Address
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
          {[
            { label: "Full Name *", key: "name" },
            { label: "Phone *", key: "phone", type: "tel" },
            { label: "Street / Colony / Area *", key: "street", full: true },
            { label: "City *", key: "city" },
            { label: "State", key: "state" },
            { label: "PIN Code *", key: "pin", type: "number" },
          ].map(({ label, key, type = "text", full }) => (
            <div key={key} style={{ gridColumn: full ? "1/-1" : "auto" }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: C.textMid, display: "block", marginBottom: 5 }}>{label}</label>
              <input type={type} value={addr[key]} onChange={e => setAddr(a => ({ ...a, [key]: e.target.value }))} placeholder={label.replace(" *", "")}
                style={{ width: "100%", padding: "9px 12px", borderRadius: rSm, border: `1.5px solid ${C.border}`, fontSize: 14, background: C.bg, color: C.text, boxSizing: "border-box" }} />
            </div>
          ))}
        </div>

        {/* Payment Method */}
        <div style={{ fontWeight: 700, fontSize: 14, color: C.textMid, marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
          <Tag size={16} color={C.primary} /> Payment Method
        </div>
        <div style={{ background: C.greenBg, border: `2px solid ${C.green}`, borderRadius: rSm, padding: "14px 16px", marginBottom: 20, display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ fontSize: 28 }}>💵</div>
          <div>
            <div style={{ fontWeight: 700, color: C.green, fontSize: 15 }}>Cash on Delivery (COD)</div>
            <div style={{ color: C.textMid, fontSize: 13 }}>Pay in cash when your order arrives at your doorstep</div>
          </div>
          <CheckCircle size={24} color={C.green} style={{ marginLeft: "auto" }} />
        </div>

        {/* Order Summary */}
        <div style={{ background: C.bg, borderRadius: rSm, padding: "14px 16px", marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}><span style={{ color: C.textMid }}>Subtotal</span><span>{fmt(subtotal)}</span></div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}><span style={{ color: C.textMid }}>GST</span><span style={{ color: gstAmt > 0 ? C.accent : C.green }}>{gstAmt > 0 ? fmt(gstAmt) : "₹0 Exempt"}</span></div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}><span style={{ color: C.textMid }}>Delivery</span><span style={{ color: C.green }}>FREE</span></div>
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 18, borderTop: `1.5px solid ${C.border}`, paddingTop: 10, marginTop: 6 }}>
            <span style={{ color: C.text }}>Total to Pay (COD)</span>
            <span style={{ color: C.primary }}>{fmt(total)}</span>
          </div>
        </div>

        <button onClick={handlePlace}
          style={{ width: "100%", padding: "14px", borderRadius: rSm, border: "none", background: C.primary, color: "#fff", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>
          🌾 Place Order — {fmt(total)} COD
        </button>
      </div>
    </div>
  );
}

// ─── BUYER ORDERS VIEW ──────────────────────────────────────
function BuyerOrdersView({ orders }) {
  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 700, color: C.text, margin: "0 0 4px", fontFamily: "'Fraunces', serif" }}>My Orders</h1>
      <p style={{ color: C.textLight, margin: "0 0 28px", fontSize: 14 }}>{orders.length} orders placed</p>

      {orders.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 0", color: C.textLight }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📦</div>
          <div>No orders yet. Start shopping fresh produce!</div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {orders.map((o) => {
            const s = STATUS_STYLE[o.status];
            const steps = ["confirmed", "processing", "in-transit", "delivered"];
            const curStep = steps.indexOf(o.status);
            return (
              <div key={o.id} style={{ background: C.card, borderRadius: r, padding: "22px 24px", boxShadow: shadow, border: `1px solid ${C.border}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
                      <span style={{ fontWeight: 700, fontSize: 15, color: C.text }}>Order #{o.id.toUpperCase()}</span>
                      <Tag2 label={s?.label || o.status} bg={s?.bg || C.bg} color={s?.color || C.textMid} />
                    </div>
                    <div style={{ fontSize: 13, color: C.textLight }}>Placed: {o.date} • 💵 {o.pay}</div>
                    <div style={{ fontSize: 12, color: C.textLight, marginTop: 3 }}>📍 {o.addr}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: C.primary }}>{fmt(o.total)}</div>
                    {o.gstAmt > 0 && <div style={{ fontSize: 12, color: C.textLight }}>incl. {fmt(o.gstAmt)} GST</div>}
                  </div>
                </div>

                {/* Items */}
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
                  {o.items.map((item, i) => (
                    <span key={i} style={{ background: C.bg, borderRadius: rSm, padding: "5px 12px", fontSize: 13, color: C.textMid, fontWeight: 600 }}>
                      {item.name} × {item.qty} {item.unit}
                    </span>
                  ))}
                </div>

                {/* Tracking progress */}
                <div style={{ display: "flex", alignItems: "center", gap: 4, flexWrap: "wrap" }}>
                  {steps.map((step, i) => {
                    const done = i <= curStep;
                    return (
                      <span key={step} style={{ display: "inline-flex", alignItems: "center" }}>
                        <span style={{ background: done ? C.primary : C.border, borderRadius: "50%", width: 24, height: 24, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                          {done ? <CheckCircle size={13} color="#fff" /> : <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#fff", display: "block" }} />}
                        </span>
                        <span style={{ fontSize: 12, color: done ? C.primary : C.textLight, margin: "0 4px", fontWeight: done ? 600 : 400 }}>
                          {step.replace("-", " ")}
                        </span>
                        {i < steps.length - 1 && <span style={{ width: 28, height: 2, background: i < curStep ? C.primary : C.border, display: "inline-block", margin: "0 2px" }} />}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── ROOT EXPORT ────────────────────────────────────────────
export default function AgriLinkRoot() {
  const [user, setUser] = useState(null);
  const [crops, setCrops] = useState(INIT_CROPS);
  const [orders, setOrders] = useState(INIT_ORDERS);
  const [cart, setCart] = useState([]);
  const [marketPrices, setMarketPrices] = useState(BASE_PRICES);
  const [view, setView] = useState("");

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,600;0,9..144,700;1,9..144,400&family=Outfit:wght@300;400;500;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    const style = document.createElement("style");
    style.textContent = `* { box-sizing: border-box; margin: 0; padding: 0; } body { font-family: 'Outfit', sans-serif; } button, input, select, textarea { font-family: 'Outfit', sans-serif; } ::-webkit-scrollbar { width: 6px; height: 6px; } ::-webkit-scrollbar-track { background: #f0ebe3; } ::-webkit-scrollbar-thumb { background: #c4b89a; border-radius: 3px; } @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }`;
    document.head.appendChild(style);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setMarketPrices(prev => {
        const next = { ...prev };
        Object.keys(next).forEach(k => {
          const delta = (Math.random() - 0.5) * 3;
          next[k] = Math.max(1, +(next[k] + delta).toFixed(1));
        });
        return next;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const login = (role) => {
    const u = role === "farmer"
      ? { id: "f1", name: "Rajan Kumar", role: "farmer", location: "Punjab" }
      : { id: "b1", name: "Amit Patel", role: "buyer", location: "Delhi" };
    setUser(u);
    setView(role === "farmer" ? "crops" : "browse");
  };

  const logout = () => { setUser(null); setCart([]); setView(""); };

  const addToCart = (crop, qty) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === crop.id);
      return ex ? prev.map(i => i.id === crop.id ? { ...i, qty: i.qty + qty } : i) : [...prev, { ...crop, qty }];
    });
  };

  const addCrop = (data) => {
    setCrops(prev => [...prev, { ...data, id: "c" + Date.now(), fId: user.id, fName: user.name, rating: 0, sales: 0 }]);
  };

  const placeOrder = (address) => {
    const gstAmt = cart.reduce((s, i) => s + i.price * i.qty * (GST_RATES[i.cat] || 0) / 100, 0);
    const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const newOrder = {
      id: "o" + Date.now(), bId: user.id, bName: user.name, bCity: user.location,
      fId: cart[0]?.fId || "f1",
      items: cart.map(i => ({ id: i.id, name: i.name, qty: i.qty, price: i.price, unit: i.unit, gst: GST_RATES[i.cat] || 0 })),
      sub, gstAmt, total: sub + gstAmt,
      status: "confirmed", addr: address,
      date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      pay: "COD",
    };
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
  };

  if (!user) return <LoginPage onLogin={login} />;

  const farmerUser = { ...user };
  const buyerUser = { ...user };

  return user.role === "farmer" ? (
    <FarmerPortal user={farmerUser} crops={crops} orders={orders} marketPrices={marketPrices}
      view={view} setView={setView} onLogout={logout} onAddCrop={addCrop} />
  ) : (
    <BuyerPortal user={buyerUser} crops={crops} orders={orders} cart={cart} marketPrices={marketPrices}
      view={view} setView={setView} onLogout={logout}
      onAddToCart={addToCart}
      onRemoveFromCart={(id) => setCart(p => p.filter(i => i.id !== id))}
      onUpdateQty={(id, qty) => setCart(p => qty <= 0 ? p.filter(i => i.id !== id) : p.map(i => i.id === id ? { ...i, qty } : i))}
      onPlaceOrder={placeOrder} />
  );
}