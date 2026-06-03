/* ============================================================
   BLOG — list + post
   ============================================================ */

const POST_BODY = {
  "root-canal-myths": [
    ["p", "If the words “root canal” make you wince, you're in good company — and almost everything you've heard about them is a generation out of date. Modern endodontics is fast, comfortable, and tooth-saving. Let's clear up the five myths that keep people in unnecessary pain."],
    ["h2", "Myth 1: Root canals are excruciating"],
    ["p", "The pain people associate with a root canal is actually the pain of the infection that makes you need one. The procedure itself relieves that pain. With modern local anaesthesia and rotary instruments, most patients say it feels no different from getting a routine filling."],
    ["quote", "The root canal doesn't cause the pain — it ends it."],
    ["h2", "Myth 2: It's better to just pull the tooth"],
    ["p", "Nothing functions as well as your natural tooth. Extraction can lead to shifting teeth, bone loss and a more expensive implant or bridge down the line. Saving the tooth is almost always the smarter long-term choice."],
    ["h3", "What actually happens"],
    ["ul", ["We numb the area completely — you feel pressure, not pain.", "The infected pulp is gently removed and the canal cleaned.", "The space is sealed, and a crown protects the tooth for life."]],
    ["h2", "Myth 3: You'll need lots of appointments"],
    ["p", "Many root canals today are completed in a single sitting. We'll always tell you upfront how many visits your specific case needs — no surprises."],
    ["p", "The bottom line: if you've been putting off a root canal out of fear, the reality is far gentler than the reputation. And the alternative — losing the tooth — is the outcome actually worth avoiding."],
  ],
  "implants-vs-bridge": [
    ["p", "When you lose a tooth, two solutions dominate the conversation: a dental implant or a fixed bridge. Both look great on day one — but they age very differently. Here's an honest comparison to help you choose."],
    ["h2", "Longevity"],
    ["p", "A well-placed implant can last 20+ years, often a lifetime, because it integrates directly with your jawbone. A bridge typically lasts 10–15 years and relies on grinding down the healthy teeth on either side."],
    ["quote", "An implant replaces the root. A bridge borrows from its neighbours."],
    ["h2", "Bone health"],
    ["p", "This is the quiet differentiator. An implant stimulates the jawbone just like a natural root, preventing the bone loss that follows a missing tooth. A bridge does not — over years, the bone underneath can recede."],
    ["h3", "Quick comparison"],
    ["ul", ["Implant: highest upfront cost, lowest lifetime cost, protects bone.", "Bridge: lower upfront cost, faster, but affects adjacent teeth.", "Both: natural-looking when done well."]],
    ["h2", "So which should you choose?"],
    ["p", "For most healthy patients replacing a single tooth, an implant is the better long-term investment. A bridge can be the right call when adjacent teeth already need crowns, or when speed matters. We'll walk you through both at your consultation — and our EMI options make implants more accessible than most people expect."],
  ],
  "kids-first-visit": [
    ["p", "Your child's very first dental visit sets the emotional tone for a lifetime of oral health. Get it right, and the dentist becomes a friendly, no-big-deal part of growing up. Here's how we make that happen."],
    ["h2", "When should the first visit be?"],
    ["p", "By your child's first birthday, or when their first tooth appears — whichever comes first. Early visits are short, gentle, and mostly about building familiarity."],
    ["quote", "The first visit isn't about treatment. It's about trust."],
    ["h2", "What to expect"],
    ["ul", ["A relaxed “happy visit” with no scary instruments.", "A gentle count of teeth and a quick, playful check.", "Simple guidance for parents on brushing and diet."]],
    ["h2", "How parents can help"],
    ["p", "Talk about the dentist positively, avoid words like “hurt” or “needle”, and read a fun book about dental visits beforehand. Your calm confidence is contagious — children take their cues from you."],
    ["p", "Done well, that first visit turns into a child who actually looks forward to the dentist. And that's the best gift you can give their adult smile."],
  ],
  "whitening-that-lasts": [
    ["p", "You invest in professional whitening, walk out several shades brighter — and a few months later it's fading. Here's why it happens, and the dentist-backed habits that keep your smile bright for far longer."],
    ["h2", "Why whitening fades"],
    ["p", "Your enamel is porous. Every cup of coffee, glass of red wine and bowl of curry deposits pigment that gradually re-stains the surface. It's normal — and entirely manageable."],
    ["quote", "Whitening isn't permanent. But with the right habits, it's remarkably durable."],
    ["h2", "Make it last"],
    ["ul", ["Use a straw for coffee, tea and cola to bypass the front teeth.", "Rinse with water after staining foods and drinks.", "Use your take-home maintenance trays as directed.", "Keep up six-monthly cleanings to remove surface stains."]],
    ["h2", "When to top up"],
    ["p", "Most patients refresh their whitening every 12–18 months. With good habits, you can stretch that even further. Ask us about a maintenance kit at your next visit — it's the single best way to protect your investment."],
  ],
};

function Blog({ go }) {
  useReveal();
  const B = window.DATA.blog;
  const feat = B.find(b => b.featured) || B[0];
  const rest = B.filter(b => b !== feat);
  return (
    <div className="page-enter">
      <PageHead go={go} crumbs={[["Home", "/"], ["Blog", null]]} eyebrow="The smile journal"
        title="Dental health, in plain language" sub="Practical guides and honest answers from our team — no jargon, no scare tactics." />
      <section className="section">
        <div className="wrap">
          {/* featured */}
          <div className="blog-feature reveal">
            <div className="bf-img"><image-slot id="blog-feat" fit="cover" placeholder="Drop article image" style={{ width: "100%", height: "100%", borderRadius: 0 }}></image-slot></div>
            <div className="bf-body">
              <div className="blog-meta"><span className="cat">{feat.cat}</span><span>·</span><span>{feat.read}</span></div>
              <span className="badge" style={{ marginTop: 12 }}>Featured</span>
              <h2 className="h2" style={{ margin: "12px 0 14px", fontSize: "clamp(26px,3vw,36px)" }}>{feat.title}</h2>
              <p className="lead" style={{ fontSize: 17 }}>{feat.excerpt}</p>
              <button className="btn btn-gold" style={{ marginTop: 24 }} onClick={() => go("/blog/" + feat.slug)}>Read article <Icon name="arrowRight" size={16} /></button>
            </div>
          </div>
          {/* grid */}
          <div className="blog-grid">
            {rest.map((b, i) => (
              <button key={b.slug} className="blog-card reveal" style={{ transitionDelay: (i % 3 * .06) + "s" }} onClick={() => go("/blog/" + b.slug)}>
                <div className="bc-img"><image-slot id={"blog-" + b.slug} fit="cover" placeholder="Article image" style={{ width: "100%", height: "100%", borderRadius: 0 }}></image-slot></div>
                <div className="bc-body">
                  <div className="blog-meta"><span className="cat">{b.cat}</span><span>·</span><span>{b.read}</span></div>
                  <h3>{b.title}</h3>
                  <p style={{ fontSize: 14.5, color: "var(--muted)", lineHeight: 1.6, flex: 1 }}>{b.excerpt}</p>
                  <span className="link-arrow" style={{ marginTop: 4 }}>Read more <Icon name="arrowRight" size={15} /></span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner go={go} />
    </div>
  );
}

function BlogPost({ go, slug }) {
  useReveal();
  const B = window.DATA.blog;
  const post = B.find(b => b.slug === slug) || B[0];
  const body = POST_BODY[post.slug] || POST_BODY["root-canal-myths"];
  const more = B.filter(b => b.slug !== post.slug).slice(0, 3);
  return (
    <div className="page-enter">
      <PageHead go={go} crumbs={[["Home", "/"], ["Blog", "/blog"], [post.cat, null]]} />
      <article className="section" style={{ paddingTop: 48 }}>
        <div className="wrap post-body">
          <div className="blog-meta reveal" style={{ marginBottom: 14 }}><span className="cat">{post.cat}</span><span>·</span><span>{post.read}</span><span>·</span><span>{post.date}</span></div>
          <h1 className="h1 reveal" style={{ marginBottom: 28 }}>{post.title}</h1>
          <div className="reveal" style={{ marginBottom: 36 }}>
            <image-slot id={"post-hero-" + post.slug} fit="cover" radius="20" placeholder="Drop article hero image" style={{ width: "100%", height: 380, borderRadius: 20 }}></image-slot>
          </div>
          <div className="reveal">
            {body.map((blk, i) => {
              if (blk[0] === "p") return <p key={i}>{blk[1]}</p>;
              if (blk[0] === "h2") return <h2 key={i}>{blk[1]}</h2>;
              if (blk[0] === "h3") return <h3 key={i}>{blk[1]}</h3>;
              if (blk[0] === "quote") return <p key={i} className="post-quote">{blk[1]}</p>;
              if (blk[0] === "ul") return <ul key={i}>{blk[1].map((li, j) => <li key={j}>{li}</li>)}</ul>;
              return null;
            })}
          </div>
          {/* author + cta */}
          <div className="card reveal" style={{ padding: 26, display: "flex", gap: 16, alignItems: "center", marginTop: 36, background: "var(--cream)" }}>
            <span className="rev-av" style={{ width: 56, height: 56, fontSize: 17 }}>AT</span>
            <div style={{ flex: 1 }}><b style={{ color: "var(--navy)", fontSize: 16 }}>Written by {window.DATA.clinic.doctor}</b><br /><small style={{ color: "var(--muted)" }}>{window.DATA.clinic.creds}</small></div>
            <button className="btn btn-gold btn-sm" onClick={() => go("/booking")}>Book a consult</button>
          </div>
        </div>
      </article>
      {/* more posts */}
      <section className="section-sm" style={{ background: "var(--cream-2)" }}>
        <div className="wrap">
          <SectionHead eyebrow="Keep reading" title="More from the journal" />
          <div className="blog-grid" style={{ marginTop: 32 }}>
            {more.map(b => (
              <button key={b.slug} className="blog-card reveal" onClick={() => go("/blog/" + b.slug)}>
                <div className="bc-img"><image-slot id={"blogm-" + b.slug} fit="cover" placeholder="Article image" style={{ width: "100%", height: "100%", borderRadius: 0 }}></image-slot></div>
                <div className="bc-body">
                  <div className="blog-meta"><span className="cat">{b.cat}</span><span>·</span><span>{b.read}</span></div>
                  <h3>{b.title}</h3>
                  <span className="link-arrow" style={{ marginTop: 8 }}>Read more <Icon name="arrowRight" size={15} /></span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { Blog, BlogPost });
