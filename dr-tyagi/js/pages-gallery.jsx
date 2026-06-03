/* ============================================================
   GALLERY (before/after) + ABOUT
   ============================================================ */

function Gallery({ go }) {
  useReveal();
  const G = window.DATA.gallery;
  const cats = ["All", ...Array.from(new Set(G.map(g => g.tag)))];
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? G : G.filter(g => g.tag === cat);

  return (
    <div className="page-enter">
      <PageHead go={go} crumbs={[["Home", "/"], ["Gallery", null]]} eyebrow="Real patients · real results"
        title="Before & after gallery" sub="Genuine transformations, shared with patient consent. Drag any slider to reveal the change — then book your own." />
      <section className="section">
        <div className="wrap">
          <div className="gal-filters reveal">
            {cats.map(c => (
              <button key={c} className={"pill-toggle" + (cat === c ? " on" : "")} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
          <div className="gal-grid">
            {shown.map((g, i) => (
              <div key={g.id} className="gal-card reveal" style={{ transitionDelay: (i % 3 * .06) + "s" }}>
                <BeforeAfter id={"gal-" + g.id} height={260} rounded={0} />
                <div className="gal-meta">
                  <div><b>{g.treatment}</b><small>{g.note}</small></div>
                  <button className="btn btn-ghost btn-sm" onClick={() => go("/booking")}>Get similar <Icon name="arrowRight" size={14} /></button>
                </div>
              </div>
            ))}
          </div>
          <div className="center reveal" style={{ marginTop: 48 }}>
            <p className="lead" style={{ marginBottom: 20 }}>Want to see what's possible for your smile?</p>
            <button className="btn btn-gold btn-lg" onClick={() => go("/quiz")}><Icon name="sparkle" size={17} />Take the smile quiz</button>
          </div>
        </div>
      </section>
      <CtaBanner go={go} />
    </div>
  );
}

const TEAM = [
  ["Dr. Aarav Tyagi", "Founder · Implantology", "team-1"],
  ["Dr. Meera Joshi", "Orthodontist", "team-2"],
  ["Dr. Kabir Rao", "Endodontist", "team-3"],
  ["Sister Anu", "Dental Hygienist", "team-4"],
];
const VALUES = [
  ["Honesty first", "We only recommend what you actually need — and we'll always tell you when watchful waiting is the smarter choice.", "shield"],
  ["Comfort is non-negotiable", "From numbing to chair-side manner, every detail is engineered to take the fear out of the dentist.", "heart"],
  ["Care that lasts", "We treat the cause, not just the symptom — so your smile stays healthy for decades, not months.", "sparkle"],
];

function About({ go }) {
  useReveal();
  const C = window.DATA.clinic;
  return (
    <div className="page-enter">
      <PageHead go={go} crumbs={[["Home", "/"], ["About", null]]} eyebrow="Meet your dentist" title="A steady hand and a gentle approach" />
      {/* doctor hero */}
      <section className="section-sm" style={{ paddingTop: 56 }}>
        <div className="wrap wrap-wide about-hero">
          <div className="about-portrait reveal">
            <image-slot id="about-doctor" fit="cover" radius="24" placeholder="Drop Dr. Tyagi portrait"
              style={{ width: "100%", height: 500, borderRadius: 24 }}></image-slot>
            <div className="float-card" style={{ bottom: -20, right: -20 }}>
              <span className="fc-google"><Icon name="award" size={22} style={{ color: "var(--gold-deep)" }} /></span>
              <div><b style={{ fontSize: 15, color: "var(--navy)" }}>18 years</b><small style={{ display: "block", color: "var(--muted)", fontSize: 12 }}>of practice</small></div>
            </div>
          </div>
          <div className="reveal d2">
            <span className="badge">{C.doctor}</span>
            <h2 className="h2" style={{ margin: "16px 0 18px" }}>“Every patient who's ever feared the dentist is exactly who I built this clinic for.”</h2>
            <p style={{ fontSize: 16.5, lineHeight: 1.75, color: "var(--text)", marginBottom: 16 }}>
              {C.doctor} grew up watching his father — a small-town physician — treat patients like family. That ethos shapes everything here: take the time, explain the why, and never let cost or fear stand between someone and a healthy smile.
            </p>
            <p style={{ fontSize: 16.5, lineHeight: 1.75, color: "var(--muted)" }}>
              After his MDS in Implantology and years of advanced training in cosmetic dentistry, he founded Dr. Tyagi Dental Care to bring genuinely modern, painless care to Jaipur — backed by digital diagnostics and a team that actually listens.
            </p>
            <div className="about-stats">
              <div className="about-stat"><div className="v">18+</div><div className="l">Years experience</div></div>
              <div className="about-stat"><div className="v">12k+</div><div className="l">Patients treated</div></div>
              <div className="about-stat"><div className="v">4.9★</div><div className="l">Google rating</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* credentials */}
      <section className="section" style={{ background: "var(--paper)" }}>
        <div className="wrap">
          <SectionHead eyebrow="Qualifications" title="Credentials & memberships" />
          <div className="creds-grid reveal" style={{ marginTop: 36 }}>
            {[
              ["BDS, MDS — Implantology", "Maulana Azad Institute of Dental Sciences"],
              ["Fellowship in Cosmetic Dentistry", "Advanced veneers & smile design"],
              ["Member, Indian Dental Association", "Active continuing-education member"],
              ["Certified Invisalign Provider", "Digital clear-aligner treatment"],
            ].map(([t, d], i) => (
              <div key={i} className="cred"><Icon name="award" size={26} /><div><b>{t}</b><small>{d}</small></div></div>
            ))}
          </div>
        </div>
      </section>

      {/* team */}
      <section className="section">
        <div className="wrap">
          <SectionHead centered eyebrow="The people behind your smile" title="A team that treats you like family" />
          <div className="team-grid reveal" style={{ marginTop: 44 }}>
            {TEAM.map(([n, r, id]) => (
              <div key={id} className="team-card">
                <div className="team-photo"><image-slot id={"about-" + id} fit="cover" radius="18" placeholder={"Photo · " + n} style={{ width: "100%", height: "100%", borderRadius: 18 }}></image-slot></div>
                <b>{n}</b><small>{r}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* values */}
      <section className="section" style={{ background: "var(--cream-2)" }}>
        <div className="wrap">
          <SectionHead centered eyebrow="What we stand for" title="Our philosophy" />
          <div className="values-grid reveal" style={{ marginTop: 44 }}>
            {VALUES.map(([t, d, ic], i) => (
              <div key={i} className="value-card"><div className="ic"><Icon name={ic} size={24} /></div><b>{t}</b><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner go={go} />
    </div>
  );
}

Object.assign(window, { Gallery, About });
