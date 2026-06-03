/* ============================================================
   BOOKING flow + EMI page + Quiz page
   ============================================================ */

function nextDays(n) {
  const out = [];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const dows = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const d = new Date();
  for (let i = 0; i < n; i++) {
    const dt = new Date(d.getTime() + i * 86400000);
    out.push({ key: dt.toISOString().slice(0, 10), dow: dows[dt.getDay()], dnum: dt.getDate(), mon: months[dt.getMonth()], isSun: dt.getDay() === 0, label: `${dows[dt.getDay()]}, ${dt.getDate()} ${months[dt.getMonth()]}` });
  }
  return out;
}
const TIMES = ["09:30", "10:30", "11:30", "12:30", "16:00", "17:00", "18:00", "19:00"];

function Booking({ go, preset }) {
  useReveal();
  const S = window.DATA.services;
  const C = window.DATA.clinic;
  const days = useRef(nextDays(8)).current;
  const [step, setStep] = useState(1);
  const [service, setService] = useState(preset || "");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [err, setErr] = useState({});

  const svcObj = S.find(x => x.slug === service);
  const dayObj = days.find(d => d.key === date);

  const validateStep1 = () => service && date && time;
  const validate2 = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!/^[+\d][\d\s-]{7,}$/.test(form.phone.trim())) e.phone = "Enter a valid phone number";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    setErr(e); return Object.keys(e).length === 0;
  };

  if (step === 3) {
    return (
      <div className="page-enter">
        <PageHead go={go} crumbs={[["Home", "/"], ["Booking", null]]} eyebrow="You're all set" title="Appointment confirmed" />
        <section className="section">
          <div className="wrap confirm-wrap">
            <div className="confirm-check"><Icon name="check" size={44} /></div>
            <h2 className="h2">See you soon, {form.name.split(" ")[0]}!</h2>
            <p className="lead" style={{ marginTop: 14 }}>
              A confirmation has been sent to your WhatsApp & email. Our front desk will call to confirm shortly. You can reschedule anytime — just reply to the message.
            </p>
            <div className="confirm-ticket">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 18, borderBottom: "1px dashed var(--line)", marginBottom: 6 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span className="brand-mark"><Icon name="tooth" size={22} /></span>
                  <div><b style={{ fontFamily: "var(--font-serif)", fontSize: 18, color: "var(--navy)" }}>Dr. Tyagi Dental Care</b><br /><small style={{ color: "var(--muted)" }}>Booking #DT-{Math.floor(1000 + Math.random() * 9000)}</small></div>
                </div>
                <span className="badge teal"><Icon name="checkCircle" size={13} />Confirmed</span>
              </div>
              <div className="summary-row"><span className="k">Treatment</span><span className="v">{svcObj ? svcObj.name : "Free Consultation"}</span></div>
              <div className="summary-row"><span className="k">Date</span><span className="v">{dayObj && dayObj.label}</span></div>
              <div className="summary-row"><span className="k">Time</span><span className="v">{time}</span></div>
              <div className="summary-row"><span className="k">Patient</span><span className="v">{form.name}</span></div>
              <div className="summary-row"><span className="k">Phone</span><span className="v">{form.phone}</span></div>
            </div>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 28 }}>
              <button className="btn btn-gold" onClick={() => go("/")}>Back to home</button>
              <a className="btn btn-ghost" href={C.whatsapp}><Icon name="whatsapp" size={16} />Message the clinic</a>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page-enter">
      <PageHead go={go} crumbs={[["Home", "/"], ["Booking", null]]} eyebrow="Free · No obligation"
        title="Book your appointment" sub="Pick a treatment and a time that suits you. It takes under a minute — and the first consultation is on us." />
      <section className="section">
        <div className="wrap booking-grid">
          <div>
            {/* steps */}
            <div className="steps-rail">
              <div className={"step-dot " + (step > 1 ? "done" : "active")}><span className="num">{step > 1 ? <Icon name="check" size={16} /> : "1"}</span><span className="lbl">Treatment & time</span></div>
              <div className={"step-line" + (step > 1 ? " done" : "")}></div>
              <div className={"step-dot " + (step === 2 ? "active" : "")}><span className="num">2</span><span className="lbl">Your details</span></div>
              <div className="step-line"></div>
              <div className="step-dot"><span className="num">3</span><span className="lbl">Confirm</span></div>
            </div>

            {step === 1 && (
              <div className="page-enter stack" style={{ "--gap": "30px" }}>
                <div>
                  <label style={{ fontSize: 13.5, fontWeight: 700, color: "var(--navy)", display: "block", marginBottom: 12 }}>1 · Which treatment?</label>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <button className={"opt-card" + (service === "" ? " sel" : "")} onClick={() => setService("")}>
                      <span className="ic"><Icon name="message" size={20} /></span>
                      <span><b>Free Consultation</b><small>Not sure yet? Start here</small></span>
                    </button>
                    {S.map(s => (
                      <button key={s.slug} className={"opt-card" + (service === s.slug ? " sel" : "")} onClick={() => setService(s.slug)}>
                        <span className="ic" dangerouslySetInnerHTML={{ __html: s.icon }} />
                        <span><b>{s.name}</b><small>{s.tag}</small></span>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: 13.5, fontWeight: 700, color: "var(--navy)", display: "block", marginBottom: 12 }}>2 · Pick a date</label>
                  <div className="date-grid">
                    {days.map(d => (
                      <button key={d.key} className={"date-cell" + (date === d.key ? " sel" : "")} onClick={() => setDate(d.key)}>
                        <div className="dow">{d.dow}</div><div className="dnum">{d.dnum}</div><div className="mon">{d.mon}</div>
                      </button>
                    ))}
                  </div>
                </div>
                {date && (
                  <div className="page-enter">
                    <label style={{ fontSize: 13.5, fontWeight: 700, color: "var(--navy)", display: "block", marginBottom: 12 }}>3 · Pick a time {dayObj && dayObj.isSun && <span style={{ color: "var(--muted)", fontWeight: 600 }}>· Sunday: 10–2 only</span>}</label>
                    <div className="time-grid">
                      {TIMES.map(t => {
                        const off = dayObj && dayObj.isSun && (t < "10:00" || t > "13:30");
                        return <button key={t} className={"time-cell" + (time === t ? " sel" : "") + (off ? " off" : "")} onClick={() => !off && setTime(t)}>{t}</button>;
                      })}
                    </div>
                  </div>
                )}
                <button className="btn btn-gold btn-lg" disabled={!validateStep1()} style={{ opacity: validateStep1() ? 1 : .5, alignSelf: "flex-start" }} onClick={() => setStep(2)}>
                  Continue <Icon name="arrowRight" size={18} />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="page-enter">
                <div className="form-grid">
                  <div className={"field" + (err.name ? " field-err" : "")}>
                    <label>Full name <span className="req">*</span></label>
                    <input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Riya Sharma" />
                    {err.name && <span className="err-msg">{err.name}</span>}
                  </div>
                  <div className={"field" + (err.phone ? " field-err" : "")}>
                    <label>Phone <span className="req">*</span></label>
                    <input className="input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91  XXXXX XXXXX" />
                    {err.phone && <span className="err-msg">{err.phone}</span>}
                  </div>
                  <div className={"field full" + (err.email ? " field-err" : "")}>
                    <label>Email <span style={{ color: "var(--muted)", fontWeight: 600 }}>(optional)</span></label>
                    <input className="input" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" />
                    {err.email && <span className="err-msg">{err.email}</span>}
                  </div>
                  <div className="field full">
                    <label>Anything we should know? <span style={{ color: "var(--muted)", fontWeight: 600 }}>(optional)</span></label>
                    <textarea className="textarea" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Symptoms, preferred dentist, accessibility needs…"></textarea>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 12, marginTop: 24, alignItems: "center", color: "var(--muted)", fontSize: 13.5 }}>
                  <Icon name="shield" size={18} style={{ color: "var(--teal)" }} />Your details are private and only used to confirm this appointment.
                </div>
                <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
                  <button className="btn btn-ghost" onClick={() => setStep(1)}><Icon name="chevronLeft" size={16} />Back</button>
                  <button className="btn btn-gold btn-lg" onClick={() => { if (validate2()) setStep(3); }}>Confirm booking <Icon name="check" size={18} /></button>
                </div>
              </div>
            )}
          </div>

          {/* summary sidebar */}
          <aside className="summary-card">
            <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 22, color: "var(--navy)", marginBottom: 6 }}>Your appointment</h3>
            <p style={{ fontSize: 13.5, color: "var(--muted)", marginBottom: 18 }}>First consultation is free of charge.</p>
            <div className="summary-row"><span className="k">Treatment</span><span className="v">{svcObj ? svcObj.name : (service === "" ? "Free Consultation" : "—")}</span></div>
            <div className="summary-row"><span className="k">Date</span><span className="v">{dayObj ? dayObj.label : "—"}</span></div>
            <div className="summary-row"><span className="k">Time</span><span className="v">{time || "—"}</span></div>
            <div className="summary-row"><span className="k">Location</span><span className="v">Civil Lines, Jaipur</span></div>
            <div style={{ background: "var(--gold-tint)", borderRadius: 12, padding: "14px 16px", marginTop: 18, display: "flex", gap: 11, alignItems: "center" }}>
              <Icon name="sparkle" size={20} style={{ color: "var(--gold-deep)", flex: "none" }} />
              <span style={{ fontSize: 13.5, color: "var(--gold-deep)", fontWeight: 600 }}>Consultation + X-ray review at no cost, no obligation.</span>
            </div>
            <a href={C.phoneHref} className="btn btn-ghost btn-block" style={{ marginTop: 16 }}><Icon name="phone" size={16} />Prefer to call? {C.phone}</a>
          </aside>
        </div>
      </section>
    </div>
  );
}

/* ---------- EMI page ---------- */
function EmiPage({ go }) {
  useReveal();
  return (
    <div className="page-enter">
      <PageHead go={go} crumbs={[["Home", "/"], ["EMI Calculator", null]]} eyebrow="Plan your treatment"
        title="EMI Calculator" sub="See exactly what a treatment costs per month. Adjust the amount, down payment and tenure — no-cost EMI options included." />
      <section className="section">
        <div className="wrap"><div className="reveal"><EmiCalculator /></div>
          <p className="center reveal" style={{ color: "var(--muted)", fontSize: 13.5, marginTop: 20, maxWidth: 620, marginInline: "auto" }}>
            Figures are indicative estimates. Final EMI depends on the lending partner and your eligibility — we'll confirm exact terms at your consultation.
          </p>
          <div className="center reveal" style={{ marginTop: 28 }}>
            <button className="btn btn-gold btn-lg" onClick={() => go("/booking")}><Icon name="calendar" size={18} />Book a free consultation</button>
          </div>
        </div>
      </section>
      <CtaBanner go={go} />
    </div>
  );
}

/* ---------- Quiz page ---------- */
function QuizPage({ go }) {
  useReveal();
  return (
    <div className="page-enter">
      <PageHead go={go} crumbs={[["Home", "/"], ["Smile Quiz", null]]} eyebrow="60-second assessment"
        title="Find your perfect treatment" sub="Answer four quick questions and we'll match you to the right treatment — with an honest cost & EMI estimate sent straight to you." />
      <section className="section">
        <div className="wrap"><div className="reveal"><SmileQuiz go={go} /></div></div>
      </section>
    </div>
  );
}

Object.assign(window, { Booking, EmiPage, QuizPage });
