/* ============================================================
   Shared components — Icon, Nav, Footer, Floaters, helpers
   ============================================================ */
const { useState, useEffect, useRef, createContext, useContext } = React;

/* ---------- Icon library ---------- */
const ICONS = {
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  star: '<path d="M12 2.5l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.4l-5.8 3.05 1.1-6.47L2.6 9.35l6.5-.95L12 2.5Z" fill="currentColor" stroke="none"/>',
  starline: '<path d="M12 2.5l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.4l-5.8 3.05 1.1-6.47L2.6 9.35l6.5-.95L12 2.5Z"/>',
  whatsapp: '<path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2Z" fill="currentColor" stroke="none"/><path d="M8.5 7.3c-.2 0-.5.05-.7.35-.25.3-.9.9-.9 2.15s.95 2.5 1.1 2.65c.15.2 1.85 2.95 4.6 4 2.3.9 2.75.72 3.25.67.5-.05 1.6-.65 1.8-1.3.25-.65.25-1.2.17-1.3-.07-.12-.27-.2-.57-.35-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.95-.94 1.15-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.58Z" fill="#25D366" stroke="none"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowUpRight: '<path d="M7 17L17 7M8 7h9v9"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/>',
  check: '<path d="M4 12.5l5 5 11-12"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>',
  shield: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Z"/><path d="M9 12l2 2 4-4"/>',
  sparkle: '<path d="M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z"/><path d="M19 14l.7 2.1 2.1.7-2.1.7L19 19.6l-.7-2.1-2.1-.7 2.1-.7Z"/>',
  scan: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',
  wallet: '<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18M16 14h2"/>',
  chevronDown: '<path d="M6 9l6 6 6-6"/>',
  chevronLeft: '<path d="M15 18l-6-6 6-6"/>',
  chevronRight: '<path d="M9 6l6 6-6 6"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>',
  facebook: '<path d="M14 8.5h2.5V5H14c-2.2 0-3.5 1.4-3.5 3.6V11H8v3.5h2.5V21H14v-6.5h2.4l.6-3.5H14V9c0-.4.2-.5.5-.5Z" fill="currentColor" stroke="none"/>',
  google: '<path d="M21 12.2c0-.7-.06-1.4-.18-2H12v3.8h5.05a4.3 4.3 0 0 1-1.87 2.82v2.34h3.02C19.96 17.5 21 15.1 21 12.2Z" fill="#4285F4" stroke="none"/><path d="M12 21c2.52 0 4.64-.83 6.19-2.26l-3.02-2.34c-.84.56-1.92.9-3.17.9-2.44 0-4.5-1.65-5.24-3.86H3.65v2.42A9 9 0 0 0 12 21Z" fill="#34A853" stroke="none"/><path d="M6.76 13.44a5.4 5.4 0 0 1 0-3.44V7.58H3.65a9 9 0 0 0 0 8.08l3.11-2.22Z" fill="#FBBC05" stroke="none"/><path d="M12 6.7c1.37 0 2.6.47 3.57 1.4l2.67-2.67A8.98 8.98 0 0 0 12 3a9 9 0 0 0-8.35 5.58L6.76 10c.74-2.2 2.8-3.3 5.24-3.3Z" fill="#EA4335" stroke="none"/>',
  quote: '<path d="M9 7c-2.5 0-4 2-4 4.5S6.5 16 8.5 16c.3 1.5-.8 3-2.5 3.5 3.5 0 6-2.8 6-7C12 9 11 7 9 7Zm9 0c-2.5 0-4 2-4 4.5S15.5 16 17.5 16c.3 1.5-.8 3-2.5 3.5 3.5 0 6-2.8 6-7C21 9 20 7 18 7Z" fill="currentColor" stroke="none"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5L12 13l8.5-6.5"/>',
  navigation: '<path d="M3 11l18-8-8 18-2-8-8-2Z"/>',
  percent: '<path d="M19 5L5 19M8.5 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3ZM15.5 18a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14c.9 1.2 2.1 1.8 3.5 1.8s2.6-.6 3.5-1.8"/><path d="M9 9.5h.01M15 9.5h.01"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="M9 14l-1.5 7L12 18.5 16.5 21 15 14"/>',
  heart: '<path d="M12 20s-7-4.4-7-9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7 3.5C19 15.6 12 20 12 20Z"/>',
  message: '<path d="M21 12a8 8 0 0 1-11.4 7.2L3 21l1.8-6.6A8 8 0 1 1 21 12Z"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5Z" fill="currentColor"/>',
  tooth: '<path d="M12 3C8.5 3 6 5.2 6 8.6c0 2.4 1 3.6 1.6 6.4.4 1.9.5 6 2.4 6 1.2 0 1-3 2-3s.8 3 2 3c1.9 0 2-4.1 2.4-6C19 12.2 20 11 20 8.6 20 5.2 17.5 3 14 3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M5 21c1-4 4-6 7-6s6 2 7 6"/>',
  zap: '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8Z"/>',
};

function Icon({ name, size = 20, stroke = 1.7, className = "", style = {} }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size}
      fill="none" stroke="currentColor" strokeWidth={stroke}
      strokeLinecap="round" strokeLinejoin="round"
      className={className} style={style}
      dangerouslySetInnerHTML={{ __html: ICONS[name] || "" }} />
  );
}

function Stars({ n = 5, size = 16 }) {
  return (
    <span className="stars" aria-label={n + " star rating"}>
      {Array.from({ length: 5 }).map((_, i) =>
        <Icon key={i} name="star" size={size} style={{ opacity: i < n ? 1 : .25 }} />
      )}
    </span>
  );
}

/* ---------- scroll reveal ---------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.in)");
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  });
}

/* ---------- clinic open/closed logic ---------- */
function useOpenStatus() {
  const D = window.DATA.clinic;
  const now = new Date();
  const day = now.getDay(); // 0 Sun
  const h = now.getHours() + now.getMinutes() / 60;
  let open, closeAt;
  if (day === 0) { open = h >= 10 && h < 14; closeAt = "2:00 PM"; }
  else { open = h >= 9.5 && h < 20; closeAt = "8:00 PM"; }
  return { open, closeAt, hours: day === 0 ? D.hoursSun : D.hoursWeek };
}

/* ---------- brand mark ---------- */
function Brand({ onNav, light }) {
  return (
    <a className="brand" href="#/" onClick={(e) => { e.preventDefault(); onNav("/"); }}>
      <span className="brand-mark"><Icon name="tooth" size={24} /></span>
      <span className="brand-name">
        <b>Dr. Tyagi</b>
        <span>Dental Care</span>
      </span>
    </a>
  );
}

/* ---------- top utility bar ---------- */
function TopBar() {
  const D = window.DATA.clinic;
  const s = useOpenStatus();
  return (
    <div className="topbar">
      <div className="wrap">
        <div className="topbar-left">
          <a className="topbar-item" href={D.phoneHref}><Icon name="phone" size={14} />{D.phone}</a>
          <span className="topbar-item hide-sm"><Icon name="pin" size={14} />Civil Lines, Jaipur</span>
        </div>
        <div className="topbar-left">
          <span className={"open-pill" + (s.open ? "" : " closed")}>
            <span className="live"></span>{s.open ? `Open now · until ${s.closeAt}` : "Closed now"}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- main nav ---------- */
function Nav({ route, go }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const S = window.DATA.services;
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll); onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setDrawer(false); }, [route]);

  const links = [
    ["Home", "/"], ["Services", "/services"], ["About", "/about"],
    ["Gallery", "/gallery"], ["Reviews", "/reviews"], ["Blog", "/blog"], ["Contact", "/contact"],
  ];
  const is = (p) => p === "/" ? route === "/" : route.startsWith(p);

  return (
    <>
      <TopBar />
      <header className={"nav" + (scrolled ? " scrolled" : "")}>
        <div className="wrap">
          <Brand onNav={go} />
          <nav className="nav-links">
            <a className={"nav-link" + (route === "/" ? " active" : "")} href="#/" onClick={(e) => { e.preventDefault(); go("/"); }}>Home</a>
            <div className="has-drop">
              <a className={"nav-link" + (is("/services") ? " active" : "")} href="#/services" onClick={(e) => { e.preventDefault(); go("/services"); }}>
                Services <Icon name="chevronDown" size={14} style={{ marginLeft: -2 }} />
              </a>
              <div className="drop">
                {S.map(s => (
                  <a key={s.slug} className="drop-item" href={"#/services/" + s.slug}
                    onClick={(e) => { e.preventDefault(); go("/services/" + s.slug); }}>
                    <span className="drop-ic" dangerouslySetInnerHTML={{ __html: s.icon }} />
                    <span><b>{s.name}</b><small>{s.short}</small></span>
                  </a>
                ))}
              </div>
            </div>
            <a className={"nav-link" + (is("/about") ? " active" : "")} href="#/about" onClick={(e) => { e.preventDefault(); go("/about"); }}>About</a>
            <a className={"nav-link" + (is("/gallery") ? " active" : "")} href="#/gallery" onClick={(e) => { e.preventDefault(); go("/gallery"); }}>Gallery</a>
            <a className={"nav-link" + (is("/reviews") ? " active" : "")} href="#/reviews" onClick={(e) => { e.preventDefault(); go("/reviews"); }}>Reviews</a>
            <a className={"nav-link" + (is("/blog") ? " active" : "")} href="#/blog" onClick={(e) => { e.preventDefault(); go("/blog"); }}>Blog</a>
          </nav>
          <div className="nav-cta">
            <a className="btn btn-gold btn-sm" href="#/booking" onClick={(e) => { e.preventDefault(); go("/booking"); }}>
              <Icon name="calendar" size={16} />Book Free Consult
            </a>
            <button className="hamburger" onClick={() => setDrawer(true)} aria-label="Open menu"><Icon name="menu" /></button>
          </div>
        </div>
      </header>

      {/* mobile drawer */}
      <div className={"drawer-back" + (drawer ? " open" : "")} onClick={() => setDrawer(false)}></div>
      <aside className={"drawer" + (drawer ? " open" : "")}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <Brand onNav={go} />
          <button className="hamburger" onClick={() => setDrawer(false)} aria-label="Close"><Icon name="x" /></button>
        </div>
        {links.map(([label, path]) => (
          <a key={path} className="drawer-link" href={"#" + path} onClick={(e) => { e.preventDefault(); go(path); }}>
            {label} <Icon name="arrowUpRight" size={18} style={{ color: "var(--gold)" }} />
          </a>
        ))}
        <a className="btn btn-gold btn-lg" style={{ marginTop: 24 }} href="#/booking" onClick={(e) => { e.preventDefault(); go("/booking"); }}>
          <Icon name="calendar" size={18} />Book Free Consultation
        </a>
      </aside>
    </>
  );
}

/* ---------- footer ---------- */
function Footer({ go }) {
  const D = window.DATA.clinic;
  const S = window.DATA.services;
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: 18 }}>
              <span className="brand-mark"><Icon name="tooth" size={24} /></span>
              <span className="brand-name"><b style={{ color: "#fff" }}>Dr. Tyagi</b><span>Dental Care</span></span>
            </div>
            <p style={{ fontSize: 15, lineHeight: 1.7, maxWidth: 300 }}>
              Gentle, modern dentistry in the heart of Jaipur. 18 years of painless treatments, transparent pricing and smiles built to last.
            </p>
            <div className="foot-social" style={{ marginTop: 22 }}>
              <a href="#" aria-label="Instagram"><Icon name="instagram" size={18} /></a>
              <a href="#" aria-label="Facebook"><Icon name="facebook" size={18} /></a>
              <a href={D.whatsapp} aria-label="WhatsApp"><Icon name="message" size={18} /></a>
            </div>
          </div>
          <div>
            <h4>Treatments</h4>
            <div className="footer-links">
              {S.map(s => (
                <a key={s.slug} href={"#/services/" + s.slug} onClick={(e) => { e.preventDefault(); go("/services/" + s.slug); }}>{s.name}</a>
              ))}
            </div>
          </div>
          <div>
            <h4>Explore</h4>
            <div className="footer-links">
              <a href="#/about" onClick={(e) => { e.preventDefault(); go("/about"); }}>About the Doctor</a>
              <a href="#/gallery" onClick={(e) => { e.preventDefault(); go("/gallery"); }}>Before & After</a>
              <a href="#/reviews" onClick={(e) => { e.preventDefault(); go("/reviews"); }}>Patient Reviews</a>
              <a href="#/emi" onClick={(e) => { e.preventDefault(); go("/emi"); }}>EMI Calculator</a>
              <a href="#/quiz" onClick={(e) => { e.preventDefault(); go("/quiz"); }}>Smile Quiz</a>
              <a href="#/faq" onClick={(e) => { e.preventDefault(); go("/faq"); }}>FAQs</a>
            </div>
          </div>
          <div>
            <h4>Visit Us</h4>
            <div className="footer-links">
              <span style={{ display: "flex", gap: 10 }}><Icon name="pin" size={17} style={{ color: "var(--gold-soft)", flex: "none", marginTop: 2 }} />{D.address}</span>
              <a href={D.phoneHref} style={{ display: "flex", gap: 10 }}><Icon name="phone" size={16} style={{ color: "var(--gold-soft)" }} />{D.phone}</a>
              <a href={"mailto:" + D.email} style={{ display: "flex", gap: 10 }}><Icon name="mail" size={16} style={{ color: "var(--gold-soft)" }} />{D.email}</a>
              <span style={{ display: "flex", gap: 10 }}><Icon name="clock" size={16} style={{ color: "var(--gold-soft)", flex: "none", marginTop: 2 }} /><span>{D.hoursWeek}<br />{D.hoursSun}</span></span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Dr. Tyagi Dental Care. All rights reserved.</span>
          <span style={{ opacity: .7 }}>Crafted for healthy, confident smiles · Jaipur</span>
        </div>
      </div>
    </footer>
  );
}

/* ---------- floating whatsapp ---------- */
function Floaters() {
  const D = window.DATA.clinic;
  return (
    <div className="floaters">
      <a className="float-wa" href={D.whatsapp} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <span className="ring"></span>
        <Icon name="whatsapp" size={30} />
        <span className="float-label">Chat with us · we reply fast</span>
      </a>
    </div>
  );
}

/* ---------- placeholder image ---------- */
function Ph({ label, navy, className = "", style = {} }) {
  return <div className={"ph" + (navy ? " ph-navy" : "") + " " + className} data-label={label} style={style}></div>;
}

/* ---------- section heading ---------- */
function SectionHead({ eyebrow, title, sub, centered, light }) {
  return (
    <div className={"section-head reveal" + (centered ? " centered" : "")}>
      {eyebrow && <span className={"eyebrow" + (centered ? " centered" : "")}>{eyebrow}</span>}
      <h2 className="h2" style={light ? { color: "#fff" } : null}>{title}</h2>
      {sub && <p className="lead" style={light ? { color: "var(--on-navy-mut)" } : null}>{sub}</p>}
    </div>
  );
}

Object.assign(window, {
  Icon, Stars, useReveal, useOpenStatus, Brand, TopBar, Nav, Footer, Floaters, Ph, SectionHead,
});
