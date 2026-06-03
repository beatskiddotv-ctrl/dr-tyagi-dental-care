/* ============================================================
   Dr. Tyagi Dental Care — content / data layer
   Exposes window.DATA
   ============================================================ */
(function () {
  // shared tiny icon set (returns JSX-less SVG strings used via dangerouslySetInnerHTML)
  const ICON = {
    whitening: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3C8 3 5 5 5 9c0 3 1 4 1.5 7C7 18.5 7.5 21 9 21c1 0 1-2 3-2s2 2 3 2c1.5 0 2-2.5 2.5-5 .5-3 1.5-4 1.5-7 0-4-3-6-7-6Z"/><path d="M9 8c1-1 2.5-1.2 3.5-.4"/></svg>',
    braces: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="9" width="18" height="6" rx="2"/><path d="M7 9v6M12 9v6M17 9v6M3 12h18"/></svg>',
    root: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3C8.5 3 6 5.2 6 8.6c0 2.4 1 3.6 1.6 6.4.4 1.9.5 6 2.4 6 1.2 0 1-3 2-3s.8 3 2 3c1.9 0 2-4.1 2.4-6C19 12.2 20 11 20 8.6 20 5.2 17.5 3 14 3"/><path d="M12 3v9"/></svg>',
    implant: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6l-1 4h-4Z"/><path d="M10 7c-.5 2 .5 3 .5 5M14 7c.5 2-.5 3-.5 5"/><path d="M9.5 12h5M10 15h4M10.5 18h3M11.5 21h1"/></svg>',
    kids: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="M9 8.5h.01M15 8.5h.01M9.2 11.5c.8 1 1.8 1.4 2.8 1.4s2-.4 2.8-1.4"/><path d="M12 15v3M8 21c1-1.6 2.4-2.4 4-2.4s3 .8 4 2.4"/></svg>',
    makeover: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13c1.5 3 4 4.5 7 4.5s5.5-1.5 7-4.5"/><path d="M8.5 11.5l-.7-1.8M12 11l0-2M15.5 11.5l.7-1.8"/><path d="M19 4l.6 1.6L21 6.2l-1.4.6L19 8.4l-.6-1.6L17 6.2l1.4-.6Z"/></svg>',
  };

  const services = [
    {
      slug: "teeth-whitening",
      name: "Teeth Whitening",
      icon: ICON.whitening,
      tag: "Cosmetic",
      short: "Professional brightening that lifts years of stains in a single visit.",
      hero: "A brighter smile in 60 minutes",
      blurb: "Our in-clinic whitening uses a controlled, enamel-safe gel activated under cool LED light — lifting coffee, tea and tobacco stains up to several shades, without the sensitivity of strips.",
      price: "₹6,000 – ₹15,000",
      duration: "60–90 min · 1 sitting",
      painless: "Zero-drill, no needles",
      points: [
        "Enamel-safe, dentist-supervised gel",
        "Custom take-home trays to maintain results",
        "Sensitivity-managed formula",
      ],
      timeline: [
        ["Shade assessment", "We record your current shade and protect the gums."],
        ["LED activation", "Two to three 15-minute light cycles brighten the enamel."],
        ["Result & care", "Final shade reveal and a take-home maintenance kit."],
      ],
      faqs: [
        ["Will it make my teeth sensitive?", "Mild, temporary sensitivity is possible for a day. Our desensitising formula keeps it minimal."],
        ["How long do results last?", "Typically 12–18 months with good care and occasional top-ups."],
      ],
    },
    {
      slug: "braces-invisalign",
      name: "Braces & Invisalign",
      icon: ICON.braces,
      tag: "Orthodontics",
      short: "Discreet aligners and modern braces to straighten with confidence.",
      hero: "Straighten without the metal-mouth years",
      blurb: "From near-invisible clear aligners to tooth-coloured ceramic braces, we map your full treatment digitally so you can see the finish line before you start — with easy EMI to spread the cost.",
      price: "₹45,000 – ₹2,50,000",
      duration: "6–24 months",
      painless: "EMI from ₹3,750/mo",
      points: [
        "3D digital smile simulation before you begin",
        "Clear aligners — removable for meals & photos",
        "No-cost EMI options on select plans",
      ],
      timeline: [
        ["Digital scan & plan", "A 3D scan maps every tooth and previews your result."],
        ["Aligners or braces fitted", "Your custom appliance is fitted and adjusted."],
        ["Reviews & retention", "Periodic check-ins, then a retainer to hold the smile."],
      ],
      faqs: [
        ["Aligners or braces — which is right for me?", "It depends on the complexity. We'll recommend the simplest route at your consult."],
        ["Is EMI really no-cost?", "Select plans qualify for no-cost EMI; we'll show exact numbers on the EMI calculator."],
      ],
    },
    {
      slug: "root-canal",
      name: "Root Canal Treatment",
      icon: ICON.root,
      tag: "Restorative",
      short: "Save the tooth and kill the pain — gently, often in one sitting.",
      hero: "The root canal you won't dread",
      blurb: "Modern rotary endodontics and effective local anaesthesia mean an RCT today feels close to a routine filling. We clean, seal and crown the tooth to keep it for life.",
      price: "₹4,500 – ₹12,000",
      duration: "1–2 sittings",
      painless: "Single-sitting available",
      points: [
        "Painless, single-sitting options",
        "Magnification for precise cleaning",
        "Crown protection to prevent future fracture",
      ],
      timeline: [
        ["Diagnosis & numbing", "X-ray confirms the issue; the area is fully numbed."],
        ["Clean & seal", "Infected pulp is removed and the canal sealed."],
        ["Crown the tooth", "A custom crown restores full strength and looks."],
      ],
      faqs: [
        ["Does a root canal hurt?", "With modern anaesthesia, the procedure itself is essentially painless — it relieves the pain you came in with."],
        ["Do I need a crown after?", "Almost always, yes — it protects the treated tooth from cracking."],
      ],
    },
    {
      slug: "dental-implants",
      name: "Dental Implants",
      icon: ICON.implant,
      tag: "Surgical",
      short: "A permanent, natural-looking replacement for missing teeth.",
      hero: "Teeth that feel like they never left",
      blurb: "A titanium implant fuses with your jawbone to anchor a custom crown — restoring full bite force and a seamless smile. We plan every case in 3D for predictable, lasting results.",
      price: "₹25,000 – ₹55,000 / tooth",
      duration: "3–6 months total",
      painless: "94% 10-year success",
      points: [
        "Guided 3D surgical planning",
        "Premium-grade titanium implants",
        "EMI to make full-mouth work affordable",
      ],
      timeline: [
        ["3D planning & placement", "The implant is precisely placed into the jaw."],
        ["Healing & integration", "The implant fuses with bone over a few months."],
        ["Crown fitted", "A custom crown completes the natural-looking tooth."],
      ],
      faqs: [
        ["How much do implants cost?", "Single implants start around ₹25,000. Use our EMI calculator to see monthly options for full-mouth cases."],
        ["What's the success rate?", "Implants enjoy a 90–95% long-term success rate with good oral hygiene."],
      ],
    },
    {
      slug: "kids-dentistry",
      name: "Kids Dentistry",
      icon: ICON.kids,
      tag: "Pediatric",
      short: "Gentle, fear-free dental care that kids actually look forward to.",
      hero: "Where little smiles feel brave",
      blurb: "A calm, playful approach, tell-show-do technique and a no-rush manner help children build a lifetime of positive dental habits — with cavity-prevention sealants and fluoride.",
      price: "₹500 – ₹3,500",
      duration: "20–40 min",
      painless: "Fear-free approach",
      points: [
        "Tell–show–do to ease anxiety",
        "Protective sealants & fluoride",
        "Parent-friendly guidance at every step",
      ],
      timeline: [
        ["Happy visit", "A no-treatment first visit to build comfort."],
        ["Gentle check & clean", "Friendly exam, polish and any sealants."],
        ["Habits & home care", "Simple routines for parents to keep cavities away."],
      ],
      faqs: [
        ["Do you treat kids?", "Absolutely — pediatric care is one of our specialities, with a calm, child-first approach."],
        ["When should my child first visit?", "By their first birthday, or when the first tooth appears — early visits prevent problems."],
      ],
    },
    {
      slug: "smile-makeover",
      name: "Smile Makeover",
      icon: ICON.makeover,
      tag: "Cosmetic",
      short: "A fully personalised plan to redesign your entire smile.",
      hero: "Your smile, completely reimagined",
      blurb: "We combine veneers, whitening, alignment and contouring into one cohesive plan — digitally designed around your face so the result looks effortlessly, naturally yours.",
      price: "Custom — from ₹40,000",
      duration: "2–4 weeks",
      painless: "Digital smile preview",
      points: [
        "Digital smile design previewed on your photo",
        "Veneers, whitening & contouring combined",
        "Natural, face-balanced aesthetics",
      ],
      timeline: [
        ["Smile consultation", "We discuss goals and photograph your smile."],
        ["Digital design", "You preview the new smile before any treatment."],
        ["Transformation", "We deliver the agreed plan, step by step."],
      ],
      faqs: [
        ["How long does a makeover take?", "Most makeovers are completed within 2–4 weeks depending on the treatments involved."],
        ["Will it look fake?", "No — we design around your facial features for a natural, balanced result."],
      ],
    },
  ];

  const stats = [
    { value: "18", suffix: "+", label: "Years of experience" },
    { value: "12,000", suffix: "+", label: "Happy patients" },
    { value: "4.9", suffix: "★", label: "Google rating" },
    { value: "7", suffix: "days", label: "Open incl. Saturday" },
  ];

  const whyUs = [
    ["Painless by design", "Modern anaesthesia, gentle technique and a no-rush chair-side manner. Comfort is the default, not a luxury.", "shield"],
    ["Sterilisation you can trust", "Hospital-grade autoclaving and single-use disposables on every instrument, every visit. No shortcuts.", "sparkle"],
    ["Truly modern equipment", "Digital X-rays, intra-oral scanners and rotary endodontics for faster, more precise, lower-radiation care.", "scan"],
    ["Transparent pricing & EMI", "Clear estimates before we begin, plus no-cost EMI so high-value treatments stay within reach.", "wallet"],
  ];

  const reviews = [
    { name: "Ananya Mehta", treatment: "Invisalign", stars: 5, text: "I was terrified of braces ruining my wedding photos. Dr. Tyagi mapped the whole plan in 3D and the aligners were invisible. Finished two months early.", initials: "AM", date: "2 weeks ago" },
    { name: "Rohit Saxena", treatment: "Dental Implant", stars: 5, text: "Lost a molar years ago and finally fixed it. The implant feels exactly like a real tooth and the EMI made it completely doable. Painless throughout.", initials: "RS", date: "1 month ago" },
    { name: "Priya Nair", treatment: "Root Canal", stars: 5, text: "Came in with throbbing pain at 9pm, was seen first thing Saturday. Single-sitting RCT and I felt nothing. I genuinely can't recommend them enough.", initials: "PN", date: "1 month ago" },
    { name: "Karan Bhalla", treatment: "Teeth Whitening", stars: 5, text: "Six shades brighter in one lunch break. Staff were lovely and explained everything. The take-home kit keeps it looking great.", initials: "KB", date: "3 weeks ago" },
    { name: "Sneha Reddy", treatment: "Kids Dentistry", stars: 5, text: "My 6-year-old now asks to go to the dentist. They turned a scary thing into something she looks forward to. Forever grateful.", initials: "SR", date: "2 months ago" },
    { name: "Aditya Verma", treatment: "Smile Makeover", stars: 5, text: "They showed me my new smile on screen before touching anything. The result looks completely natural — no one believes it's veneers.", initials: "AV", date: "1 month ago" },
  ];

  const gallery = [
    { id: "ba1", treatment: "Smile Makeover", note: "Veneers + whitening", tag: "Smile Makeover" },
    { id: "ba2", treatment: "Teeth Whitening", note: "6 shades brighter", tag: "Teeth Whitening" },
    { id: "ba3", treatment: "Invisalign", note: "14-month alignment", tag: "Braces & Invisalign" },
    { id: "ba4", treatment: "Dental Implant", note: "Single molar restored", tag: "Dental Implants" },
    { id: "ba5", treatment: "Smile Makeover", note: "Full upper arch", tag: "Smile Makeover" },
    { id: "ba6", treatment: "Teeth Whitening", note: "Wedding-ready", tag: "Teeth Whitening" },
  ];

  const faqs = [
    { q: "Does a root canal hurt?", a: "With modern anaesthesia and rotary technique, a root canal today feels much like a routine filling. The procedure relieves the pain you arrived with — most patients are surprised by how comfortable it is.", cat: "Treatments" },
    { q: "How much do dental implants cost?", a: "Single implants typically start around ₹25,000–₹55,000 per tooth depending on the implant system and any bone work needed. Full-mouth cases can be spread over no-cost EMI — try our EMI calculator for monthly figures.", cat: "Pricing" },
    { q: "Do you treat children?", a: "Yes — pediatric dentistry is one of our specialities. We use a calm, child-first 'tell-show-do' approach, protective sealants and fluoride to make visits fear-free and build lifelong habits.", cat: "Treatments" },
    { q: "Are you open on weekends?", a: "We're open 7 days a week, including Saturdays and Sundays, with extended evening hours on weekdays — designed around working schedules and dental emergencies.", cat: "Visiting" },
    { q: "Do you offer EMI or payment plans?", a: "Yes. Select treatments qualify for no-cost EMI, and most high-value procedures can be spread over 3–24 months. We give a transparent estimate before starting any work.", cat: "Pricing" },
    { q: "How often should I get a check-up?", a: "We recommend a professional cleaning and exam every six months. Regular visits catch small issues before they become expensive ones.", cat: "Visiting" },
    { q: "Is teeth whitening safe for enamel?", a: "Our in-clinic whitening uses a dentist-supervised, enamel-safe gel with a desensitising formula. It lifts stains without damaging the tooth surface.", cat: "Treatments" },
    { q: "What should I do in a dental emergency?", a: "Call us immediately on the clinic number or tap the WhatsApp button — we keep daily slots reserved for emergencies and can usually see you the same day.", cat: "Visiting" },
  ];

  const blog = [
    { slug: "root-canal-myths", title: "5 Root Canal Myths That Are Costing You Teeth", cat: "Treatment Guides", read: "6 min read", date: "May 28, 2026", excerpt: "The reputation is worse than the reality. We unpack the most common fears keeping people from saving their natural teeth — and what actually happens in the chair.", featured: true },
    { slug: "implants-vs-bridge", title: "Dental Implants vs Bridges: Which Lasts Longer?", cat: "Treatment Guides", read: "5 min read", date: "May 20, 2026", excerpt: "Both replace a missing tooth, but they age very differently. A clear, jargon-free comparison of cost, longevity and bone health." },
    { slug: "kids-first-visit", title: "Your Child's First Dental Visit: A Parent's Guide", cat: "Oral Care", read: "4 min read", date: "May 12, 2026", excerpt: "When to come, what to expect, and how to make sure the very first visit sets up a lifetime of fearless dental habits." },
    { slug: "whitening-that-lasts", title: "Why Your Whitening Fades — and How to Keep It", cat: "Oral Care", read: "4 min read", date: "May 4, 2026", excerpt: "Coffee, tea and time all conspire against a bright smile. Simple, dentist-backed habits to make professional whitening last." },
  ];

  const clinic = {
    name: "Dr. Tyagi Dental Care",
    doctor: "Dr. Aarav Tyagi",
    creds: "BDS, MDS — Implantology & Cosmetic Dentistry",
    phone: "+91 98765 43210",
    phoneHref: "tel:+919876543210",
    whatsapp: "https://wa.me/919876543210",
    email: "smile@drtyagidental.in",
    address: "2nd Floor, Mediplex Tower, Civil Lines, Jaipur 302006",
    hoursWeek: "Mon–Sat · 9:30 AM – 8:00 PM",
    hoursSun: "Sun · 10:00 AM – 2:00 PM",
    rating: "4.9",
    reviewCount: "612",
  };

  window.DATA = { services, stats, whyUs, reviews, gallery, faqs, blog, clinic, ICON };
})();
