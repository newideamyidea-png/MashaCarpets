import { useState, useEffect } from "react";

const COLORS = {
  cream: "#F8F4EC",
  gold: "#C9A84C",
  goldLight: "#E8D5A3",
  goldDark: "#8B6914",
  brown: "#5C3D1E",
  brownLight: "#8B6347",
  beige: "#E8DCC8",
  white: "#FFFFFF",
  dark: "#2C1810",
  text: "#3D2B1F",
  textMuted: "#7A6055",
  border: "#D4C4A8",
  success: "#2D6A4F",
  error: "#A32D2D",
};

const PRODUCTS = [
  { id: 1, name: "Royal Persian Heritage", category: "Persian Carpets", price: 45000, discount: 38000, material: "Silk", size: "8x10 ft", color: "Red & Gold", rating: 4.8, reviews: 124, stock: 5, featured: true, new: false, bestseller: true, sku: "MC-001", description: "Hand-knotted by master artisans in Isfahan, this 300-year design tradition lives in every thread. Pure silk pile with 400 knots per square inch." },
  { id: 2, name: "Ivory Kashan Dream", category: "Handmade Carpets", price: 28000, discount: 23500, material: "Wool", size: "6x9 ft", color: "Ivory & Blue", rating: 4.7, reviews: 89, stock: 8, featured: true, new: true, bestseller: false, sku: "MC-002", description: "Soft New Zealand wool pile with intricate floral motifs. Natural dyes ensure the colors deepen beautifully over decades." },
  { id: 3, name: "Midnight Geometric", category: "Modern Carpets", price: 18000, discount: 18000, material: "Wool-Silk Blend", size: "5x8 ft", color: "Navy & Cream", rating: 4.5, reviews: 67, stock: 12, featured: false, new: true, bestseller: false, sku: "MC-003", description: "Contemporary geometry meets ancient weaving. Bold yet versatile — equally at home in a boardroom or a living room." },
  { id: 4, name: "Sahara Prayer Rug", category: "Prayer Rugs", price: 8500, discount: 7200, material: "Pure Wool", size: "3x5 ft", color: "Gold & Green", rating: 4.9, reviews: 203, stock: 20, featured: true, new: false, bestseller: true, sku: "MC-004", description: "Finely woven with Qibla-pointing mihrab design. Dense, soft pile for comfort during long prayers. Washed with natural herbs." },
  { id: 5, name: "Silken Tabriz Medallion", category: "Silk Carpets", price: 65000, discount: 58000, material: "Pure Silk", size: "9x12 ft", color: "Burgundy & Gold", rating: 5.0, reviews: 41, stock: 3, featured: true, new: false, bestseller: true, sku: "MC-005", description: "The pinnacle of carpet artistry. 500 KPSI pure silk. Each piece takes 18 months and three master weavers to complete." },
  { id: 6, name: "Tribal Kilim Runner", category: "Traditional Carpets", price: 12000, discount: 9800, material: "Flatweave Wool", size: "3x12 ft", color: "Rust & Brown", rating: 4.6, reviews: 156, stock: 15, featured: false, new: true, bestseller: false, sku: "MC-006", description: "Authentic tribal flatweave from Anatolian highlands. Each geometric symbol tells a story of nomadic heritage." },
  { id: 7, name: "Grand Hotel Collection", category: "Hotel Carpets", price: 95000, discount: 82000, material: "Axminster Wool", size: "12x18 ft", color: "Champagne & Taupe", rating: 4.7, reviews: 28, stock: 4, featured: false, new: false, bestseller: false, sku: "MC-007", description: "Contract-grade durability with five-star aesthetics. 80% wool / 20% nylon blend. Stain-resistant finish." },
  { id: 8, name: "Bamboo Silk Oasis", category: "Silk Carpets", price: 32000, discount: 28500, material: "Bamboo Silk", size: "6x9 ft", color: "Sage & Ivory", rating: 4.4, reviews: 73, stock: 9, featured: false, new: true, bestseller: false, sku: "MC-008", description: "Eco-conscious luxury. Bamboo silk captures light like water — the pile shimmers as you move around it." },
];

const CATEGORIES = ["Persian Carpets","Handmade Carpets","Silk Carpets","Wool Carpets","Traditional Carpets","Modern Carpets","Prayer Rugs","Hotel Carpets","Office Carpets","Custom Carpets"];

const TESTIMONIALS = [
  { name: "Priya Sharma", city: "Mumbai", text: "Ordered a Persian carpet for our ancestral home. The quality is extraordinary — you can feel the craftsmanship in every thread. Delivery was careful and fast.", rating: 5 },
  { name: "Ahmed Al-Rashid", city: "Dubai", text: "The silk carpet exceeded my expectations. MashaCarpet's team was incredibly helpful in guiding me to the right choice. Will order again for our new office.", rating: 5 },
  { name: "Sunita Verma", city: "Delhi", text: "We compared 10 carpet stores before choosing Masha. Best prices, authentic products, and the WhatsApp support made the whole process easy. Highly recommended.", rating: 5 },
];

const ADMIN_ORDERS = [
  { id: "#ORD-2891", customer: "Priya Sharma", product: "Royal Persian Heritage", date: "12 Jun 2026", amount: 38000, status: "Delivered" },
  { id: "#ORD-2890", customer: "Ahmed Al-Rashid", product: "Silken Tabriz Medallion", date: "11 Jun 2026", amount: 58000, status: "Shipped" },
  { id: "#ORD-2889", customer: "Rahul Gupta", product: "Midnight Geometric", date: "11 Jun 2026", amount: 18000, status: "Processing" },
  { id: "#ORD-2888", customer: "Fatima Khan", product: "Sahara Prayer Rug", date: "10 Jun 2026", amount: 7200, status: "Pending" },
  { id: "#ORD-2887", customer: "Vijay Patel", product: "Tribal Kilim Runner", date: "09 Jun 2026", amount: 9800, status: "Delivered" },
];

function formatPrice(p) { return "₹" + p.toLocaleString("en-IN"); }

function StarRating({ rating, size = 14 }) {
  return (
    <span style={{ display: "inline-flex", gap: 1 }}>
      {[1,2,3,4,5].map(s => (
        <span key={s} style={{ color: s <= Math.round(rating) ? COLORS.gold : COLORS.border, fontSize: size }}>★</span>
      ))}
    </span>
  );
}

function Badge({ children, type = "gold" }) {
  const styles = {
    gold: { bg: COLORS.goldLight, color: COLORS.goldDark },
    green: { bg: "#D4EDDA", color: COLORS.success },
    red: { bg: "#F8D7DA", color: COLORS.error },
    blue: { bg: "#D1ECF1", color: "#0C5460" },
    gray: { bg: COLORS.beige, color: COLORS.textMuted },
  };
  const s = styles[type] || styles.gold;
  return (
    <span style={{ background: s.bg, color: s.color, fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 4, letterSpacing: 0.5, textTransform: "uppercase" }}>
      {children}
    </span>
  );
}

// ─── PRODUCT CARD ────────────────────────────────────────────────
function ProductCard({ product, onView, onAddCart, wishlist, toggleWishlist }) {
  const wished = wishlist.includes(product.id);
  const disc = product.discount < product.price;
  const pct = disc ? Math.round((1 - product.discount / product.price) * 100) : 0;
  return (
    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 12, overflow: "hidden", transition: "transform 0.2s, box-shadow 0.2s", cursor: "pointer" }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(92,61,30,0.12)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
      <div style={{ position: "relative", height: 220, background: `linear-gradient(135deg, ${COLORS.cream} 0%, ${COLORS.beige} 100%)`, display: "flex", alignItems: "center", justifyContent: "center" }}
        onClick={() => onView(product)}>
        <div style={{ fontSize: 64, opacity: 0.6 }}>🪞</div>
        <div style={{ position: "absolute", top: 10, left: 10, display: "flex", gap: 6, flexWrap: "wrap" }}>
          {product.new && <Badge type="green">New</Badge>}
          {product.bestseller && <Badge type="gold">Bestseller</Badge>}
          {disc && <Badge type="red">-{pct}%</Badge>}
        </div>
        <button onClick={e => { e.stopPropagation(); toggleWishlist(product.id); }}
          style={{ position: "absolute", top: 10, right: 10, background: wished ? COLORS.goldLight : "rgba(255,255,255,0.9)", border: `1px solid ${COLORS.border}`, borderRadius: "50%", width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 16 }}>
          {wished ? "❤️" : "🤍"}
        </button>
      </div>
      <div style={{ padding: "14px 16px 16px" }}>
        <div style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>{product.category}</div>
        <div style={{ fontWeight: 600, fontSize: 15, color: COLORS.dark, marginBottom: 6, cursor: "pointer" }} onClick={() => onView(product)}>{product.name}</div>
        <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 8 }}>{product.material} · {product.size}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
          <StarRating rating={product.rating} />
          <span style={{ fontSize: 12, color: COLORS.textMuted }}>({product.reviews})</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <span style={{ fontSize: 18, fontWeight: 700, color: COLORS.brown }}>{formatPrice(product.discount)}</span>
            {disc && <span style={{ fontSize: 13, color: COLORS.textMuted, textDecoration: "line-through", marginLeft: 6 }}>{formatPrice(product.price)}</span>}
          </div>
          <button onClick={() => onAddCart(product)}
            style={{ background: COLORS.gold, color: COLORS.white, border: "none", borderRadius: 8, padding: "8px 14px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── HERO SECTION ────────────────────────────────────────────────
function HeroSection({ onShopNow }) {
  return (
    <div style={{ background: `linear-gradient(135deg, ${COLORS.dark} 0%, ${COLORS.brown} 50%, ${COLORS.brownLight} 100%)`, minHeight: 520, display: "flex", alignItems: "center", padding: "60px 40px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", right: 0, top: 0, width: "45%", height: "100%", background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='520'%3E%3Crect width='400' height='520' fill='%23C9A84C' opacity='0.06'/%3E%3Cpattern id='p' x='0' y='0' width='40' height='40' patternUnits='userSpaceOnUse'%3E%3Cpath d='M0 20 L20 0 L40 20 L20 40 Z' fill='none' stroke='%23C9A84C' stroke-width='0.5' opacity='0.3'/%3E%3C/pattern%3E%3Crect width='400' height='520' fill='url(%23p)'/%3E%3C/svg%3E")`, opacity: 0.6 }} />
      <div style={{ position: "absolute", right: "5%", top: "50%", transform: "translateY(-50%)", fontSize: 160, opacity: 0.08 }}>🔷</div>
      <div style={{ maxWidth: 580, position: "relative", zIndex: 1 }}>
        <div style={{ color: COLORS.gold, fontSize: 13, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", marginBottom: 16 }}>Premium Handcrafted Carpets</div>
        <h1 style={{ color: COLORS.white, fontSize: 48, fontWeight: 700, lineHeight: 1.15, margin: "0 0 20px" }}>
          Where Every Thread<br />
          <span style={{ color: COLORS.gold }}>Tells a Story</span>
        </h1>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 17, lineHeight: 1.7, margin: "0 0 36px", maxWidth: 480 }}>
          Hand-knotted by master artisans. Sourced from the finest weavers across Persia, Kashmir, and Turkey. Delivered to your door.
        </p>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <button onClick={onShopNow} style={{ background: COLORS.gold, color: COLORS.white, border: "none", borderRadius: 8, padding: "14px 32px", fontSize: 16, fontWeight: 600, cursor: "pointer" }}>
            Shop Collection
          </button>
          <button style={{ background: "transparent", color: COLORS.white, border: `1.5px solid rgba(255,255,255,0.4)`, borderRadius: 8, padding: "14px 32px", fontSize: 16, fontWeight: 500, cursor: "pointer" }}>
            View Catalogue
          </button>
        </div>
        <div style={{ display: "flex", gap: 32, marginTop: 40 }}>
          {[["500+", "Carpet Designs"],["18 yrs", "Craftsmanship"],["50K+", "Happy Homes"]].map(([n,l]) => (
            <div key={n}>
              <div style={{ color: COLORS.gold, fontSize: 22, fontWeight: 700 }}>{n}</div>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 13 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────
function HomePage({ products, onView, onAddCart, wishlist, toggleWishlist, setPage }) {
  const featured = products.filter(p => p.featured).slice(0, 4);
  const newArrivals = products.filter(p => p.new).slice(0, 4);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <div>
      <HeroSection onShopNow={() => setPage("shop")} />

      {/* Categories Strip */}
      <div style={{ background: COLORS.beige, padding: "28px 40px" }}>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setPage("shop")}
              style={{ background: COLORS.white, color: COLORS.brown, border: `1px solid ${COLORS.border}`, borderRadius: 100, padding: "8px 18px", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Featured */}
      <div style={{ padding: "56px 40px", background: COLORS.cream }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ color: COLORS.gold, fontSize: 12, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", marginBottom: 10 }}>Handpicked for You</div>
          <h2 style={{ color: COLORS.dark, fontSize: 32, fontWeight: 700, margin: 0 }}>Featured Carpets</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
          {featured.map(p => <ProductCard key={p.id} product={p} onView={onView} onAddCart={onAddCart} wishlist={wishlist} toggleWishlist={toggleWishlist} />)}
        </div>
      </div>

      {/* New Arrivals */}
      <div style={{ padding: "56px 40px", background: COLORS.white }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
          <div>
            <div style={{ color: COLORS.gold, fontSize: 12, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", marginBottom: 6 }}>Just In</div>
            <h2 style={{ color: COLORS.dark, fontSize: 28, fontWeight: 700, margin: 0 }}>New Arrivals</h2>
          </div>
          <button onClick={() => setPage("shop")} style={{ color: COLORS.gold, background: "none", border: `1px solid ${COLORS.gold}`, borderRadius: 8, padding: "10px 20px", fontWeight: 600, cursor: "pointer" }}>
            View All →
          </button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
          {newArrivals.map(p => <ProductCard key={p.id} product={p} onView={onView} onAddCart={onAddCart} wishlist={wishlist} toggleWishlist={toggleWishlist} />)}
        </div>
      </div>

      {/* Testimonials */}
      <div style={{ padding: "56px 40px", background: COLORS.cream }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ color: COLORS.gold, fontSize: 12, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", marginBottom: 10 }}>What Our Customers Say</div>
          <h2 style={{ color: COLORS.dark, fontSize: 28, fontWeight: 700, margin: 0 }}>Trusted by Thousands</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 28 }}>
              <StarRating rating={t.rating} size={16} />
              <p style={{ color: COLORS.text, fontSize: 15, lineHeight: 1.7, margin: "14px 0 18px", fontStyle: "italic" }}>"{t.text}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: COLORS.goldLight, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: COLORS.goldDark, fontSize: 15 }}>
                  {t.name[0]}
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: COLORS.dark, fontSize: 14 }}>{t.name}</div>
                  <div style={{ color: COLORS.textMuted, fontSize: 12 }}>{t.city}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div style={{ padding: "56px 40px", background: COLORS.brown, textAlign: "center" }}>
        <div style={{ color: COLORS.gold, fontSize: 12, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>Stay Updated</div>
        <h2 style={{ color: COLORS.white, fontSize: 28, fontWeight: 700, margin: "0 0 12px" }}>Get Exclusive Offers</h2>
        <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: 28, fontSize: 15 }}>Subscribe to receive new arrivals, special discounts, and care tips for your carpets.</p>
        {subscribed ? (
          <div style={{ color: COLORS.gold, fontSize: 16, fontWeight: 600 }}>✓ Thank you! You're now subscribed.</div>
        ) : (
          <div style={{ display: "flex", gap: 12, maxWidth: 440, margin: "0 auto", flexWrap: "wrap", justifyContent: "center" }}>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email address"
              style={{ flex: 1, minWidth: 220, padding: "13px 18px", borderRadius: 8, border: "none", fontSize: 15, background: "rgba(255,255,255,0.12)", color: COLORS.white, outline: "none" }} />
            <button onClick={() => email && setSubscribed(true)}
              style={{ background: COLORS.gold, color: COLORS.white, border: "none", borderRadius: 8, padding: "13px 24px", fontWeight: 600, fontSize: 15, cursor: "pointer" }}>
              Subscribe
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── SHOP PAGE ────────────────────────────────────────────────────
function ShopPage({ products, onView, onAddCart, wishlist, toggleWishlist }) {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("popular");
  const [maxPrice, setMaxPrice] = useState(100000);

  let filtered = products.filter(p => {
    const q = search.toLowerCase();
    return (cat === "All" || p.category === cat) &&
      p.discount <= maxPrice &&
      (p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.material.toLowerCase().includes(q));
  });

  if (sort === "price-asc") filtered = [...filtered].sort((a,b) => a.discount - b.discount);
  else if (sort === "price-desc") filtered = [...filtered].sort((a,b) => b.discount - a.discount);
  else if (sort === "rating") filtered = [...filtered].sort((a,b) => b.rating - a.rating);
  else if (sort === "popular") filtered = [...filtered].sort((a,b) => b.reviews - a.reviews);

  return (
    <div style={{ display: "flex", minHeight: "80vh" }}>
      {/* Sidebar */}
      <div style={{ width: 240, flexShrink: 0, background: COLORS.white, borderRight: `1px solid ${COLORS.border}`, padding: "28px 20px" }}>
        <div style={{ fontWeight: 700, color: COLORS.dark, fontSize: 15, marginBottom: 20 }}>Filters</div>

        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 12 }}>Category</div>
          {["All", ...CATEGORIES].map(c => (
            <div key={c} onClick={() => setCat(c)}
              style={{ padding: "7px 10px", borderRadius: 6, cursor: "pointer", fontSize: 14, color: cat === c ? COLORS.gold : COLORS.text, background: cat === c ? COLORS.goldLight : "transparent", fontWeight: cat === c ? 600 : 400, marginBottom: 2 }}>
              {c}
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 12 }}>
            Max Price: {formatPrice(maxPrice)}
          </div>
          <input type="range" min={5000} max={100000} step={1000} value={maxPrice} onChange={e => setMaxPrice(+e.target.value)}
            style={{ width: "100%", accentColor: COLORS.gold }} />
        </div>

        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 12 }}>Sort By</div>
          {[["popular","Popularity"],["price-asc","Price: Low to High"],["price-desc","Price: High to Low"],["rating","Rating"]].map(([v,l]) => (
            <div key={v} onClick={() => setSort(v)}
              style={{ padding: "7px 10px", borderRadius: 6, cursor: "pointer", fontSize: 14, color: sort === v ? COLORS.gold : COLORS.text, background: sort === v ? COLORS.goldLight : "transparent", fontWeight: sort === v ? 600 : 400, marginBottom: 2 }}>
              {l}
            </div>
          ))}
        </div>
      </div>

      {/* Products */}
      <div style={{ flex: 1, padding: "28px 32px", background: COLORS.cream }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28, flexWrap: "wrap" }}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search carpets..."
            style={{ flex: 1, minWidth: 200, padding: "11px 16px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 14, background: COLORS.white }} />
          <div style={{ color: COLORS.textMuted, fontSize: 14 }}>{filtered.length} results</div>
        </div>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: 60, color: COLORS.textMuted }}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>🔍</div>
            <div style={{ fontSize: 17, fontWeight: 500 }}>No carpets match your filters</div>
            <div style={{ fontSize: 14, marginTop: 6 }}>Try adjusting your search or filters</div>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 22 }}>
            {filtered.map(p => <ProductCard key={p.id} product={p} onView={onView} onAddCart={onAddCart} wishlist={wishlist} toggleWishlist={toggleWishlist} />)}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── PRODUCT DETAIL ───────────────────────────────────────────────
function ProductDetail({ product, onAddCart, wishlist, toggleWishlist, products, onView, setPage }) {
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("desc");
  const wished = wishlist.includes(product.id);
  const disc = product.discount < product.price;
  const pct = disc ? Math.round((1 - product.discount / product.price) * 100) : 0;
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div style={{ background: COLORS.cream, padding: "40px" }}>
      <div style={{ color: COLORS.textMuted, fontSize: 13, marginBottom: 24 }}>
        <span style={{ cursor: "pointer", color: COLORS.gold }} onClick={() => setPage("home")}>Home</span>
        {" / "}
        <span style={{ cursor: "pointer", color: COLORS.gold }} onClick={() => setPage("shop")}>Shop</span>
        {" / "}{product.name}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, background: COLORS.white, borderRadius: 16, padding: 40, border: `1px solid ${COLORS.border}`, marginBottom: 40 }}>
        {/* Image */}
        <div>
          <div style={{ height: 400, background: `linear-gradient(135deg, ${COLORS.cream} 0%, ${COLORS.beige} 100%)`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 120, marginBottom: 16, border: `1px solid ${COLORS.border}` }}>
            🪞
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            {[1,2,3].map(i => (
              <div key={i} style={{ width: 72, height: 72, background: COLORS.cream, borderRadius: 8, border: `2px solid ${i===1?COLORS.gold:COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, cursor: "pointer" }}>
                🪞
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
            <Badge type="gray">{product.category}</Badge>
            {product.new && <Badge type="green">New</Badge>}
            {product.bestseller && <Badge type="gold">Bestseller</Badge>}
            {disc && <Badge type="red">-{pct}% Off</Badge>}
          </div>
          <h1 style={{ color: COLORS.dark, fontSize: 26, fontWeight: 700, margin: "0 0 8px" }}>{product.name}</h1>
          <div style={{ color: COLORS.textMuted, fontSize: 13, marginBottom: 14 }}>SKU: {product.sku}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
            <StarRating rating={product.rating} size={16} />
            <span style={{ fontSize: 13, color: COLORS.textMuted }}>{product.rating} ({product.reviews} reviews)</span>
          </div>

          <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 24, padding: "16px 0", borderTop: `1px solid ${COLORS.border}`, borderBottom: `1px solid ${COLORS.border}` }}>
            <span style={{ fontSize: 30, fontWeight: 700, color: COLORS.brown }}>{formatPrice(product.discount)}</span>
            {disc && <span style={{ fontSize: 16, color: COLORS.textMuted, textDecoration: "line-through" }}>{formatPrice(product.price)}</span>}
            {disc && <span style={{ color: COLORS.success, fontSize: 14, fontWeight: 600 }}>You save {formatPrice(product.price - product.discount)}</span>}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
            {[["Material", product.material],["Size", product.size],["Color", product.color],["Stock", product.stock + " available"]].map(([k,v]) => (
              <div key={k}>
                <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 3 }}>{k}</div>
                <div style={{ fontWeight: 600, color: COLORS.dark, fontSize: 14 }}>{v}</div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", border: `1px solid ${COLORS.border}`, borderRadius: 8, overflow: "hidden" }}>
              <button onClick={() => qty > 1 && setQty(q => q-1)} style={{ width: 40, height: 44, background: COLORS.cream, border: "none", fontSize: 18, cursor: "pointer", color: COLORS.brown }}>−</button>
              <span style={{ width: 50, textAlign: "center", fontSize: 16, fontWeight: 600, color: COLORS.dark }}>{qty}</span>
              <button onClick={() => setQty(q => q+1)} style={{ width: 40, height: 44, background: COLORS.cream, border: "none", fontSize: 18, cursor: "pointer", color: COLORS.brown }}>+</button>
            </div>
            <button onClick={() => onAddCart({...product, qty})} style={{ flex: 1, background: COLORS.brown, color: COLORS.white, border: "none", borderRadius: 8, height: 44, fontSize: 15, fontWeight: 600, cursor: "pointer" }}>
              Add to Cart
            </button>
            <button onClick={() => { onAddCart({...product, qty}); }} style={{ flex: 1, background: COLORS.gold, color: COLORS.white, border: "none", borderRadius: 8, height: 44, fontSize: 15, fontWeight: 600, cursor: "pointer" }}>
              Buy Now
            </button>
          </div>

          <button onClick={() => toggleWishlist(product.id)} style={{ width: "100%", background: "none", border: `1px solid ${wished ? COLORS.gold : COLORS.border}`, borderRadius: 8, height: 42, fontSize: 14, fontWeight: 500, cursor: "pointer", color: wished ? COLORS.goldDark : COLORS.textMuted }}>
            {wished ? "❤️ Saved to Wishlist" : "🤍 Add to Wishlist"}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: COLORS.white, borderRadius: 16, border: `1px solid ${COLORS.border}`, overflow: "hidden", marginBottom: 40 }}>
        <div style={{ display: "flex", borderBottom: `1px solid ${COLORS.border}` }}>
          {[["desc","Description"],["care","Care Guide"],["ship","Shipping"]].map(([k,l]) => (
            <button key={k} onClick={() => setTab(k)}
              style={{ flex: 1, padding: "16px", background: "none", border: "none", borderBottom: `3px solid ${tab===k?COLORS.gold:"transparent"}`, color: tab===k?COLORS.gold:COLORS.textMuted, fontWeight: tab===k?600:400, fontSize: 14, cursor: "pointer" }}>
              {l}
            </button>
          ))}
        </div>
        <div style={{ padding: 28, color: COLORS.text, fontSize: 15, lineHeight: 1.8 }}>
          {tab === "desc" && <p style={{ margin: 0 }}>{product.description} Each carpet is individually inspected before dispatch. Minor variations in pattern and color are natural characteristics of handmade pieces, not defects.</p>}
          {tab === "care" && <p style={{ margin: 0 }}>Vacuum regularly without beater bar. Rotate every 6 months for even wear. Spot clean with cold water and mild soap. For deep cleaning, professional dry cleaning is recommended. Keep away from direct sunlight to prevent fading.</p>}
          {tab === "ship" && <p style={{ margin: 0 }}>Free shipping across India for orders above ₹10,000. Carpets are carefully rolled (never folded), wrapped in cotton muslin, and packed in a moisture-proof tube. Delivery takes 5–10 business days. International shipping available — contact us for rates.</p>}
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div>
          <h3 style={{ color: COLORS.dark, fontSize: 22, fontWeight: 700, marginBottom: 24 }}>You may also like</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 22 }}>
            {related.map(p => <ProductCard key={p.id} product={p} onView={onView} onAddCart={onAddCart} wishlist={wishlist} toggleWishlist={toggleWishlist} />)}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── CART PAGE ────────────────────────────────────────────────────
function CartPage({ cart, setCart, setPage }) {
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");

  const COUPONS = { "MASHA10": 10, "CARPET20": 20, "FIRST15": 15 };

  function applyCoupon() {
    if (COUPONS[coupon.toUpperCase()]) {
      setDiscount(COUPONS[coupon.toUpperCase()]);
      setCouponMsg(`✓ ${COUPONS[coupon.toUpperCase()]}% discount applied!`);
    } else {
      setCouponMsg("Invalid coupon code");
    }
  }

  const subtotal = cart.reduce((s, i) => s + i.discount * i.qty, 0);
  const discAmt = Math.round(subtotal * discount / 100);
  const shipping = subtotal > 10000 ? 0 : 800;
  const total = subtotal - discAmt + shipping;

  function updateQty(id, qty) {
    if (qty < 1) { setCart(c => c.filter(i => i.id !== id)); return; }
    setCart(c => c.map(i => i.id === id ? {...i, qty} : i));
  }

  if (cart.length === 0) return (
    <div style={{ textAlign: "center", padding: "100px 40px", background: COLORS.cream, minHeight: "60vh" }}>
      <div style={{ fontSize: 64, marginBottom: 20 }}>🛒</div>
      <h2 style={{ color: COLORS.dark, fontSize: 24, fontWeight: 700, margin: "0 0 12px" }}>Your cart is empty</h2>
      <p style={{ color: COLORS.textMuted, marginBottom: 28 }}>Discover our handcrafted carpet collection</p>
      <button onClick={() => setPage("shop")} style={{ background: COLORS.gold, color: COLORS.white, border: "none", borderRadius: 8, padding: "14px 32px", fontSize: 16, fontWeight: 600, cursor: "pointer" }}>
        Browse Carpets
      </button>
    </div>
  );

  return (
    <div style={{ padding: "40px", background: COLORS.cream, minHeight: "80vh" }}>
      <h1 style={{ color: COLORS.dark, fontSize: 28, fontWeight: 700, margin: "0 0 32px" }}>Shopping Cart ({cart.length} items)</h1>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 28, alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {cart.map(item => (
            <div key={item.id} style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20, display: "flex", gap: 20, alignItems: "center" }}>
              <div style={{ width: 90, height: 90, background: COLORS.cream, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, flexShrink: 0 }}>🪞</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, color: COLORS.dark, fontSize: 16, marginBottom: 4 }}>{item.name}</div>
                <div style={{ fontSize: 13, color: COLORS.textMuted, marginBottom: 10 }}>{item.material} · {item.size}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
                  <div style={{ display: "flex", alignItems: "center", border: `1px solid ${COLORS.border}`, borderRadius: 6, overflow: "hidden" }}>
                    <button onClick={() => updateQty(item.id, item.qty-1)} style={{ width: 34, height: 34, background: COLORS.cream, border: "none", fontSize: 16, cursor: "pointer" }}>−</button>
                    <span style={{ width: 42, textAlign: "center", fontSize: 15, fontWeight: 600, color: COLORS.dark }}>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty+1)} style={{ width: 34, height: 34, background: COLORS.cream, border: "none", fontSize: 16, cursor: "pointer" }}>+</button>
                  </div>
                  <span style={{ fontWeight: 700, color: COLORS.brown, fontSize: 17 }}>{formatPrice(item.discount * item.qty)}</span>
                  <button onClick={() => updateQty(item.id, 0)} style={{ background: "none", border: "none", color: COLORS.error, cursor: "pointer", fontSize: 13, fontWeight: 500 }}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 16, padding: 28, position: "sticky", top: 24 }}>
          <h3 style={{ color: COLORS.dark, fontSize: 18, fontWeight: 700, margin: "0 0 24px" }}>Order Summary</h3>
          <div style={{ marginBottom: 20 }}>
            <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
              <input value={coupon} onChange={e => setCoupon(e.target.value)} placeholder="Coupon code"
                style={{ flex: 1, padding: "10px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 14 }} />
              <button onClick={applyCoupon} style={{ background: COLORS.brown, color: COLORS.white, border: "none", borderRadius: 8, padding: "10px 16px", fontWeight: 600, cursor: "pointer", fontSize: 13 }}>Apply</button>
            </div>
            {couponMsg && <div style={{ fontSize: 13, color: discount > 0 ? COLORS.success : COLORS.error }}>{couponMsg}</div>}
          </div>
          <div style={{ borderTop: `1px solid ${COLORS.border}`, paddingTop: 18 }}>
            {[["Subtotal", formatPrice(subtotal)],["Discount", discount > 0 ? `-${formatPrice(discAmt)}` : "—"],["Shipping", shipping === 0 ? "Free" : formatPrice(shipping)]].map(([l,v]) => (
              <div key={l} style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, fontSize: 14, color: COLORS.textMuted }}>
                <span>{l}</span><span style={{ color: l==="Discount"&&discount>0?COLORS.success:COLORS.text, fontWeight: l==="Discount"&&discount>0?600:400 }}>{v}</span>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 700, color: COLORS.dark, padding: "16px 0 0", borderTop: `1px solid ${COLORS.border}` }}>
              <span>Total</span><span style={{ color: COLORS.brown }}>{formatPrice(total)}</span>
            </div>
          </div>
          <button onClick={() => setPage("checkout")} style={{ width: "100%", marginTop: 20, background: COLORS.gold, color: COLORS.white, border: "none", borderRadius: 10, padding: "15px", fontSize: 16, fontWeight: 700, cursor: "pointer" }}>
            Proceed to Checkout →
          </button>
          <div style={{ textAlign: "center", marginTop: 14, fontSize: 12, color: COLORS.textMuted }}>🔒 Secure checkout · Free returns</div>
        </div>
      </div>
    </div>
  );
}

// ─── CHECKOUT PAGE ────────────────────────────────────────────────
function CheckoutPage({ cart, setCart, setPage }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name:"", email:"", phone:"", address:"", city:"", state:"", pin:"", payment:"cod" });
  const [ordered, setOrdered] = useState(false);
  const total = cart.reduce((s, i) => s + i.discount * i.qty, 0);

  function placeOrder() {
    setOrdered(true);
    setCart([]);
  }

  const inp = (f,l,t="text") => (
    <div>
      <label style={{ display: "block", fontSize: 13, color: COLORS.textMuted, marginBottom: 5 }}>{l}</label>
      <input type={t} value={form[f]} onChange={e => setForm(p => ({...p, [f]: e.target.value}))} placeholder={l}
        style={{ width: "100%", padding: "11px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 14, boxSizing: "border-box" }} />
    </div>
  );

  if (ordered) return (
    <div style={{ textAlign: "center", padding: "80px 40px", background: COLORS.cream, minHeight: "70vh" }}>
      <div style={{ width: 80, height: 80, background: "#D4EDDA", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, margin: "0 auto 24px" }}>✓</div>
      <h2 style={{ color: COLORS.dark, fontSize: 28, fontWeight: 700, margin: "0 0 12px" }}>Order Confirmed!</h2>
      <p style={{ color: COLORS.textMuted, fontSize: 16, marginBottom: 8 }}>Order #MC-{Math.floor(Math.random()*9000+1000)} has been placed successfully.</p>
      <p style={{ color: COLORS.textMuted, fontSize: 15, marginBottom: 32 }}>You'll receive a confirmation email and SMS shortly. Estimated delivery: 5–10 business days.</p>
      <button onClick={() => setPage("home")} style={{ background: COLORS.gold, color: COLORS.white, border: "none", borderRadius: 8, padding: "14px 32px", fontSize: 16, fontWeight: 600, cursor: "pointer" }}>
        Continue Shopping
      </button>
    </div>
  );

  return (
    <div style={{ padding: "40px", background: COLORS.cream, minHeight: "80vh" }}>
      <h1 style={{ color: COLORS.dark, fontSize: 26, fontWeight: 700, margin: "0 0 32px" }}>Checkout</h1>

      {/* Steps */}
      <div style={{ display: "flex", gap: 0, marginBottom: 36 }}>
        {["Shipping","Payment","Review"].map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: step > i+1 ? COLORS.success : step === i+1 ? COLORS.gold : COLORS.border, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.white, fontSize: 13, fontWeight: 700 }}>
                {step > i+1 ? "✓" : i+1}
              </div>
              <span style={{ fontSize: 14, fontWeight: step === i+1 ? 600 : 400, color: step === i+1 ? COLORS.dark : COLORS.textMuted }}>{s}</span>
            </div>
            {i < 2 && <div style={{ width: 40, height: 1, background: COLORS.border, margin: "0 12px" }} />}
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 28, alignItems: "start" }}>
        <div style={{ background: COLORS.white, borderRadius: 16, border: `1px solid ${COLORS.border}`, padding: 32 }}>
          {step === 1 && (
            <div>
              <h3 style={{ margin: "0 0 24px", color: COLORS.dark }}>Shipping Information</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {inp("name","Full Name")} {inp("email","Email","email")}
                {inp("phone","Phone Number","tel")} {inp("address","Street Address")}
                {inp("city","City")} {inp("state","State")}
                {inp("pin","PIN Code")}
              </div>
              <button onClick={() => setStep(2)} style={{ marginTop: 24, background: COLORS.gold, color: COLORS.white, border: "none", borderRadius: 8, padding: "13px 28px", fontSize: 15, fontWeight: 600, cursor: "pointer" }}>
                Continue to Payment →
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 style={{ margin: "0 0 24px", color: COLORS.dark }}>Payment Method</h3>
              {[["cod","Cash on Delivery","Pay when your carpet arrives"],["upi","UPI / Net Banking","Google Pay, PhonePe, BHIM"],["card","Credit / Debit Card","Visa, Mastercard, RuPay"],["razorpay","Razorpay","All digital payment methods"]].map(([v,l,d]) => (
                <div key={v} onClick={() => setForm(p => ({...p, payment:v}))}
                  style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 18px", borderRadius: 10, border: `2px solid ${form.payment===v?COLORS.gold:COLORS.border}`, marginBottom: 12, cursor: "pointer", background: form.payment===v?COLORS.goldLight+"40":"" }}>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${form.payment===v?COLORS.gold:COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {form.payment===v && <div style={{ width: 10, height: 10, borderRadius: "50%", background: COLORS.gold }} />}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: COLORS.dark, fontSize: 14 }}>{l}</div>
                    <div style={{ color: COLORS.textMuted, fontSize: 12 }}>{d}</div>
                  </div>
                </div>
              ))}
              <div style={{ display: "flex", gap: 12 }}>
                <button onClick={() => setStep(1)} style={{ background: "none", border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "12px 22px", fontSize: 14, cursor: "pointer", color: COLORS.textMuted }}>← Back</button>
                <button onClick={() => setStep(3)} style={{ background: COLORS.gold, color: COLORS.white, border: "none", borderRadius: 8, padding: "12px 22px", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Review Order →</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 style={{ margin: "0 0 20px", color: COLORS.dark }}>Order Review</h3>
              {cart.map(item => (
                <div key={item.id} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: `1px solid ${COLORS.border}`, fontSize: 14, color: COLORS.text }}>
                  <span>{item.name} × {item.qty}</span>
                  <span style={{ fontWeight: 600 }}>{formatPrice(item.discount * item.qty)}</span>
                </div>
              ))}
              <div style={{ padding: "16px 0 0", display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 700, color: COLORS.dark }}>
                <span>Total</span><span style={{ color: COLORS.brown }}>{formatPrice(total)}</span>
              </div>
              <div style={{ marginTop: 20, background: COLORS.cream, borderRadius: 10, padding: 16, fontSize: 13, color: COLORS.textMuted }}>
                <div><strong>Shipping to:</strong> {form.name || "—"}</div>
                <div>{form.address}, {form.city} {form.pin}</div>
                <div style={{ marginTop: 6 }}><strong>Payment:</strong> {form.payment.toUpperCase()}</div>
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                <button onClick={() => setStep(2)} style={{ background: "none", border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "12px 22px", fontSize: 14, cursor: "pointer", color: COLORS.textMuted }}>← Back</button>
                <button onClick={placeOrder} style={{ flex: 1, background: COLORS.gold, color: COLORS.white, border: "none", borderRadius: 8, padding: "14px", fontSize: 16, fontWeight: 700, cursor: "pointer" }}>
                  Place Order
                </button>
              </div>
            </div>
          )}
        </div>

        <div style={{ background: COLORS.white, borderRadius: 16, border: `1px solid ${COLORS.border}`, padding: 24 }}>
          <div style={{ fontWeight: 700, color: COLORS.dark, marginBottom: 16 }}>Cart ({cart.length})</div>
          {cart.map(i => (
            <div key={i.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 10, color: COLORS.text }}>
              <span style={{ flex: 1, marginRight: 8, color: COLORS.dark }}>{i.name} ×{i.qty}</span>
              <span style={{ fontWeight: 600 }}>{formatPrice(i.discount*i.qty)}</span>
            </div>
          ))}
          <div style={{ borderTop: `1px solid ${COLORS.border}`, paddingTop: 14, marginTop: 8, display: "flex", justifyContent: "space-between", fontWeight: 700, color: COLORS.dark }}>
            <span>Total</span><span style={{ color: COLORS.brown }}>{formatPrice(total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ACCOUNT PAGE ─────────────────────────────────────────────────
function AccountPage({ wishlist, products }) {
  const [tab, setTab] = useState("profile");
  const wishedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div style={{ padding: "40px", background: COLORS.cream, minHeight: "80vh" }}>
      <h1 style={{ color: COLORS.dark, fontSize: 26, fontWeight: 700, margin: "0 0 28px" }}>My Account</h1>
      <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 24 }}>
        <div style={{ background: COLORS.white, borderRadius: 16, border: `1px solid ${COLORS.border}`, padding: 20, height: "fit-content" }}>
          <div style={{ textAlign: "center", marginBottom: 20, paddingBottom: 20, borderBottom: `1px solid ${COLORS.border}` }}>
            <div style={{ width: 60, height: 60, borderRadius: "50%", background: COLORS.goldLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 700, color: COLORS.goldDark, margin: "0 auto 12px" }}>A</div>
            <div style={{ fontWeight: 600, color: COLORS.dark }}>Aarav Mehta</div>
            <div style={{ fontSize: 13, color: COLORS.textMuted }}>aarav@email.com</div>
          </div>
          {[["profile","👤 Profile"],["orders","📦 Orders"],["wishlist","❤️ Wishlist"],["addresses","📍 Addresses"]].map(([k,l]) => (
            <div key={k} onClick={() => setTab(k)}
              style={{ padding: "10px 12px", borderRadius: 8, cursor: "pointer", fontSize: 14, color: tab===k?COLORS.gold:COLORS.text, background: tab===k?COLORS.goldLight:"transparent", fontWeight: tab===k?600:400, marginBottom: 4 }}>
              {l}
            </div>
          ))}
        </div>

        <div style={{ background: COLORS.white, borderRadius: 16, border: `1px solid ${COLORS.border}`, padding: 32 }}>
          {tab === "profile" && (
            <div>
              <h3 style={{ margin: "0 0 24px", color: COLORS.dark }}>Profile Details</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
                {[["Full Name","Aarav Mehta"],["Email","aarav@email.com"],["Phone","+91 98765 43210"],["Member Since","January 2024"]].map(([l,v]) => (
                  <div key={l} style={{ background: COLORS.cream, borderRadius: 10, padding: "14px 18px" }}>
                    <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 4 }}>{l}</div>
                    <div style={{ fontWeight: 600, color: COLORS.dark, fontSize: 14 }}>{v}</div>
                  </div>
                ))}
              </div>
              <button style={{ background: COLORS.gold, color: COLORS.white, border: "none", borderRadius: 8, padding: "11px 22px", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Edit Profile</button>
            </div>
          )}

          {tab === "orders" && (
            <div>
              <h3 style={{ margin: "0 0 20px", color: COLORS.dark }}>Order History</h3>
              {[{ id:"#MC-2891", name:"Royal Persian Heritage", date:"12 Jun 2026", amount:38000, status:"Delivered" },
                { id:"#MC-2845", name:"Sahara Prayer Rug", date:"02 May 2026", amount:7200, status:"Delivered" }].map(o => (
                <div key={o.id} style={{ border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20, marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontWeight: 600, color: COLORS.dark, marginBottom: 4 }}>{o.name}</div>
                    <div style={{ fontSize: 13, color: COLORS.textMuted }}>{o.id} · {o.date}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontWeight: 700, color: COLORS.brown, fontSize: 16 }}>{formatPrice(o.amount)}</div>
                    <Badge type="green">{o.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "wishlist" && (
            <div>
              <h3 style={{ margin: "0 0 20px", color: COLORS.dark }}>My Wishlist ({wishedProducts.length})</h3>
              {wishedProducts.length === 0 ? (
                <div style={{ textAlign: "center", padding: 40, color: COLORS.textMuted }}>
                  <div style={{ fontSize: 40, marginBottom: 12 }}>🤍</div>
                  <div>No items in your wishlist yet</div>
                </div>
              ) : (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 16 }}>
                  {wishedProducts.map(p => (
                    <div key={p.id} style={{ background: COLORS.cream, borderRadius: 10, padding: 16, border: `1px solid ${COLORS.border}` }}>
                      <div style={{ fontSize: 32, textAlign: "center", marginBottom: 10 }}>🪞</div>
                      <div style={{ fontWeight: 600, color: COLORS.dark, fontSize: 13, marginBottom: 4 }}>{p.name}</div>
                      <div style={{ color: COLORS.brown, fontWeight: 700, fontSize: 15 }}>{formatPrice(p.discount)}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "addresses" && (
            <div>
              <h3 style={{ margin: "0 0 20px", color: COLORS.dark }}>Saved Addresses</h3>
              <div style={{ border: `1px solid ${COLORS.gold}`, borderRadius: 12, padding: 20, marginBottom: 16 }}>
                <Badge type="gold">Home</Badge>
                <div style={{ marginTop: 12, color: COLORS.dark, fontSize: 14, lineHeight: 1.6 }}>
                  Aarav Mehta<br />42, Lajpat Nagar III<br />New Delhi – 110024<br />+91 98765 43210
                </div>
              </div>
              <button style={{ background: "none", border: `1px dashed ${COLORS.border}`, borderRadius: 12, padding: "16px 20px", width: "100%", color: COLORS.textMuted, cursor: "pointer", fontSize: 14 }}>
                + Add New Address
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── ADMIN DASHBOARD ──────────────────────────────────────────────
function AdminDashboard({ products, setProducts }) {
  const [tab, setTab] = useState("dashboard");
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);
  const [adminForm, setAdminForm] = useState({ user:"", pass:"" });
  const [addingProduct, setAddingProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({ name:"", category:CATEGORIES[0], material:"", size:"", price:"", discount:"", stock:"", description:"", featured: false });
  const [orders, setOrders] = useState(ADMIN_ORDERS);

  const STATUS_COLORS = { Delivered:"green", Shipped:"blue", Processing:"gold", Pending:"gray" };

  if (!adminLoggedIn) return (
    <div style={{ minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", background: COLORS.dark }}>
      <div style={{ background: COLORS.white, borderRadius: 20, padding: 48, width: 380, boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>🔐</div>
          <h2 style={{ color: COLORS.dark, fontSize: 22, fontWeight: 700, margin: "0 0 6px" }}>Admin Portal</h2>
          <div style={{ color: COLORS.textMuted, fontSize: 14 }}>MashaCarpet.com</div>
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 13, color: COLORS.textMuted, marginBottom: 6 }}>Username</label>
          <input value={adminForm.user} onChange={e => setAdminForm(p => ({...p, user:e.target.value}))} placeholder="admin"
            style={{ width: "100%", padding: "12px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 14, boxSizing: "border-box" }} />
        </div>
        <div style={{ marginBottom: 24 }}>
          <label style={{ display: "block", fontSize: 13, color: COLORS.textMuted, marginBottom: 6 }}>Password</label>
          <input type="password" value={adminForm.pass} onChange={e => setAdminForm(p => ({...p, pass:e.target.value}))} placeholder="••••••••"
            style={{ width: "100%", padding: "12px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 14, boxSizing: "border-box" }} />
        </div>
        <button onClick={() => setAdminLoggedIn(true)}
          style={{ width: "100%", background: COLORS.brown, color: COLORS.white, border: "none", borderRadius: 8, padding: "14px", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
          Log In
        </button>
        <div style={{ textAlign: "center", marginTop: 12, fontSize: 12, color: COLORS.textMuted }}>Demo: any credentials work</div>
      </div>
    </div>
  );

  const stats = [
    { label: "Total Revenue", value: "₹18.4L", icon: "💰", change: "+12%" },
    { label: "Total Orders", value: "2,891", icon: "📦", change: "+8%" },
    { label: "Total Products", value: products.length, icon: "🪞", change: "" },
    { label: "Customers", value: "1,247", icon: "👥", change: "+15%" },
  ];

  function addProduct() {
    if (!newProduct.name) return;
    setProducts(prev => [...prev, { id: prev.length + 1, ...newProduct, price: +newProduct.price||0, discount: +newProduct.discount||+newProduct.price||0, stock: +newProduct.stock||0, rating: 0, reviews: 0, new: true, bestseller: false, sku: "MC-NEW" }]);
    setAddingProduct(false);
    setNewProduct({ name:"", category:CATEGORIES[0], material:"", size:"", price:"", discount:"", stock:"", description:"", featured: false });
  }

  const TABS = [["dashboard","📊 Dashboard"],["products","🪞 Products"],["orders","📦 Orders"],["customers","👥 Customers"],["settings","⚙️ Settings"]];

  return (
    <div style={{ display: "flex", minHeight: "80vh" }}>
      {/* Sidebar */}
      <div style={{ width: 220, background: COLORS.dark, padding: "24px 0", flexShrink: 0 }}>
        <div style={{ padding: "0 20px 24px", borderBottom: `1px solid rgba(255,255,255,0.1)`, marginBottom: 16 }}>
          <div style={{ color: COLORS.gold, fontWeight: 700, fontSize: 16 }}>Masha Carpet</div>
          <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, marginTop: 2 }}>Admin Panel</div>
        </div>
        {TABS.map(([k,l]) => (
          <div key={k} onClick={() => setTab(k)}
            style={{ padding: "12px 20px", cursor: "pointer", fontSize: 14, color: tab===k?COLORS.gold:"rgba(255,255,255,0.65)", background: tab===k?"rgba(201,168,76,0.1)":"transparent", borderLeft: `3px solid ${tab===k?COLORS.gold:"transparent"}`, marginBottom: 2 }}>
            {l}
          </div>
        ))}
        <div onClick={() => setAdminLoggedIn(false)} style={{ padding: "12px 20px", cursor: "pointer", fontSize: 14, color: "rgba(255,255,255,0.4)", marginTop: 20 }}>
          🚪 Log Out
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, background: "#F5F5F0", padding: 32, overflowY: "auto" }}>
        {tab === "dashboard" && (
          <div>
            <h2 style={{ color: COLORS.dark, margin: "0 0 28px", fontSize: 22, fontWeight: 700 }}>Dashboard Overview</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 32 }}>
              {stats.map(s => (
                <div key={s.label} style={{ background: COLORS.white, borderRadius: 12, padding: "20px 22px", border: `1px solid ${COLORS.border}` }}>
                  <div style={{ fontSize: 28, marginBottom: 12 }}>{s.icon}</div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.dark }}>{s.value}</div>
                  <div style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 4 }}>{s.label}</div>
                  {s.change && <div style={{ fontSize: 12, color: COLORS.success, marginTop: 6, fontWeight: 600 }}>{s.change} this month</div>}
                </div>
              ))}
            </div>
            <div style={{ background: COLORS.white, borderRadius: 12, padding: 24, border: `1px solid ${COLORS.border}` }}>
              <h3 style={{ margin: "0 0 20px", color: COLORS.dark, fontSize: 16, fontWeight: 600 }}>Recent Orders</h3>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                    {["Order ID","Customer","Product","Date","Amount","Status"].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "8px 12px", color: COLORS.textMuted, fontWeight: 600, fontSize: 12, textTransform: "uppercase" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o.id} style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                      <td style={{ padding: "12px", color: COLORS.gold, fontWeight: 600 }}>{o.id}</td>
                      <td style={{ padding: "12px", color: COLORS.dark }}>{o.customer}</td>
                      <td style={{ padding: "12px", color: COLORS.text }}>{o.product}</td>
                      <td style={{ padding: "12px", color: COLORS.textMuted }}>{o.date}</td>
                      <td style={{ padding: "12px", fontWeight: 600, color: COLORS.brown }}>{formatPrice(o.amount)}</td>
                      <td style={{ padding: "12px" }}><Badge type={STATUS_COLORS[o.status]||"gray"}>{o.status}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "products" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h2 style={{ color: COLORS.dark, margin: 0, fontSize: 22, fontWeight: 700 }}>Products ({products.length})</h2>
              <button onClick={() => setAddingProduct(true)}
                style={{ background: COLORS.gold, color: COLORS.white, border: "none", borderRadius: 8, padding: "11px 20px", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>
                + Add Product
              </button>
            </div>

            {addingProduct && (
              <div style={{ background: COLORS.white, borderRadius: 14, border: `1px solid ${COLORS.border}`, padding: 28, marginBottom: 24 }}>
                <h3 style={{ margin: "0 0 20px", color: COLORS.dark }}>Add New Carpet</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  {[["name","Carpet Name"],["material","Material"],["size","Size (e.g. 6x9 ft)"],["price","Price (₹)"],["discount","Discount Price (₹)"],["stock","Stock Quantity"]].map(([f,l]) => (
                    <div key={f}>
                      <label style={{ display: "block", fontSize: 13, color: COLORS.textMuted, marginBottom: 5 }}>{l}</label>
                      <input value={newProduct[f]} onChange={e => setNewProduct(p => ({...p, [f]:e.target.value}))}
                        style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 14, boxSizing: "border-box" }} />
                    </div>
                  ))}
                  <div>
                    <label style={{ display: "block", fontSize: 13, color: COLORS.textMuted, marginBottom: 5 }}>Category</label>
                    <select value={newProduct.category} onChange={e => setNewProduct(p => ({...p, category:e.target.value}))}
                      style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 14 }}>
                      {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, paddingTop: 20 }}>
                    <input type="checkbox" checked={newProduct.featured} onChange={e => setNewProduct(p => ({...p, featured:e.target.checked}))} id="feat" />
                    <label htmlFor="feat" style={{ fontSize: 14, color: COLORS.text }}>Featured Product</label>
                  </div>
                </div>
                <div style={{ marginTop: 16 }}>
                  <label style={{ display: "block", fontSize: 13, color: COLORS.textMuted, marginBottom: 5 }}>Description</label>
                  <textarea value={newProduct.description} onChange={e => setNewProduct(p => ({...p, description:e.target.value}))} rows={3}
                    style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 14, boxSizing: "border-box", resize: "vertical" }} />
                </div>
                <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                  <button onClick={addProduct} style={{ background: COLORS.gold, color: COLORS.white, border: "none", borderRadius: 8, padding: "12px 24px", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>Publish</button>
                  <button onClick={() => setAddingProduct(false)} style={{ background: "none", border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "12px 24px", fontSize: 14, cursor: "pointer" }}>Cancel</button>
                </div>
              </div>
            )}

            <div style={{ background: COLORS.white, borderRadius: 12, border: `1px solid ${COLORS.border}`, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                <thead style={{ background: COLORS.cream }}>
                  <tr>
                    {["Product","Category","Price","Stock","Status","Actions"].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "12px 16px", color: COLORS.textMuted, fontWeight: 600, fontSize: 12, textTransform: "uppercase" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p.id} style={{ borderTop: `1px solid ${COLORS.border}` }}>
                      <td style={{ padding: "12px 16px" }}>
                        <div style={{ fontWeight: 600, color: COLORS.dark }}>{p.name}</div>
                        <div style={{ fontSize: 12, color: COLORS.textMuted }}>{p.material} · {p.size}</div>
                      </td>
                      <td style={{ padding: "12px 16px", color: COLORS.textMuted, fontSize: 13 }}>{p.category}</td>
                      <td style={{ padding: "12px 16px" }}>
                        <div style={{ fontWeight: 600, color: COLORS.brown }}>{formatPrice(p.discount)}</div>
                        {p.discount < p.price && <div style={{ fontSize: 11, color: COLORS.textMuted, textDecoration: "line-through" }}>{formatPrice(p.price)}</div>}
                      </td>
                      <td style={{ padding: "12px 16px" }}>
                        <span style={{ color: p.stock < 5 ? COLORS.error : COLORS.success, fontWeight: 600 }}>{p.stock}</span>
                      </td>
                      <td style={{ padding: "12px 16px" }}>
                        <Badge type={p.featured?"gold":"gray"}>{p.featured?"Featured":"Active"}</Badge>
                      </td>
                      <td style={{ padding: "12px 16px" }}>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button style={{ background: COLORS.cream, border: "none", borderRadius: 6, padding: "6px 12px", fontSize: 12, cursor: "pointer", color: COLORS.dark }}>Edit</button>
                          <button onClick={() => setProducts(prev => prev.filter(pr => pr.id !== p.id))}
                            style={{ background: "#FEE2E2", border: "none", borderRadius: 6, padding: "6px 12px", fontSize: 12, cursor: "pointer", color: COLORS.error }}>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "orders" && (
          <div>
            <h2 style={{ color: COLORS.dark, margin: "0 0 24px", fontSize: 22, fontWeight: 700 }}>Order Management</h2>
            <div style={{ background: COLORS.white, borderRadius: 12, border: `1px solid ${COLORS.border}`, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                <thead style={{ background: COLORS.cream }}>
                  <tr>
                    {["Order ID","Customer","Product","Date","Amount","Status","Action"].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "12px 16px", color: COLORS.textMuted, fontWeight: 600, fontSize: 12, textTransform: "uppercase" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o.id} style={{ borderTop: `1px solid ${COLORS.border}` }}>
                      <td style={{ padding: "12px 16px", color: COLORS.gold, fontWeight: 600 }}>{o.id}</td>
                      <td style={{ padding: "12px 16px", color: COLORS.dark, fontWeight: 500 }}>{o.customer}</td>
                      <td style={{ padding: "12px 16px", color: COLORS.text }}>{o.product}</td>
                      <td style={{ padding: "12px 16px", color: COLORS.textMuted }}>{o.date}</td>
                      <td style={{ padding: "12px 16px", fontWeight: 600, color: COLORS.brown }}>{formatPrice(o.amount)}</td>
                      <td style={{ padding: "12px 16px" }}><Badge type={STATUS_COLORS[o.status]||"gray"}>{o.status}</Badge></td>
                      <td style={{ padding: "12px 16px" }}>
                        <select value={o.status} onChange={e => setOrders(prev => prev.map(ord => ord.id===o.id?{...ord,status:e.target.value}:ord))}
                          style={{ padding: "5px 10px", borderRadius: 6, border: `1px solid ${COLORS.border}`, fontSize: 12, cursor: "pointer" }}>
                          {["Pending","Processing","Shipped","Delivered"].map(s => <option key={s}>{s}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "customers" && (
          <div>
            <h2 style={{ color: COLORS.dark, margin: "0 0 24px", fontSize: 22, fontWeight: 700 }}>Customers</h2>
            <div style={{ display: "grid", gap: 16 }}>
              {[{ name:"Priya Sharma", email:"priya@gmail.com", city:"Mumbai", orders:3, spent:62000 },
                { name:"Ahmed Al-Rashid", email:"ahmed@mail.com", city:"Dubai", orders:2, spent:87500 },
                { name:"Rahul Gupta", email:"rahul@email.com", city:"Delhi", orders:1, spent:18000 },
                { name:"Fatima Khan", email:"fatima@mail.com", city:"Jaipur", orders:4, spent:42000 }].map(c => (
                <div key={c.email} style={{ background: COLORS.white, borderRadius: 12, border: `1px solid ${COLORS.border}`, padding: "18px 22px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 44, height: 44, borderRadius: "50%", background: COLORS.goldLight, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: COLORS.goldDark, fontSize: 16 }}>
                      {c.name[0]}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, color: COLORS.dark }}>{c.name}</div>
                      <div style={{ fontSize: 13, color: COLORS.textMuted }}>{c.email} · {c.city}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontWeight: 700, color: COLORS.dark }}>{c.orders}</div>
                      <div style={{ fontSize: 12, color: COLORS.textMuted }}>Orders</div>
                    </div>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontWeight: 700, color: COLORS.brown }}>{formatPrice(c.spent)}</div>
                      <div style={{ fontSize: 12, color: COLORS.textMuted }}>Total Spent</div>
                    </div>
                    <button style={{ background: COLORS.cream, border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, cursor: "pointer", color: COLORS.dark }}>View</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "settings" && (
          <div>
            <h2 style={{ color: COLORS.dark, margin: "0 0 24px", fontSize: 22, fontWeight: 700 }}>Website Settings</h2>
            <div style={{ display: "grid", gap: 20 }}>
              {[{ title:"Store Information", fields:[["Store Name","Masha Carpet"],["Email","info@mashacarpet.com"],["Phone","+91 98765 43210"],["Address","42, Carpet Lane, Jaipur, Rajasthan 302001"]] },
                { title:"Social Media", fields:[["Instagram","@mashacarpet"],["Facebook","MashaCarpetOfficial"],["WhatsApp","+91 98765 43210"]] }].map(sec => (
                <div key={sec.title} style={{ background: COLORS.white, borderRadius: 14, border: `1px solid ${COLORS.border}`, padding: 28 }}>
                  <h3 style={{ margin: "0 0 20px", color: COLORS.dark, fontSize: 16, fontWeight: 600 }}>{sec.title}</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    {sec.fields.map(([l,v]) => (
                      <div key={l}>
                        <label style={{ display: "block", fontSize: 13, color: COLORS.textMuted, marginBottom: 5 }}>{l}</label>
                        <input defaultValue={v} style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 14, boxSizing: "border-box" }} />
                      </div>
                    ))}
                  </div>
                  <button style={{ marginTop: 16, background: COLORS.gold, color: COLORS.white, border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>Save Changes</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────
export default function MashaCarpet() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [products, setProducts] = useState(PRODUCTS);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartToast, setCartToast] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  function addToCart(product) {
    setCart(c => {
      const existing = c.find(i => i.id === product.id);
      if (existing) return c.map(i => i.id === product.id ? {...i, qty: i.qty + (product.qty||1)} : i);
      return [...c, {...product, qty: product.qty||1}];
    });
    setCartToast(product.name);
    setTimeout(() => setCartToast(""), 2500);
  }

  function toggleWishlist(id) {
    setWishlist(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id]);
  }

  function viewProduct(product) {
    setSelectedProduct(product);
    setPage("product");
    window.scrollTo(0, 0);
  }

  const NAV = [["home","Home"],["shop","Shop"],["about","About"],["contact","Contact"]];

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: COLORS.cream, minHeight: "100vh", color: COLORS.text }}>
      {/* Toast */}
      {cartToast && (
        <div style={{ position: "fixed", bottom: 24, right: 24, background: COLORS.dark, color: COLORS.white, padding: "14px 22px", borderRadius: 10, zIndex: 999, fontSize: 14, boxShadow: "0 4px 20px rgba(0,0,0,0.2)", display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ color: COLORS.gold }}>✓</span> Added to cart: {cartToast}
        </div>
      )}

      {/* WhatsApp Button */}
      <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer"
        style={{ position: "fixed", bottom: 24, left: 24, width: 52, height: 52, background: "#25D366", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, zIndex: 998, textDecoration: "none", boxShadow: "0 4px 16px rgba(37,211,102,0.4)" }}>
        💬
      </a>

      {/* Header */}
      <header style={{ background: COLORS.white, borderBottom: `1px solid ${COLORS.border}`, position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px", display: "flex", alignItems: "center", height: 70, gap: 32 }}>
          <div style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }} onClick={() => setPage("home")}>
            <div style={{ width: 38, height: 38, background: COLORS.brown, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🪞</div>
            <div>
              <div style={{ fontWeight: 800, color: COLORS.dark, fontSize: 17, lineHeight: 1.1 }}>MASHA</div>
              <div style={{ fontWeight: 400, color: COLORS.gold, fontSize: 11, letterSpacing: 2, textTransform: "uppercase" }}>CARPET</div>
            </div>
          </div>

          <nav style={{ display: "flex", gap: 4, flex: 1 }}>
            {NAV.map(([k,l]) => (
              <button key={k} onClick={() => setPage(k)}
                style={{ background: "none", border: "none", padding: "8px 14px", fontSize: 14, color: page===k?COLORS.gold:COLORS.text, fontWeight: page===k?600:400, cursor: "pointer", borderRadius: 6 }}>
                {l}
              </button>
            ))}
          </nav>

          <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
            <button onClick={() => setPage("account")} style={{ background: "none", border: "none", padding: "8px 12px", fontSize: 14, color: COLORS.textMuted, cursor: "pointer", borderRadius: 6 }}>
              👤 Account
            </button>
            <button onClick={() => setPage("wishlist")} style={{ background: "none", border: "none", padding: "8px 12px", fontSize: 14, color: COLORS.textMuted, cursor: "pointer", borderRadius: 6, position: "relative" }}>
              🤍 {wishlist.length > 0 && <span style={{ position: "absolute", top: 4, right: 8, background: COLORS.gold, color: COLORS.white, fontSize: 10, width: 16, height: 16, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>{wishlist.length}</span>}
            </button>
            <button onClick={() => setPage("cart")}
              style={{ background: COLORS.brown, color: COLORS.white, border: "none", borderRadius: 8, padding: "9px 18px", fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, position: "relative" }}>
              🛒 Cart
              {cart.length > 0 && <span style={{ background: COLORS.gold, color: COLORS.white, fontSize: 11, width: 20, height: 20, borderRadius: "50%", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>{cart.reduce((s,i) => s+i.qty, 0)}</span>}
            </button>
            <button onClick={() => setPage("admin")}
              style={{ background: COLORS.cream, border: `1px solid ${COLORS.border}`, color: COLORS.textMuted, borderRadius: 8, padding: "9px 14px", fontSize: 13, cursor: "pointer" }}>
              Admin
            </button>
          </div>
        </div>
      </header>

      {/* Pages */}
      <main>
        {page === "home" && <HomePage products={products} onView={viewProduct} onAddCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} setPage={setPage} />}
        {page === "shop" && <ShopPage products={products} onView={viewProduct} onAddCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} />}
        {page === "product" && selectedProduct && <ProductDetail product={selectedProduct} onAddCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} products={products} onView={viewProduct} setPage={setPage} />}
        {page === "cart" && <CartPage cart={cart} setCart={setCart} setPage={setPage} />}
        {page === "checkout" && <CheckoutPage cart={cart} setCart={setCart} setPage={setPage} />}
        {page === "account" && <AccountPage wishlist={wishlist} products={products} />}
        {page === "wishlist" && <AccountPage wishlist={wishlist} products={products} />}
        {page === "admin" && <AdminDashboard products={products} setProducts={setProducts} />}
        {page === "about" && (
          <div style={{ padding: "60px 40px", background: COLORS.cream, maxWidth: 800, margin: "0 auto" }}>
            <h1 style={{ color: COLORS.dark, fontSize: 36, fontWeight: 700, marginBottom: 20 }}>About Masha Carpet</h1>
            <p style={{ fontSize: 17, lineHeight: 1.9, color: COLORS.text, marginBottom: 20 }}>Founded in 2006, Masha Carpet has spent nearly two decades building relationships with master weavers across Persia, Kashmir, Turkey, and Central Asia. Every carpet in our collection is personally sourced and inspected by our team.</p>
            <p style={{ fontSize: 17, lineHeight: 1.9, color: COLORS.text, marginBottom: 32 }}>We believe a great carpet is not a purchase — it is an inheritance. Our clients return for second and third carpets, and their children return after them.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
              {[["2006","Founded"],["500+","Carpet Designs"],["50,000+","Happy Homes"]].map(([n,l]) => (
                <div key={l} style={{ background: COLORS.white, borderRadius: 12, padding: 24, textAlign: "center", border: `1px solid ${COLORS.border}` }}>
                  <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.gold }}>{n}</div>
                  <div style={{ color: COLORS.textMuted, marginTop: 6 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        )}
        {page === "contact" && (
          <div style={{ padding: "60px 40px", background: COLORS.cream }}>
            <div style={{ maxWidth: 600, margin: "0 auto" }}>
              <h1 style={{ color: COLORS.dark, fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Contact Us</h1>
              <p style={{ color: COLORS.textMuted, marginBottom: 36 }}>We'd love to help you find the perfect carpet.</p>
              <div style={{ background: COLORS.white, borderRadius: 16, padding: 36, border: `1px solid ${COLORS.border}` }}>
                {[["name","Your Name"],["email","Email Address"],["phone","Phone Number"]].map(([f,l]) => (
                  <div key={f} style={{ marginBottom: 18 }}>
                    <label style={{ display: "block", fontSize: 13, color: COLORS.textMuted, marginBottom: 6 }}>{l}</label>
                    <input placeholder={l} style={{ width: "100%", padding: "12px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 14, boxSizing: "border-box" }} />
                  </div>
                ))}
                <div style={{ marginBottom: 22 }}>
                  <label style={{ display: "block", fontSize: 13, color: COLORS.textMuted, marginBottom: 6 }}>Message</label>
                  <textarea rows={4} placeholder="How can we help?" style={{ width: "100%", padding: "12px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 14, boxSizing: "border-box", resize: "vertical" }} />
                </div>
                <button style={{ width: "100%", background: COLORS.gold, color: COLORS.white, border: "none", borderRadius: 8, padding: "14px", fontSize: 16, fontWeight: 600, cursor: "pointer" }}>
                  Send Message
                </button>
              </div>
              <div style={{ marginTop: 28, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[["📍 Address","42, Carpet Lane, Jaipur, Rajasthan 302001"],["📞 Phone","+91 98765 43210"],["✉️ Email","info@mashacarpet.com"],["⏰ Hours","Mon–Sat: 10am – 7pm IST"]].map(([l,v]) => (
                  <div key={l} style={{ background: COLORS.white, borderRadius: 10, padding: 18, border: `1px solid ${COLORS.border}` }}>
                    <div style={{ fontWeight: 600, color: COLORS.dark, marginBottom: 6, fontSize: 14 }}>{l}</div>
                    <div style={{ color: COLORS.textMuted, fontSize: 13 }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      {!["admin","checkout"].includes(page) && (
        <footer style={{ background: COLORS.dark, padding: "48px 40px 28px", marginTop: 40 }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 40 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ width: 36, height: 36, background: COLORS.brown, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🪞</div>
                <div style={{ fontWeight: 800, color: COLORS.white, fontSize: 16 }}>MASHA <span style={{ color: COLORS.gold }}>CARPET</span></div>
              </div>
              <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 14, lineHeight: 1.8, maxWidth: 280 }}>
                Premium handcrafted carpets sourced from master weavers across Persia, Kashmir, and Turkey. Delivered to your home.
              </p>
            </div>
            {[["Shop",["Persian Carpets","Silk Carpets","Wool Carpets","Modern Carpets","Prayer Rugs"]],
              ["Company",["About Us","Contact","Careers","Blog"]],
              ["Support",["Shipping Policy","Returns","Care Guide","WhatsApp Chat"]]].map(([title,links]) => (
              <div key={title}>
                <div style={{ color: COLORS.white, fontWeight: 600, fontSize: 14, marginBottom: 16 }}>{title}</div>
                {links.map(l => (
                  <div key={l} style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, marginBottom: 10, cursor: "pointer" }}>{l}</div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: `1px solid rgba(255,255,255,0.1)`, paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>© 2026 MashaCarpet.com · All rights reserved</div>
            <div style={{ display: "flex", gap: 16 }}>
              {["Privacy Policy","Terms of Service","Sitemap"].map(l => (
                <span key={l} style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, cursor: "pointer" }}>{l}</span>
              ))}
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
