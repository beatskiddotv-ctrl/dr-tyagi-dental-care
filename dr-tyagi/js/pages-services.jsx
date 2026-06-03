/* ============================================================
   SERVICES — overview + detail
   ============================================================ */

function PageHead({ crumbs, eyebrow, title, sub, go }) {
  return (
    <section className="page-head">
      <div className="wrap">
        {crumbs && (
          <div className="crumbs">
            {crumbs.map((c, i) => (
              <React.Fragment key={i}>
                {i > 0 && <Icon name="chevronRight" size={13} />}
                {c[1] ? <a href={"#" + c[1]} onClick={(e) => { e.preventDefault(); go(c[1]); }}>{c[0]}</a> : <span style={{ color: "var(--gold-soft)" }}>{c[0]}</span>}
              </React.Fragment>
            ))}
          </div>
        )}
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="h1">{title}</h1>
        {sub && <p className="lead">{sub}</p>}
      </div>
    </section>
  );
}

function ServicesOverview({ go }) {
  useReveal();
  const S = window.DATA.services;
  return (
    <div className="page-enter">
      <PageHead go={go} crumbs={[["Home", "/"], ["Services", null]]} eyebrow="Our treatments"
        title="Every treatment, gently delivered" sub="Each service has its own dedicated page with pricing, process and FAQs. Tap any card to dive deeper." />
      <section className="section">
        <div className="wrap">
          <div className="svc-list-grid">
            {S.map((s, i) => (
              <button key={s.slug} className="svc-row reveal" style={{ transitionDelay: (i % 2 * .06) + "s" }} onClick={() => go("/services/" + s.slug)}>
                <span className="svc-ic" dangerouslySetInnerHTML={{ __html: s.icon }} />
                <span className="svc-row-body">
                  <span className="badge" style={{ marginBottom: 8 }}>{s.tag}</span>
                  <b>{s.name}</b>
                  <p>{s.short}</p>
                </span>
                <span className="svc-row-meta">
                  <span className="price">{s.price.split("/")[0]}</span>
                  <span className="dur" style={{ display: "block" }}>{s.duration}</span>
                  <Icon name="arrowUpRight" size={18} style={{ color: "var(--gold-deep)", marginTop: 10 }} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner go={go} />
    </div>
  );
}

function ServiceDetail({ go, slug }) {
  useReveal();
  const S = window.DATA.services;
  const s = S.find(x => x.slug === slug) || S[0];
  const others = S.filter(x => x.slug !== s.slug).slice(0, 4);

  return (
    <div className="page-enter">
      <PageHead go={go} crumbs={[["Home", "/"], ["Services", "/services"], [s.name, null]]} />
      {/* hero */}
      <section className="section-sm" style={{ paddingTop: 56 }}>
        <div className="wrap wrap-wide svc-detail-hero">
          <div className="reveal">
            <span className="badge">{s.tag}</span>
            <h1 className="h1" style={{ margin: "16px 0 14px" }}>{s.hero}</h1>
            <p className="lead">{s.blurb}</p>
            <ul className="svc-points">
              {s.points.map((p, i) => <li key={i}><Icon name="checkCircle" size={20} />{p}</li>)}
            </ul>
            <div style={{ display: "flex", gap: 14, marginTop: 30, flexWrap: "wrap" }}>
              <button className="btn btn-gold btn-lg" onClick={() => go("/booking")}><Icon name="calendar" size={18} />Book this treatment</button>
              <button className="btn btn-ghost" onClick={() => go("/emi")}><Icon name="percent" size={16} />Estimate EMI</button>
            </div>
          </div>
          <div className="reveal d2">
            <image-slot id={"svc-" + s.slug} fit="cover" radius="24" placeholder={"Drop " + s.name + " photo"}
              style={{ width: "100%", height: 440, borderRadius: 24 }}></image-slot>
            <div className="svc-meta-cards">
              <div className="svc-meta-card"><div className="ic"><Icon name="wallet" size={20} /></div><div className="k">Price range</div><div className="v">{s.price}</div></div>
              <div className="svc-meta-card"><div className="ic"><Icon name="clock" size={20} /></div><div className="k">Duration</div><div className="v">{s.duration}</div></div>
              <div className="svc-meta-card"><div className="ic"><Icon name="shield" size={20} /></div><div className="k">Comfort</div><div className="v">{s.painless}</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* process timeline */}
      <section className="section" style={{ background: "var(--paper)" }}>
        <div className="wrap">
          <SectionHead centered eyebrow="The process" title={"How your " + s.name.toLowerCase() + " works"} sub="A clear, three-step journey — explained before we begin, so there are no surprises." />
          <div className="timeline reveal" style={{ marginTop: 48 }}>
            {s.timeline.map(([t, d], i) => (
              <div key={i} className="tl-step">
                <div className="tl-num">{i + 1}</div>
                <b>{t}</b><p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* faqs */}
      <section className="section">
        <div className="wrap wrap-narrow">
          <SectionHead centered eyebrow="Good to know" title={"Questions about " + s.name.toLowerCase()} />
          <div className="faq-list reveal" style={{ marginTop: 40 }}>
            {s.faqs.map((f, i) => <FaqItem key={i} q={f[0]} a={f[1]} />)}
          </div>
        </div>
      </section>

      {/* other services */}
      <section className="section-sm" style={{ background: "var(--cream-2)" }}>
        <div className="wrap center">
          <span className="eyebrow centered">Explore more</span>
          <h3 className="h3" style={{ margin: "12px 0 26px" }}>Other treatments</h3>
          <div className="svc-other" style={{ justifyContent: "center" }}>
            {others.map(o => (
              <button key={o.slug} className="svc-chip" onClick={() => go("/services/" + o.slug)}>
                <span dangerouslySetInnerHTML={{ __html: o.icon }} style={{ display: "grid", color: "var(--gold-deep)" }} />{o.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner go={go} />
    </div>
  );
}

/* shared FAQ accordion item (used in detail + faq page) */
function FaqItem({ q, a, defaultOpen }) {
  const [open, setOpen] = useState(!!defaultOpen);
  const ref = useRef(null);
  return (
    <div className={"faq-item" + (open ? " open" : "")}>
      <button className="faq-q" onClick={() => setOpen(o => !o)}>
        <span>{q}</span>
        <span className="faq-icon"><Icon name="chevronDown" size={18} /></span>
      </button>
      <div className="faq-a" style={{ maxHeight: open ? (ref.current ? ref.current.scrollHeight + 4 : 400) : 0 }}>
        <div className="faq-a-inner" ref={ref}>{a}</div>
      </div>
    </div>
  );
}

Object.assign(window, { PageHead, ServicesOverview, ServiceDetail, FaqItem });
