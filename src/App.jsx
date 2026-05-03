import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Story", "Fabric", "Collection", "Community"];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={className} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(32px)",
      transition: `opacity 0.9s ease ${delay}s, transform 0.9s ease ${delay}s`
    }}>
      {children}
    </div>
  );
}

export default function ZojiWebsite() {
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleWaitlist = () => {
    if (email.includes("@")) { setSubmitted(true); setEmail(""); }
  };

  const fabrics = [
    {
      name: "Bamboo",
      stat: "70%",
      desc: "Naturally thermoregulating and moisture-wicking. Bamboo fibres pull sweat away before humidity can trap it against your skin.",
      detail: "4× more breathable than cotton. Naturally antibacterial — no chemical treatment needed.",
      icon: "⟁"
    },
    {
      name: "TENCEL™",
      stat: "30%",
      desc: "Closed-loop lyocell that adds tensile strength and a silken drape. Moves exactly as you move.",
      detail: "Sourced from sustainably managed forests. Biodegradable at end of life.",
      icon: "◈"
    }
  ];

  const products = [
    { name: "Trail Shell", category: "Outerwear", tag: "DROPS SOON", desc: "Lightweight wind protection engineered for ridge lines and city commutes alike." },
    { name: "Humid-Run Tee", category: "Base Layer", tag: "FOUNDING MEMBER", desc: "Zero-cling fit. Anti-odour weave. Built for 90% humidity and beyond." },
    { name: "Summit Short", category: "Shorts", tag: "FOUNDING MEMBER", desc: "4-way stretch with a hidden zip pocket. From Hampta Pass to Bandra streets." },
    { name: "Trek Liner", category: "Midlayer", tag: "DROPS SOON", desc: "The layer that does everything when the altitude drops and the wind picks up." },
  ];

  const pillars = [
    { label: "Engineered for Humidity", body: "Most performance gear is designed for dry, temperate climates. ZOJI is built for the Indian outdoors — monsoon trails, pre-dawn runs in Mumbai, multi-day treks in the Western Ghats." },
    { label: "Fabric First", body: "Every design decision starts with the fabric. Our bamboo-TENCEL blend isn't a marketing choice — it's the result of testing in 90%+ humidity conditions where synthetic fabrics fail." },
    { label: "Community Built", body: "ZOJI's first collection is being shaped by founding members — trekkers, trail runners, and urban athletes who live in this climate. Not by trend forecasters." },
  ];

  const navBg = scrollY > 60;

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#0C0C0A", color: "#F0EBE1", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500;600&family=Barlow+Condensed:wght@400;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::selection { background: #8B7355; color: #0C0C0A; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #0C0C0A; }
        ::-webkit-scrollbar-thumb { background: #8B7355; }
        .nav-link { position: relative; letter-spacing: 0.18em; font-size: 11px; font-weight: 500; color: #B8AD9E; text-decoration: none; text-transform: uppercase; cursor: pointer; transition: color 0.3s; }
        .nav-link:hover { color: #F0EBE1; }
        .nav-link::after { content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 1px; background: #C4A882; transition: width 0.4s ease; }
        .nav-link:hover::after { width: 100%; }
        .tag-pill { display: inline-block; font-family: 'Barlow Condensed', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 0.2em; padding: 3px 10px; border: 1px solid; border-radius: 2px; }
        .btn-primary { background: #C4A882; color: #0C0C0A; border: none; padding: 14px 36px; font-family: 'Barlow Condensed', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 0.22em; text-transform: uppercase; cursor: pointer; transition: all 0.3s; }
        .btn-primary:hover { background: #D4B990; transform: translateY(-1px); }
        .btn-ghost { background: transparent; color: #F0EBE1; border: 1px solid rgba(240,235,225,0.3); padding: 14px 36px; font-family: 'Barlow Condensed', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 0.22em; text-transform: uppercase; cursor: pointer; transition: all 0.3s; }
        .btn-ghost:hover { border-color: #C4A882; color: #C4A882; }
        .section-label { font-family: 'Barlow Condensed', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 0.35em; text-transform: uppercase; color: #8B7355; }
        .display-font { font-family: 'Cormorant', serif; }
        .condensed { font-family: 'Barlow Condensed', sans-serif; }
        .divider { width: 40px; height: 1px; background: #8B7355; }
        .card-hover { transition: transform 0.4s ease, box-shadow 0.4s ease; }
        .card-hover:hover { transform: translateY(-4px); box-shadow: 0 20px 60px rgba(0,0,0,0.5); }
        input:focus { outline: none; border-color: #C4A882 !important; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes heroReveal { from { opacity: 0; transform: translateX(-30px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
        @keyframes rotateSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .hero-line-1 { animation: heroReveal 1.2s ease 0.2s both; }
        .hero-line-2 { animation: heroReveal 1.2s ease 0.45s both; }
        .hero-line-3 { animation: heroReveal 1.2s ease 0.65s both; }
        .hero-sub { animation: fadeUp 1s ease 0.9s both; }
        .hero-cta { animation: fadeUp 1s ease 1.1s both; }
        .live-dot { width: 6px; height: 6px; border-radius: 50%; background: #6AAA74; animation: pulse 2s infinite; display: inline-block; margin-right: 8px; }
        .tab-active { border-bottom: 2px solid #C4A882 !important; color: #F0EBE1 !important; }
        .grain { position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 100; opacity: 0.025; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
        @media (max-width: 768px) {
          .hero-title { font-size: clamp(64px, 18vw, 160px) !important; }
          .hide-mobile { display: none !important; }
          .col-2 { flex-direction: column !important; }
          .product-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>

      {/* Grain overlay */}
      <div className="grain" />

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        padding: "0 40px", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between",
        background: navBg ? "rgba(12,12,10,0.92)" : "transparent",
        backdropFilter: navBg ? "blur(12px)" : "none",
        borderBottom: navBg ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "all 0.4s ease"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span className="condensed" style={{ fontSize: "22px", fontWeight: 800, letterSpacing: "0.25em", color: "#F0EBE1" }}>ZOJI</span>
          <span style={{ fontSize: "9px", letterSpacing: "0.2em", color: "#8B7355", fontWeight: 500, marginTop: "2px" }}>®</span>
        </div>
        <div className="hide-mobile" style={{ display: "flex", gap: "40px", alignItems: "center" }}>
          {NAV_LINKS.map(l => <span key={l} className="nav-link">{l}</span>)}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <span className="condensed" style={{ fontSize: "11px", letterSpacing: "0.2em", color: "#8B7355", fontWeight: 600 }}>MUMBAI, IN</span>
          <button className="btn-primary hide-mobile" style={{ padding: "8px 20px", fontSize: "11px" }}>Join Waitlist</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 40px 80px", position: "relative", overflow: "hidden" }}>
        {/* BG texture */}
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 70% 40%, rgba(61,90,71,0.18) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", top: "18%", right: "8%", width: "320px", height: "320px", borderRadius: "50%", border: "1px solid rgba(196,168,130,0.1)", animation: "rotateSlow 40s linear infinite" }}>
          <div style={{ position: "absolute", top: "50%", left: "-1px", width: "30px", height: "1px", background: "#C4A882", opacity: 0.6 }} />
        </div>
        <div style={{ position: "absolute", top: "16%", right: "6%", width: "460px", height: "460px", borderRadius: "50%", border: "1px solid rgba(196,168,130,0.05)" }} />

        {/* Altitude marker */}
        <div className="hide-mobile" style={{ position: "absolute", top: "28%", right: "40px", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
          <div style={{ height: "80px", width: "1px", background: "linear-gradient(to bottom, transparent, #8B7355)" }} />
          <span style={{ fontSize: "9px", letterSpacing: "0.3em", color: "#8B7355", writingMode: "vertical-lr", textTransform: "uppercase", fontWeight: 600 }}>Altitude Gear</span>
        </div>

        <div style={{ maxWidth: "1200px" }}>
          <div className="hero-line-1" style={{ marginBottom: "8px" }}>
            <span className="section-label">Mumbai · 2026 · SS Collection</span>
          </div>
          <h1 className="hero-title condensed hero-line-2" style={{
            fontSize: "clamp(80px, 14vw, 200px)", fontWeight: 800, lineHeight: 0.88,
            letterSpacing: "-0.01em", color: "#F0EBE1", marginBottom: "0"
          }}>
            BUILT<br />
            <span style={{ color: "#C4A882" }}>FOR</span><br />
            WET<br />EARTH
          </h1>

          <div className="hero-line-3" style={{ display: "flex", alignItems: "center", gap: "20px", margin: "32px 0 0" }}>
            <div className="divider" />
            <span className="display-font" style={{ fontSize: "clamp(16px, 2vw, 22px)", fontStyle: "italic", color: "#B8AD9E", fontWeight: 300, letterSpacing: "0.02em" }}>
              Premium outdoor apparel engineered for humidity
            </span>
          </div>

          <div className="hero-sub" style={{ display: "flex", gap: "16px", marginTop: "48px", flexWrap: "wrap" }}>
            <button className="btn-primary">Join the Waitlist</button>
            <button className="btn-ghost">Our Story</button>
          </div>

          <div className="hero-cta" style={{ display: "flex", gap: "40px", marginTop: "60px", flexWrap: "wrap" }}>
            {[["200+", "Waitlist Members"], ["₹1,500", "Starting Price"], ["70/30", "Bamboo · TENCEL™"]].map(([val, label]) => (
              <div key={label}>
                <div className="condensed" style={{ fontSize: "28px", fontWeight: 700, color: "#C4A882", letterSpacing: "0.04em" }}>{val}</div>
                <div style={{ fontSize: "11px", letterSpacing: "0.18em", color: "#8B7355", textTransform: "uppercase", fontWeight: 500, marginTop: "2px" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", borderBottom: "1px solid rgba(255,255,255,0.07)", overflow: "hidden", padding: "14px 0", background: "rgba(196,168,130,0.04)" }}>
        <div style={{ display: "flex", gap: "60px", animation: "scroll 25s linear infinite", width: "max-content" }}>
          {Array(4).fill(["BAMBOO · TENCEL™ BLEND", "HUMIDITY ENGINEERED", "MUMBAI MADE", "TRAIL TO CITY", "FOUNDING MEMBERS OPEN", "ZERO SYNTHETICS"]).flat().map((t, i) => (
            <span key={i} className="condensed" style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.3em", color: "#8B7355", whiteSpace: "nowrap" }}>
              {t} <span style={{ color: "#3D5A47", marginLeft: "30px" }}>✦</span>
            </span>
          ))}
        </div>
        <style>{`@keyframes scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      </div>

      {/* STORY / PILLARS */}
      <section id="story" style={{ padding: "120px 40px", maxWidth: "1200px", margin: "0 auto", width: "100%" }}>
        <FadeIn>
          <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "60px" }}>
            <span className="section-label">The Problem</span>
          </div>
        </FadeIn>
        <div className="col-2" style={{ display: "flex", gap: "80px", alignItems: "flex-start" }}>
          <FadeIn className="" delay={0}>
            <div style={{ flex: "1 1 45%" }}>
              <h2 className="display-font" style={{ fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 300, lineHeight: 1.15, color: "#F0EBE1", marginBottom: "32px" }}>
                Most gear is designed for<br /><em style={{ color: "#C4A882" }}>someone else's climate.</em>
              </h2>
              <p style={{ fontSize: "17px", lineHeight: 1.8, color: "#B8AD9E", fontWeight: 300, marginBottom: "24px" }}>
                Arc'teryx was built for Vancouver drizzle. Patagonia, for Patagonian cold. They make exceptional gear — for 8°C and 40% humidity. India is not that.
              </p>
              <p style={{ fontSize: "17px", lineHeight: 1.8, color: "#B8AD9E", fontWeight: 300 }}>
                When you're climbing out of Kasol at 6am, or running the Carter Road promenade in June, you need fabric that was engineered for that specific problem: heat, humidity, and sweat load at the same time.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.2} className="" style={{ flex: "1 1 45%" }}>
            <div style={{ flex: "1 1 45%", display: "flex", flexDirection: "column", gap: "2px" }}>
              {pillars.map((p, i) => (
                <div key={i} style={{ padding: "28px 32px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderLeft: "2px solid #3D5A47" }}>
                  <div className="condensed" style={{ fontSize: "13px", fontWeight: 700, letterSpacing: "0.2em", color: "#C4A882", textTransform: "uppercase", marginBottom: "10px" }}>{p.label}</div>
                  <p style={{ fontSize: "15px", lineHeight: 1.7, color: "#B8AD9E", fontWeight: 300 }}>{p.body}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FABRIC SECTION */}
      <section id="fabric" style={{ background: "rgba(61,90,71,0.08)", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)", padding: "120px 40px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <FadeIn>
            <span className="section-label" style={{ display: "block", marginBottom: "16px" }}>Fabric Technology</span>
            <h2 className="condensed" style={{ fontSize: "clamp(40px, 7vw, 90px)", fontWeight: 800, letterSpacing: "-0.01em", color: "#F0EBE1", lineHeight: 0.95, marginBottom: "60px" }}>
              THE BLEND.<br /><span style={{ color: "#3D5A47" }}>THE SCIENCE.</span>
            </h2>
          </FadeIn>
          <div className="col-2" style={{ display: "flex", gap: "32px" }}>
            {fabrics.map((f, i) => (
              <FadeIn key={f.name} delay={i * 0.15} className="card-hover" style={{ flex: 1 }}>
                <div className="card-hover" style={{ padding: "48px 40px", background: "rgba(12,12,10,0.8)", border: "1px solid rgba(255,255,255,0.08)", height: "100%" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "32px" }}>
                    <span style={{ fontSize: "48px", color: "#8B7355", lineHeight: 1 }}>{f.icon}</span>
                    <span className="condensed" style={{ fontSize: "72px", fontWeight: 800, color: "rgba(196,168,130,0.15)", lineHeight: 1 }}>{f.stat}</span>
                  </div>
                  <h3 className="condensed" style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "0.12em", color: "#F0EBE1", marginBottom: "16px" }}>{f.name}</h3>
                  <p style={{ fontSize: "15px", lineHeight: 1.75, color: "#B8AD9E", fontWeight: 300, marginBottom: "24px" }}>{f.desc}</p>
                  <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: "20px" }}>
                    <p style={{ fontSize: "13px", lineHeight: 1.7, color: "#6A6258", fontWeight: 400 }}>{f.detail}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.3}>
            <div style={{ marginTop: "48px", padding: "32px 40px", background: "rgba(61,90,71,0.15)", border: "1px solid rgba(61,90,71,0.3)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "20px" }}>
              <div>
                <span className="condensed" style={{ fontSize: "13px", fontWeight: 700, letterSpacing: "0.25em", color: "#6AAA74", textTransform: "uppercase" }}>Certified Sustainable</span>
                <p style={{ fontSize: "14px", color: "#8B7355", marginTop: "6px", fontWeight: 300 }}>OEKO-TEX® Standard 100 · Forest Stewardship Council™ · Closed-loop processing</p>
              </div>
              <div style={{ display: "flex", gap: "32px" }}>
                {[["4×", "More breathable\nthan cotton"], ["Zero", "Chemical\nantibacterials"], ["100%", "Biodegradable\nat end of life"]].map(([v, l]) => (
                  <div key={v} style={{ textAlign: "center" }}>
                    <div className="condensed" style={{ fontSize: "24px", fontWeight: 700, color: "#C4A882" }}>{v}</div>
                    <div style={{ fontSize: "11px", color: "#8B7355", lineHeight: 1.4, whiteSpace: "pre-line", letterSpacing: "0.05em" }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* COLLECTION */}
      <section id="collection" style={{ padding: "120px 40px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <FadeIn>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "60px", flexWrap: "wrap", gap: "20px" }}>
              <div>
                <span className="section-label" style={{ display: "block", marginBottom: "16px" }}>SS 2026</span>
                <h2 className="condensed" style={{ fontSize: "clamp(36px, 6vw, 80px)", fontWeight: 800, letterSpacing: "-0.01em", color: "#F0EBE1", lineHeight: 0.95 }}>
                  FIRST<br /><span style={{ color: "#C4A882" }}>COLLECTION</span>
                </h2>
              </div>
              <div>
                <span className="live-dot" />
                <span style={{ fontSize: "12px", letterSpacing: "0.15em", color: "#6AAA74", textTransform: "uppercase", fontWeight: 600 }}>Founding members open</span>
              </div>
            </div>
          </FadeIn>

          <div className="product-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
            {products.map((p, i) => (
              <FadeIn key={p.name} delay={i * 0.1}>
                <div className="card-hover" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", overflow: "hidden", cursor: "pointer" }}>
                  <div style={{ height: "220px", background: `linear-gradient(135deg, rgba(61,90,71,${0.15 + i*0.05}) 0%, rgba(139,115,85,0.1) 100%)`, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontSize: "52px", opacity: 0.25 }}>◈</span>
                    <div style={{ position: "absolute", top: "12px", left: "12px" }}>
                      <span className="tag-pill" style={{ color: p.tag === "FOUNDING MEMBER" ? "#6AAA74" : "#C4A882", borderColor: p.tag === "FOUNDING MEMBER" ? "rgba(106,170,116,0.4)" : "rgba(196,168,130,0.4)" }}>
                        {p.tag}
                      </span>
                    </div>
                  </div>
                  <div style={{ padding: "20px 20px 24px" }}>
                    <div style={{ fontSize: "10px", letterSpacing: "0.2em", color: "#8B7355", textTransform: "uppercase", fontWeight: 600, marginBottom: "8px" }}>{p.category}</div>
                    <h3 className="condensed" style={{ fontSize: "20px", fontWeight: 700, letterSpacing: "0.05em", color: "#F0EBE1", marginBottom: "10px" }}>{p.name}</h3>
                    <p style={{ fontSize: "13px", lineHeight: 1.65, color: "#6A6258", fontWeight: 300 }}>{p.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.4}>
            <div style={{ textAlign: "center", marginTop: "48px", color: "#6A6258", fontSize: "13px", letterSpacing: "0.1em" }}>
              Exact pricing from ₹1,500 · Final designs reveal to founding members first
            </div>
          </FadeIn>
        </div>
      </section>

      {/* COMMUNITY / WAITLIST */}
      <section id="community" style={{ padding: "120px 40px", background: "rgba(196,168,130,0.04)", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
          <FadeIn>
            <span className="section-label" style={{ display: "block", marginBottom: "24px" }}>Founding Community</span>
            <h2 className="display-font" style={{ fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 300, lineHeight: 1.2, color: "#F0EBE1", marginBottom: "24px" }}>
              Built with people who actually<br /><em style={{ color: "#C4A882" }}>use the gear.</em>
            </h2>
            <p style={{ fontSize: "16px", lineHeight: 1.8, color: "#B8AD9E", fontWeight: 300, marginBottom: "48px" }}>
              Founding members get early access to samples, direct input on the final designs, exclusive launch pricing, and a say in what ZOJI builds next. No cold advertising. No mass drops. Just the community.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            {!submitted ? (
              <div style={{ display: "flex", gap: "0", maxWidth: "480px", margin: "0 auto" }}>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && handleWaitlist()}
                  style={{
                    flex: 1, padding: "14px 20px", background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.15)", borderRight: "none",
                    color: "#F0EBE1", fontSize: "14px", fontFamily: "'DM Sans', sans-serif"
                  }}
                />
                <button className="btn-primary" onClick={handleWaitlist} style={{ whiteSpace: "nowrap", borderRadius: 0 }}>
                  Join Waitlist
                </button>
              </div>
            ) : (
              <div style={{ padding: "20px 32px", background: "rgba(106,170,116,0.1)", border: "1px solid rgba(106,170,116,0.3)", display: "inline-block" }}>
                <span className="condensed" style={{ fontSize: "14px", fontWeight: 700, letterSpacing: "0.2em", color: "#6AAA74" }}>YOU'RE IN — WE'LL BE IN TOUCH.</span>
              </div>
            )}
            <p style={{ fontSize: "12px", color: "#4A4540", marginTop: "16px", letterSpacing: "0.05em" }}>No spam. Unsubscribe anytime. Zero cold emails.</p>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div style={{ display: "flex", justifyContent: "center", gap: "48px", marginTop: "80px", flexWrap: "wrap" }}>
              {[["200+", "Waitlist members"], ["Mumbai", "Based & built"], ["Q3 2026", "Target launch"]].map(([v, l]) => (
                <div key={l} style={{ textAlign: "center" }}>
                  <div className="condensed" style={{ fontSize: "32px", fontWeight: 700, color: "#C4A882", letterSpacing: "0.04em" }}>{v}</div>
                  <div style={{ fontSize: "12px", color: "#8B7355", marginTop: "4px", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500 }}>{l}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "48px 40px", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "24px" }}>
          <div>
            <span className="condensed" style={{ fontSize: "18px", fontWeight: 800, letterSpacing: "0.25em", color: "#F0EBE1" }}>ZOJI</span>
            <p style={{ fontSize: "12px", color: "#4A4540", marginTop: "8px", letterSpacing: "0.05em" }}>Mumbai, India · Engineered for humidity</p>
          </div>
          <div style={{ display: "flex", gap: "32px" }}>
            {["Instagram", "Contact", "Stockists"].map(l => (
              <span key={l} className="nav-link" style={{ fontSize: "12px" }}>{l}</span>
            ))}
          </div>
          <p style={{ fontSize: "11px", color: "#2E2C28", letterSpacing: "0.1em" }}>© 2026 ZOJI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
