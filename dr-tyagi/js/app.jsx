/* ============================================================
   ROUTER + APP MOUNT
   ============================================================ */

/* ---- default imagery wired into image-slots (user can drop their own) ---- */
const U = (id, w, h) => `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&crop=faces,center&q=75&auto=format`;
const IMG = {
  // home
  "home-hero-doctor": U("1622253692010-333f2da6031d", 900, 1040),
  "home-why":         U("1598256989800-fe5f95da9787", 900, 1000),
  // before / after narrative (aligners → bright smile) used for every B/A pair
  "home-ba-before":   U("1609840114035-3c981b782dfe", 1000, 760),
  "home-ba-after":    U("1494790108377-be9c29b29330", 1000, 760),
  // services
  "svc-teeth-whitening": U("1494790108377-be9c29b29330", 1000, 760),
  "svc-braces-invisalign": U("1609840114035-3c981b782dfe", 1000, 760),
  "svc-root-canal":      U("1588776813677-77aaf5595b83", 1000, 760),
  "svc-dental-implants": U("1588776814546-1ffcf47267a5", 1000, 760),
  "svc-kids-dentistry":  U("1612349317150-e413f6a5b16d", 1000, 760),
  "svc-smile-makeover":  U("1438761681033-6461ffad8d80", 1000, 760),
  // about
  "about-doctor":   U("1612531386530-97286d97c2d2", 900, 1000),
  "about-team-1":   U("1612349317150-e413f6a5b16d", 600, 600),
  "about-team-2":   U("1559839734-2b71ea197ec2", 600, 600),
  "about-team-3":   U("1622253692010-333f2da6031d", 600, 600),
  "about-team-4":   U("1438761681033-6461ffad8d80", 600, 600),
  // reviews
  "rev-video":      U("1507003211169-0a1dd7228f2d", 1000, 760),
  // blog (list + post hero + "more" thumbs share by slug)
  "blog-feat":      U("1588776814546-1ffcf47267a5", 1000, 760),
  "blog-implants-vs-bridge": U("1588776813677-77aaf5595b83", 700, 480),
  "blog-kids-first-visit":   U("1629909613654-28e377c37b09", 700, 480),
  "blog-whitening-that-lasts": U("1494790108377-be9c29b29330", 700, 480),
  "post-hero-root-canal-myths": U("1588776814546-1ffcf47267a5", 1100, 620),
  "post-hero-implants-vs-bridge": U("1588776813677-77aaf5595b83", 1100, 620),
  "post-hero-kids-first-visit": U("1629909613654-28e377c37b09", 1100, 620),
  "post-hero-whitening-that-lasts": U("1494790108377-be9c29b29330", 1100, 620),
  "blogm-root-canal-myths": U("1588776814546-1ffcf47267a5", 700, 480),
  "blogm-implants-vs-bridge": U("1588776813677-77aaf5595b83", 700, 480),
  "blogm-kids-first-visit": U("1629909613654-28e377c37b09", 700, 480),
  "blogm-whitening-that-lasts": U("1494790108377-be9c29b29330", 700, 480),
};
const BA_BEFORE = U("1609840114035-3c981b782dfe", 1000, 760);
const BA_AFTER  = U("1494790108377-be9c29b29330", 1000, 760);

function applySlotImages() {
  document.querySelectorAll("image-slot").forEach(el => {
    if (el.getAttribute("data-img-set")) return;
    const id = el.id || "";
    let url = IMG[id];
    if (!url && id.endsWith("-before")) url = BA_BEFORE;
    if (!url && id.endsWith("-after")) url = BA_AFTER;
    if (url) { el.setAttribute("src", url); el.setAttribute("data-img-set", "1"); }
  });
}

function parseHash() {
  let h = window.location.hash.replace(/^#/, "");
  if (!h || h === "/") return { path: "/", parts: [] };
  const parts = h.replace(/^\//, "").split("/").filter(Boolean);
  return { path: "/" + parts.join("/"), parts };
}

function App() {
  const [route, setRoute] = useState(parseHash());

  const go = (path) => {
    window.location.hash = path;
  };

  useEffect(() => {
    const onHash = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: "auto" });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // fill image-slots with default imagery after each page renders
  useEffect(() => {
    let n = 0;
    const tick = () => { applySlotImages(); if (++n < 8) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }, [route.path]);

  const { parts } = route;
  let page;

  if (parts.length === 0) page = <Home go={go} />;
  else if (parts[0] === "services" && parts[1]) page = <ServiceDetail go={go} slug={parts[1]} />;
  else if (parts[0] === "services") page = <ServicesOverview go={go} />;
  else if (parts[0] === "booking") page = <Booking go={go} preset={parts[1]} />;
  else if (parts[0] === "emi") page = <EmiPage go={go} />;
  else if (parts[0] === "quiz") page = <QuizPage go={go} />;
  else if (parts[0] === "gallery") page = <Gallery go={go} />;
  else if (parts[0] === "about") page = <About go={go} />;
  else if (parts[0] === "reviews") page = <Reviews go={go} />;
  else if (parts[0] === "faq") page = <FAQ go={go} />;
  else if (parts[0] === "contact") page = <Contact go={go} />;
  else if (parts[0] === "blog" && parts[1]) page = <BlogPost go={go} slug={parts[1]} />;
  else if (parts[0] === "blog") page = <Blog go={go} />;
  else page = <Home go={go} />;

  return (
    <>
      <Nav route={route.path} go={go} />
      <main key={route.path}>{page}</main>
      <Footer go={go} />
      <Floaters />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
