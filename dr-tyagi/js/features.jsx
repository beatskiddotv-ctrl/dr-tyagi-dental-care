/* ============================================================
   Signature interactive features
   BeforeAfter slider · EMI Calculator · Smile Quiz
   ============================================================ */

/* ---------- Before / After comparison slider ---------- */
function BeforeAfter({ id, beforeLabel = "BEFORE", afterLabel = "AFTER", note, height = 340, rounded = 20 }) {
  const [pos, setPos] = useState(50);
  const ref = useRef(null);
  const drag = useRef(false);

  const move = (clientX) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    let p = ((clientX - r.left) / r.width) * 100;
    p = Math.max(2, Math.min(98, p));
    setPos(p);
  };
  useEffect(() => {
    const mm = (e) => { if (drag.current) move(e.touches ? e.touches[0].clientX : e.clientX); };
    const mu = () => { drag.current = false; };
    window.addEventListener("mousemove", mm); window.addEventListener("mouseup", mu);
    window.addEventListener("touchmove", mm, { passive: true }); window.addEventListener("touchend", mu);
    return () => {
      window.removeEventListener("mousemove", mm); window.removeEventListener("mouseup", mu);
      window.removeEventListener("touchmove", mm); window.removeEventListener("touchend", mu);
    };
  }, []);

  return (
    <div className="ba" ref={ref} style={{ position: "relative", height, borderRadius: rounded, overflow: "hidden", cursor: "ew-resize", boxShadow: "var(--shadow)", userSelect: "none" }}
      onMouseDown={(e) => { drag.current = true; move(e.clientX); }}
      onTouchStart={(e) => { drag.current = true; move(e.touches[0].clientX); }}>
      {/* AFTER (full, underneath) */}
      <image-slot id={id + "-after"} fit="cover" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 0 }}
        placeholder={"Drop AFTER photo"}></image-slot>
      <span className="ba-tag" style={{ position: "absolute", right: 14, bottom: 14, zIndex: 4 }}>{afterLabel}</span>
      {/* BEFORE (clipped) */}
      <div style={{ position: "absolute", inset: 0, width: pos + "%", overflow: "hidden", zIndex: 3 }}>
        <div style={{ position: "absolute", inset: 0, width: ref.current ? ref.current.offsetWidth : "100%", height: "100%" }}>
          <image-slot id={id + "-before"} fit="cover" style={{ width: "100%", height: "100%", borderRadius: 0 }}
            placeholder={"Drop BEFORE photo"}></image-slot>
        </div>
        <span className="ba-tag dark" style={{ position: "absolute", left: 14, bottom: 14 }}>{beforeLabel}</span>
      </div>
      {/* handle */}
      <div style={{ position: "absolute", top: 0, bottom: 0, left: pos + "%", width: 3, background: "rgba(255,255,255,.95)", zIndex: 5, transform: "translateX(-50%)", boxShadow: "0 0 12px rgba(0,0,0,.25)" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 42, height: 42, borderRadius: "50%", background: "#fff", display: "grid", placeItems: "center", boxShadow: "var(--shadow)" }}>
          <Icon name="chevronLeft" size={15} style={{ color: "var(--navy)", marginRight: -4 }} />
          <Icon name="chevronRight" size={15} style={{ color: "var(--navy)", marginLeft: -4 }} />
        </div>
      </div>
      {note && <span style={{ position: "absolute", left: 14, top: 14, zIndex: 4 }} className="badge">{note}</span>}
    </div>
  );
}

/* ---------- EMI Calculator ---------- */
const EMI_TREATMENTS = [
  { name: "Dental Implants (full mouth)", min: 200000, max: 600000, def: 350000 },
  { name: "Dental Implant (single)", min: 25000, max: 55000, def: 40000 },
  { name: "Braces / Invisalign", min: 45000, max: 250000, def: 120000 },
  { name: "Smile Makeover", min: 40000, max: 300000, def: 90000 },
  { name: "Root Canal + Crown", min: 8000, max: 20000, def: 13000 },
];

function EmiCalculator({ compact = false }) {
  const [tIdx, setTIdx] = useState(0);
  const t = EMI_TREATMENTS[tIdx];
  const [amount, setAmount] = useState(t.def);
  const [months, setMonths] = useState(12);
  const [rate, setRate] = useState(0); // % annual; 0 = no-cost EMI
  const [down, setDown] = useState(0);

  useEffect(() => { setAmount(EMI_TREATMENTS[tIdx].def); }, [tIdx]);

  const principal = Math.max(0, amount - down);
  const r = rate / 100 / 12;
  const emi = rate === 0 ? principal / months
    : (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  const total = emi * months + down;
  const interest = total - amount;
  const fmt = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

  return (
    <div className="emi card" style={{ padding: compact ? 24 : 34, display: "grid", gridTemplateColumns: compact ? "1fr" : "1.15fr .85fr", gap: compact ? 22 : 36 }}>
      <div className="stack" style={{ "--gap": "20px" }}>
        <div className="field">
          <label>Treatment</label>
          <select className="select" value={tIdx} onChange={(e) => setTIdx(+e.target.value)}>
            {EMI_TREATMENTS.map((x, i) => <option key={i} value={i}>{x.name}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Treatment cost <span style={{ float: "right", color: "var(--gold-deep)", fontWeight: 800 }}>{fmt(amount)}</span></label>
          <input className="range" type="range" min={t.min} max={t.max} step={1000} value={amount} onChange={(e) => setAmount(+e.target.value)} />
        </div>
        <div className="field">
          <label>Down payment <span style={{ float: "right", color: "var(--gold-deep)", fontWeight: 800 }}>{fmt(down)}</span></label>
          <input className="range" type="range" min={0} max={Math.round(amount * 0.6)} step={1000} value={Math.min(down, Math.round(amount * 0.6))} onChange={(e) => setDown(+e.target.value)} />
        </div>
        <div>
          <label style={{ fontSize: 13.5, fontWeight: 700, color: "var(--navy)" }}>Tenure</label>
          <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
            {[3, 6, 9, 12, 18, 24].map(m => (
              <button key={m} className={"pill-toggle" + (months === m ? " on" : "")} onClick={() => setMonths(m)}>{m} mo</button>
            ))}
          </div>
        </div>
        <div>
          <label style={{ fontSize: 13.5, fontWeight: 700, color: "var(--navy)" }}>Interest plan</label>
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            {[[0, "No-cost EMI"], [12, "12% p.a."], [16, "16% p.a."]].map(([val, lbl]) => (
              <button key={val} className={"pill-toggle" + (rate === val ? " on" : "")} onClick={() => setRate(val)}>{lbl}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="emi-result" style={{ background: "linear-gradient(160deg,var(--navy),var(--navy-deep))", borderRadius: 18, padding: 28, color: "var(--on-navy)", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <span style={{ fontSize: 12.5, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--gold-soft)", fontWeight: 700 }}>Your monthly EMI</span>
        <div style={{ fontFamily: "var(--font-serif)", fontSize: 52, lineHeight: 1, color: "#fff", margin: "10px 0 4px" }}>{fmt(emi)}</div>
        <span style={{ color: "var(--on-navy-mut)", fontSize: 14 }}>for {months} months</span>
        <hr style={{ border: 0, borderTop: "1px solid rgba(255,255,255,.12)", margin: "20px 0" }} />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14.5, marginBottom: 10 }}><span style={{ color: "var(--on-navy-mut)" }}>Principal</span><b style={{ color: "#fff" }}>{fmt(principal)}</b></div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14.5, marginBottom: 10 }}><span style={{ color: "var(--on-navy-mut)" }}>Interest</span><b style={{ color: interest > 0 ? "var(--gold-soft)" : "#4ED08A" }}>{interest > 0 ? fmt(interest) : "₹0"}</b></div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14.5 }}><span style={{ color: "var(--on-navy-mut)" }}>Total payable</span><b style={{ color: "#fff" }}>{fmt(total)}</b></div>
        {rate === 0 && <div className="badge teal" style={{ marginTop: 18, alignSelf: "flex-start", background: "rgba(78,208,138,.16)", color: "#7FE3AC" }}><Icon name="check" size={13} />No-cost · 0 interest</div>}
      </div>
    </div>
  );
}

/* ---------- Smile Assessment Quiz ---------- */
const QUIZ = [
  { q: "What bothers you most about your smile?", key: "concern", opts: [
    ["Colour / staining", "whitening", "smile"], ["Crooked or gapped teeth", "alignment", "braces"],
    ["Missing too/ teeth", "missing", "tooth"], ["A complete makeover", "makeover", "sparkle"],
  ]},
  { q: "How would you describe your teeth's shade?", key: "shade", opts: [
    ["Bright & white", "bright", "sparkle"], ["A little yellow", "slight", "smile"],
    ["Noticeably stained", "stained", "smile"], ["Not my main concern", "na", "check"],
  ]},
  { q: "When did you last visit a dentist?", key: "visit", opts: [
    ["Within 6 months", "recent", "check"], ["About a year ago", "year", "clock"],
    ["A few years ago", "long", "clock"], ["I honestly can't remember", "never", "heart"],
  ]},
  { q: "What matters most for your treatment?", key: "priority", opts: [
    ["Speed & convenience", "speed", "zap"], ["The most natural result", "natural", "smile"],
    ["Lowest cost / EMI", "cost", "wallet"], ["Zero pain", "painless", "shield"],
  ]},
];

function recommend(ans) {
  const c = ans.concern;
  if (c === "missing") return { slug: "dental-implants", name: "Dental Implants", reason: "A permanent, natural replacement that restores full bite and confidence." };
  if (c === "alignment") return { slug: "braces-invisalign", name: "Braces & Invisalign", reason: "Discreet aligners to straighten your smile — with easy EMI to spread the cost." };
  if (c === "makeover") return { slug: "smile-makeover", name: "Smile Makeover", reason: "A fully personalised plan, digitally previewed before any treatment begins." };
  if (ans.shade === "stained" || ans.shade === "slight") return { slug: "teeth-whitening", name: "Teeth Whitening", reason: "A fast, enamel-safe brightening that lifts years of stains in one visit." };
  return { slug: "teeth-whitening", name: "Teeth Whitening", reason: "A gentle, confidence-boosting first step toward your brightest smile." };
}

function SmileQuiz({ go, embedded }) {
  const [step, setStep] = useState(0); // 0..QUIZ.length, then form, then done
  const [ans, setAns] = useState({});
  const [lead, setLead] = useState({ name: "", phone: "", email: "" });
  const total = QUIZ.length;
  const phase = step < total ? "quiz" : step === total ? "lead" : "done";
  const rec = phase !== "quiz" ? recommend(ans) : null;

  const pick = (key, val) => { setAns(a => ({ ...a, [key]: val })); setTimeout(() => setStep(s => s + 1), 220); };
  const progress = Math.min(100, (step / (total + 1)) * 100);

  return (
    <div className="quiz card" style={{ padding: 0, overflow: "hidden", maxWidth: 720, margin: "0 auto" }}>
      <div style={{ height: 6, background: "var(--cream-2)" }}>
        <div style={{ height: "100%", width: progress + "%", background: "linear-gradient(90deg,var(--gold),var(--gold-deep))", transition: ".4s var(--ease)" }}></div>
      </div>
      <div style={{ padding: "34px clamp(24px,4vw,44px) 40px" }}>
        {phase === "quiz" && (
          <div key={step} className="page-enter">
            <span className="eyebrow">Question {step + 1} of {total}</span>
            <h3 className="h3" style={{ margin: "14px 0 26px", maxWidth: 460 }}>{QUIZ[step].q}</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {QUIZ[step].opts.map(([label, val, ic]) => (
                <button key={val} className={"opt-card" + (ans[QUIZ[step].key] === val ? " sel" : "")} onClick={() => pick(QUIZ[step].key, val)}>
                  <span className="ic"><Icon name={ic} size={20} /></span>
                  <b>{label}</b>
                </button>
              ))}
            </div>
            {step > 0 && <button className="link-arrow" style={{ marginTop: 24 }} onClick={() => setStep(s => s - 1)}><Icon name="chevronLeft" size={16} />Back</button>}
          </div>
        )}

        {phase === "lead" && (
          <div className="page-enter">
            <span className="badge teal"><Icon name="checkCircle" size={14} />Assessment complete</span>
            <h3 className="h3" style={{ margin: "16px 0 8px" }}>Where should we send your personalised plan?</h3>
            <p style={{ color: "var(--muted)", marginBottom: 24 }}>Get your recommendation plus an estimated cost & EMI breakdown — no spam, ever.</p>
            <div className="stack" style={{ "--gap": "14px" }}>
              <div className="field"><input className="input" placeholder="Your name" value={lead.name} onChange={e => setLead({ ...lead, name: e.target.value })} /></div>
              <div className="field"><input className="input" placeholder="Phone (WhatsApp)" value={lead.phone} onChange={e => setLead({ ...lead, phone: e.target.value })} /></div>
              <div className="field"><input className="input" placeholder="Email" value={lead.email} onChange={e => setLead({ ...lead, email: e.target.value })} /></div>
              <button className="btn btn-gold btn-block btn-lg" disabled={!lead.name || !lead.phone} style={{ opacity: (!lead.name || !lead.phone) ? .5 : 1 }} onClick={() => setStep(s => s + 1)}>
                Reveal my result <Icon name="arrowRight" size={18} />
              </button>
            </div>
          </div>
        )}

        {phase === "done" && (
          <div className="page-enter center">
            <span className="badge"><Icon name="sparkle" size={14} />Your match</span>
            <h3 className="h2" style={{ margin: "16px 0 6px" }}>{rec.name}</h3>
            <p className="lead" style={{ maxWidth: 440, margin: "0 auto 26px" }}>{rec.reason}</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="btn btn-gold" onClick={() => go("/services/" + rec.slug)}>Explore {rec.name} <Icon name="arrowRight" size={17} /></button>
              <button className="btn btn-ghost" onClick={() => go("/booking")}><Icon name="calendar" size={16} />Book a consult</button>
            </div>
            <button className="link-arrow" style={{ marginTop: 26, justifyContent: "center", width: "100%" }} onClick={() => { setStep(0); setAns({}); }}>Retake the quiz</button>
          </div>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { BeforeAfter, EmiCalculator, SmileQuiz, EMI_TREATMENTS });
