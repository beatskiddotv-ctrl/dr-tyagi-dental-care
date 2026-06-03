/* ============================================================
   HOMEPAGE
   ============================================================ */

function CountUp({ value, suffix }) {
  const [disp, setDisp] = useState("0");
  const ref = useRef(null);
  const num = parseFloat(String(value).replace(/,/g, ""));
  const isFloat = String(value).includes(".");
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let started = false;
    const io = new IntersectionObserver((es) => {
      es.forEach(e => {
        if (e.isIntersecting && !started) {
          started = true;
          const t0 = performance.now(), dur = 1400;
          const tick = (t) => {
            const p = Math.min(1, (t - t0) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            const cur = num * eased;
            setDisp(isFloat ? cur.toFixed(1) : Math.round(cur).toLocaleString("en-IN"));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: .5 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <span ref={ref}>{disp}{suffix}</span>;
}

function Home({ go }) {
  useReveal();
  const D = window.DATA;
  const C = D.clinic;
  return (
    <div className="page-enter">
      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero-glow"></div>
        <div className="wrap wrap-wide hero-grid">
          <div className="hero-copy">
            <span className="eyebrow reveal">Trusted in Jaipur since 2008</span>
            <h1 className="h-display reveal d1" style={{ marginTop: 18 }}>
              The dentist you'll<br />actually <span className="serif-italic gold-text">look forward</span> to.
            </h1>
            <p className="lead reveal d2" style={{ marginTop: 22, maxWidth: 480 }}>
              Gentle, modern, genuinely painless dentistry — from a quick clean to a complete smile makeover. Transparent pricing, easy EMI, open 7 days a week.
            </p>
            <div className="hero-cta reveal d3">
              <button className="btn btn-gold btn-lg" onClick={() => go("/booking")}><Icon name="calendar" size={18} />Book Free Consultation</button>
              <button className="btn btn-ghost btn-lg" onClick={() => go("/quiz")}><Icon name="sparkle" size={17} />Take the Smile Quiz</button>
            </div>
            <div className="hero-trust reveal d4">
              <div className="ht-rating">
                <Stars n={5} size={17} />
                <b>{C.rating}</b><span>· {C.reviewCount} Google reviews</span>
              </div>
              <div className="ht-div"></div>
              <div className="ht-item"><Icon name="shield" size={18} /><span>100% sterilised<br />& painless</span></div>
            </div>
          </div>

          <div className="hero-media reveal d2">
            <div className="hero-photo">
              <image-slot id="home-hero-doctor" fit="cover" radius="26" placeholder="Drop doctor / clinic photo"
                style={{ width: "100%", height: "100%", borderRadius: 26 }}></image-slot>
            </div>
            {/* floating rating card */}
            <div className="float-card fc-rating">
              <span className="fc-google"><Icon name="google" size={22} /></span>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}><b style={{ fontSize: 18, color: "var(--navy)" }}>{C.rating}</b><Stars n={5} size={13} /></div>
                <small style={{ color: "var(--muted)", fontSize: 12.5 }}>{C.reviewCount} reviews</small>
              </div>
            </div>
            {/* floating patients card */}
            <div className="float-card fc-patients">
              <div className="fc-avatars">
                {["AM", "RS", "PN", "KB"].map((a, i) => <span key={i} className="fc-av" style={{ marginLeft: i ? -10 : 0 }}>{a}</span>)}
              </div>
              <div><b style={{ fontSize: 16, color: "var(--navy)" }}>12,000+</b><small style={{ display: "block", color: "var(--muted)", fontSize: 12 }}>happy smiles</small></div>
            </div>
          </div>
        </div>

        {/* trust bar */}
        <div className="wrap wrap-wide">
          <div className="trustbar reveal">
            {D.stats.map((s, i) => (
              <div key={i} className="trust-stat">
                <div className="ts-val"><CountUp value={s.value} suffix={s.suffix} /></div>
                <div className="ts-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="section" style={{ background: "var(--paper)" }}>
        <div className="wrap">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 24, flexWrap: "wrap", marginBottom: 44 }}>
            <SectionHead eyebrow="What we do" title="Complete care, under one roof" sub="From everyday check-ups to life-changing makeovers — every treatment delivered gently and explained in plain language." />
            <button className="btn btn-ghost reveal" onClick={() => go("/services")}>All services <Icon name="arrowRight" size={16} /></button>
          </div>
          <div className="svc-grid">
            {D.services.map((s, i) => (
              <button key={s.slug} className={"svc-card reveal d" + (i % 4)} onClick={() => go("/services/" + s.slug)}>
                <span className="svc-ic" dangerouslySetInnerHTML={{ __html: s.icon }} />
                <span className="badge" style={{ alignSelf: "flex-start", marginBottom: 2 }}>{s.tag}</span>
                <b className="svc-name">{s.name}</b>
                <p className="svc-short">{s.short}</p>
                <span className="svc-foot"><span className="svc-price">{s.price}</span><Icon name="arrowUpRight" size={17} className="svc-arrow" /></span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="section">
        <div className="wrap wrap-wide why-grid">
          <div className="why-media reveal">
            <image-slot id="home-why" fit="cover" radius="24" placeholder="Drop clinic interior photo"
              style={{ width: "100%", height: "100%", minHeight: 460, borderRadius: 24 }}></image-slot>
            <div className="why-badge">
              <Icon name="award" size={26} style={{ color: "var(--gold-deep)" }} />
              <div><b style={{ color: "var(--navy)", fontSize: 15 }}>Top-rated clinic</b><small style={{ display: "block", color: "var(--muted)", fontSize: 12.5 }}>Jaipur · 2024 & 2025</small></div>
            </div>
          </div>
          <div className="why-copy">
            <SectionHead eyebrow="Why patients choose us" title="Dentistry that respects your time, comfort & wallet" />
            <div className="why-list">
              {D.whyUs.map(([title, body, ic], i) => (
                <div key={i} className="why-item reveal" style={{ transitionDelay: (i * .08) + "s" }}>
                  <span className="why-ic"><Icon name={ic} size={22} /></span>
                  <div><b>{title}</b><p>{body}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== BEFORE / AFTER ===== */}
      <section className="section" style={{ background: "var(--cream-2)" }}>
        <div className="wrap">
          <SectionHead centered eyebrow="Real transformations" title="Drag to see the difference" sub="Actual results from our patients. Slide the handle to reveal the before and after of a real smile makeover." />
          <div className="reveal" style={{ maxWidth: 860, margin: "40px auto 0" }}>
            <BeforeAfter id="home-ba" height={460} note="Smile Makeover · 3 weeks" />
          </div>
          <div className="center reveal" style={{ marginTop: 32 }}>
            <button className="btn btn-navy" onClick={() => go("/gallery")}>See the full gallery <Icon name="arrowRight" size={16} /></button>
          </div>
        </div>
      </section>

      {/* ===== EMI BAND ===== */}
      <section className="section emi-band">
        <div className="wrap wrap-wide" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
          <div className="reveal emi-band-copy">
            <span className="eyebrow" style={{ color: "var(--gold-soft)" }}>Treatment, made affordable</span>
            <h2 className="h2" style={{ color: "#fff", marginTop: 16 }}>Big treatments,<br />gentle monthly numbers.</h2>
            <p className="lead" style={{ color: "var(--on-navy-mut)", marginTop: 18, maxWidth: 440 }}>
              Implants and braces shouldn't wait for a windfall. Spread the cost over no-cost EMI and see your exact monthly figure in seconds.
            </p>
            <ul className="emi-perks">
              <li><Icon name="check" size={16} />No-cost EMI on select plans</li>
              <li><Icon name="check" size={16} />Tenures from 3 to 24 months</li>
              <li><Icon name="check" size={16} />Transparent — no hidden charges</li>
            </ul>
            <button className="btn btn-gold btn-lg" style={{ marginTop: 28 }} onClick={() => go("/emi")}><Icon name="percent" size={17} />Open EMI Calculator</button>
          </div>
          <div className="reveal d2"><EmiCalculator compact /></div>
        </div>
      </section>

      {/* ===== REVIEWS ===== */}
      <section className="section" style={{ background: "var(--paper)" }}>
        <div className="wrap">
          <div className="rev-head">
            <SectionHead eyebrow="In their words" title="612 reviews. One recurring word: painless." />
            <div className="rev-google reveal">
              <Icon name="google" size={30} />
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}><b style={{ fontSize: 26, color: "var(--navy)", fontFamily: "var(--font-serif)" }}>{C.rating}</b><Stars n={5} size={16} /></div>
                <small style={{ color: "var(--muted)" }}>Rating across {C.reviewCount} Google reviews</small>
              </div>
            </div>
          </div>
          <div className="rev-grid">
            {D.reviews.slice(0, 3).map((r, i) => (
              <div key={i} className="rev-card reveal" style={{ transitionDelay: (i * .08) + "s" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Stars n={r.stars} size={15} />
                  <Icon name="google" size={18} />
                </div>
                <p className="rev-text">“{r.text}”</p>
                <div className="rev-author">
                  <span className="rev-av">{r.initials}</span>
                  <div><b>{r.name}</b><small>{r.treatment} · {r.date}</small></div>
                </div>
              </div>
            ))}
          </div>
          <div className="center reveal" style={{ marginTop: 36 }}>
            <button className="btn btn-ghost" onClick={() => go("/reviews")}>Read all reviews <Icon name="arrowRight" size={16} /></button>
          </div>
        </div>
      </section>

      {/* ===== QUIZ TEASER ===== */}
      <section className="section" style={{ background: "var(--cream-2)" }}>
        <div className="wrap">
          <div className="quiz-teaser reveal">
            <div className="qt-copy">
              <span className="badge"><Icon name="sparkle" size={14} />60-second quiz</span>
              <h2 className="h2" style={{ marginTop: 16 }}>Not sure where to start?</h2>
              <p className="lead" style={{ marginTop: 14, maxWidth: 420 }}>Answer four quick questions and we'll match you to the right treatment — with an honest cost & EMI estimate.</p>
              <button className="btn btn-gold btn-lg" style={{ marginTop: 26 }} onClick={() => go("/quiz")}>Find my treatment <Icon name="arrowRight" size={17} /></button>
            </div>
            <div className="qt-visual">
              <div className="qt-bubble b1"><Icon name="smile" size={22} /></div>
              <div className="qt-bubble b2"><Icon name="tooth" size={22} /></div>
              <div className="qt-bubble b3"><Icon name="sparkle" size={22} /></div>
              <div className="qt-card"><span className="qt-q">“What bothers you most about your smile?”</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <CtaBanner go={go} />
    </div>
  );
}

function CtaBanner({ go }) {
  const C = window.DATA.clinic;
  return (
    <section className="cta-band">
      <div className="wrap center">
        <span className="eyebrow centered reveal" style={{ color: "var(--gold-soft)" }}>Ready when you are</span>
        <h2 className="h1 reveal d1" style={{ color: "#fff", marginTop: 16, maxWidth: 720, marginInline: "auto" }}>Ready for a healthy, confident smile?</h2>
        <p className="lead reveal d2" style={{ color: "var(--on-navy-mut)", marginTop: 18, maxWidth: 520, marginInline: "auto" }}>Book a free consultation today — no obligation, no pressure. Just an honest look at your options.</p>
        <div className="reveal d3" style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 30 }}>
          <button className="btn btn-gold btn-lg" onClick={() => go("/booking")}><Icon name="calendar" size={18} />Book Free Consultation</button>
          <a className="btn btn-ghost-light btn-lg" href={C.phoneHref}><Icon name="phone" size={17} />{C.phone}</a>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Home, CtaBanner, CountUp });
