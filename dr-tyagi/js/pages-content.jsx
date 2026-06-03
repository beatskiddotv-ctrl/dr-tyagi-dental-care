/* ============================================================
   REVIEWS · FAQ · CONTACT
   ============================================================ */

function Reviews({ go }) {
  useReveal();
  const R = window.DATA.reviews;
  const C = window.DATA.clinic;
  const bars = [[5, 92], [4, 6], [3, 1], [2, 0], [1, 1]];
  return (
    <div className="page-enter">
      <PageHead go={go} crumbs={[["Home", "/"], ["Reviews", null]]} eyebrow="What patients say"
        title="612 reviews, and counting" sub="We don't cherry-pick. Here's the unfiltered word from real patients across Google and in-clinic." />
      <section className="section">
        <div className="wrap">
          {/* summary */}
          <div className="rev-summary reveal">
            <div className="rev-big">
              <div className="num">{C.rating}</div>
              <Stars n={5} size={18} />
              <div style={{ fontSize: 13.5, color: "var(--muted)", marginTop: 8 }}>{C.reviewCount} reviews</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "center", marginTop: 12 }}><Icon name="google" size={18} /><small style={{ fontWeight: 700, color: "var(--navy)" }}>Verified on Google</small></div>
            </div>
            <div className="rev-bars">
              {bars.map(([star, pct]) => (
                <div key={star} className="rev-bar-row">
                  <span style={{ width: 40 }}>{star} <Icon name="star" size={12} style={{ color: "var(--gold)" }} /></span>
                  <span className="rev-bar"><span style={{ width: pct + "%" }}></span></span>
                  <span style={{ width: 38, textAlign: "right" }}>{pct}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* video testimonial */}
          <div className="reveal" style={{ marginBottom: 36 }}>
            <div className="card video-rev" style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", alignItems: "stretch", overflow: "hidden" }}>
              <div style={{ position: "relative", minHeight: 280 }}>
                <image-slot id="rev-video" fit="cover" placeholder="Drop video testimonial thumbnail" style={{ width: "100%", height: "100%", borderRadius: 0 }}></image-slot>
                <div className="video-play"><span className="pbtn"><Icon name="play" size={26} /></span></div>
              </div>
              <div style={{ padding: "clamp(24px,3vw,40px)", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <Icon name="quote" size={34} style={{ color: "var(--gold-soft)" }} />
                <p style={{ fontFamily: "var(--font-serif)", fontSize: 24, color: "var(--navy)", lineHeight: 1.4, margin: "14px 0 18px" }}>“I cried happy tears seeing my new smile. Eighteen years of hiding my teeth — gone in three weeks.”</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span className="rev-av">DG</span>
                  <div><b style={{ color: "var(--navy)" }}>Divya Gupta</b><br /><small style={{ color: "var(--muted)" }}>Smile Makeover · video review</small></div>
                </div>
              </div>
            </div>
          </div>

          {/* masonry of written reviews */}
          <div className="rev-masonry">
            {R.concat(R.slice(0, 3)).map((r, i) => (
              <div key={i} className="rev-card reveal">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Stars n={r.stars} size={15} /><Icon name="google" size={18} />
                </div>
                <p className="rev-text">“{r.text}”</p>
                <div className="rev-author">
                  <span className="rev-av">{r.initials}</span>
                  <div><b>{r.name}</b><small>{r.treatment} · {r.date}</small></div>
                </div>
              </div>
            ))}
          </div>

          <div className="center reveal" style={{ marginTop: 40 }}>
            <button className="btn btn-gold btn-lg" onClick={() => go("/booking")}>Join 12,000 happy patients <Icon name="arrowRight" size={17} /></button>
          </div>
        </div>
      </section>
    </div>
  );
}

function FAQ({ go }) {
  useReveal();
  const F = window.DATA.faqs;
  const cats = ["All", ...Array.from(new Set(F.map(f => f.cat)))];
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? F : F.filter(f => f.cat === cat);
  return (
    <div className="page-enter">
      <PageHead go={go} crumbs={[["Home", "/"], ["FAQ", null]]} eyebrow="Questions, answered"
        title="Frequently asked questions" sub="Everything patients ask before their first visit. Still unsure? Message us on WhatsApp — we reply fast." />
      <section className="section">
        <div className="wrap">
          <div className="faq-cats reveal">
            {cats.map(c => <button key={c} className={"pill-toggle" + (cat === c ? " on" : "")} onClick={() => setCat(c)}>{c}</button>)}
          </div>
          <div className="faq-list reveal" key={cat}>
            {shown.map((f, i) => <FaqItem key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />)}
          </div>
          <div className="card reveal" style={{ maxWidth: 820, margin: "40px auto 0", padding: 32, textAlign: "center", background: "var(--navy)", border: "none" }}>
            <h3 className="h3" style={{ color: "#fff" }}>Still have a question?</h3>
            <p style={{ color: "var(--on-navy-mut)", margin: "10px 0 22px" }}>Our team is one message away — no call centres, no waiting on hold.</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <a className="btn btn-gold" href={window.DATA.clinic.whatsapp}><Icon name="whatsapp" size={16} />Chat on WhatsApp</a>
              <button className="btn btn-ghost-light" onClick={() => go("/contact")}><Icon name="pin" size={16} />Visit us</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Contact({ go }) {
  useReveal();
  const C = window.DATA.clinic;
  const s = useOpenStatus();
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({ name: "", phone: "", message: "" });
  return (
    <div className="page-enter">
      <PageHead go={go} crumbs={[["Home", "/"], ["Contact", null]]} eyebrow="Come say hello"
        title="Visit us in Civil Lines, Jaipur" sub="Easy to reach, easy parking, and open 7 days a week. Call, message, or just drop in." />
      <section className="section">
        <div className="wrap contact-grid">
          {/* info + map */}
          <div className="reveal">
            <div className="info-card">
              <div className="info-row">
                <span className="info-ic"><Icon name="pin" size={22} /></span>
                <div><b>Address</b><span className="big">{C.address}</span></div>
              </div>
              <div className="info-row">
                <span className="info-ic"><Icon name="phone" size={20} /></span>
                <div><b>Call / WhatsApp</b><a href={C.phoneHref} className="big">{C.phone}</a></div>
              </div>
              <div className="info-row">
                <span className="info-ic"><Icon name="clock" size={20} /></span>
                <div><b>Hours <span className={"open-pill" + (s.open ? "" : " closed")} style={{ fontSize: 12, marginLeft: 6 }}><span className="live"></span>{s.open ? "Open now" : "Closed"}</span></b><span className="big" style={{ fontWeight: 600, fontSize: 15 }}>{C.hoursWeek}<br />{C.hoursSun}</span></div>
              </div>
              <div className="info-row">
                <span className="info-ic"><Icon name="navigation" size={20} /></span>
                <div><b>Parking & directions</b><span className="big" style={{ fontWeight: 600, fontSize: 15 }}>Free basement parking · Lift access · 2 min from Civil Lines metro</span></div>
              </div>
            </div>
            <div className="map-wrap" style={{ marginTop: 22 }}>
              <Ph label="Google Maps embed" style={{ position: "absolute", inset: 0 }} />
              <div className="map-pin"><div className="pin-dot"><Icon name="tooth" size={22} /></div></div>
              <a className="btn btn-navy btn-sm" style={{ position: "absolute", bottom: 16, left: 16 }} href="#"><Icon name="navigation" size={15} />Get directions</a>
            </div>
          </div>

          {/* form */}
          <div className="reveal d2">
            <div className="info-card">
              {!sent ? (
                <>
                  <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 26, color: "var(--navy)", marginBottom: 6 }}>Send us a message</h3>
                  <p style={{ color: "var(--muted)", fontSize: 14.5, marginBottom: 22 }}>We typically reply within a couple of hours during clinic time.</p>
                  <div className="stack" style={{ "--gap": "16px" }}>
                    <div className="field"><label>Name</label><input className="input" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} placeholder="Your name" /></div>
                    <div className="field"><label>Phone</label><input className="input" value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} placeholder="+91 XXXXX XXXXX" /></div>
                    <div className="field"><label>Message</label><textarea className="textarea" value={f.message} onChange={e => setF({ ...f, message: e.target.value })} placeholder="How can we help?"></textarea></div>
                    <button className="btn btn-gold btn-block btn-lg" disabled={!f.name || !f.phone} style={{ opacity: (!f.name || !f.phone) ? .5 : 1 }} onClick={() => setSent(true)}>Send message <Icon name="arrowRight" size={18} /></button>
                  </div>
                  <div style={{ textAlign: "center", margin: "18px 0", color: "var(--muted)", fontSize: 13 }}>— or —</div>
                  <a className="btn btn-ghost btn-block" href={C.whatsapp}><Icon name="whatsapp" size={17} />Message on WhatsApp</a>
                </>
              ) : (
                <div className="center page-enter" style={{ padding: "30px 0" }}>
                  <div className="confirm-check" style={{ width: 72, height: 72 }}><Icon name="check" size={36} /></div>
                  <h3 className="h3">Message sent!</h3>
                  <p style={{ color: "var(--muted)", marginTop: 10 }}>Thanks {f.name.split(" ")[0]} — we'll be in touch very soon.</p>
                  <button className="btn btn-ghost" style={{ marginTop: 20 }} onClick={() => { setSent(false); setF({ name: "", phone: "", message: "" }); }}>Send another</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { Reviews, FAQ, Contact });
