// app.jsx — composes the clinic site
const { useState: useState_, useEffect: useEffect_ } = React;

function App() {
  const [preselectKey, setPreselectKey] = useState_(0);
  const [preselectService, setPreselectService] = useState_(null);

  const onBook = (serviceId) => {
    setPreselectService(serviceId);
    setPreselectKey((k) => k + 1);
    // let state settle, then scroll the wizard into view
    setTimeout(() => scrollToId("rendezvous"), 60);
  };

  // reveal-on-scroll
  useEffect_(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    const els = document.querySelectorAll(".rv:not(.in)");
    els.forEach((el) => io.observe(el));
    const safety = setTimeout(() => els.forEach((el) => el.classList.add("in")), 2500);
    return () => { io.disconnect(); clearTimeout(safety); };
  });

  return (
    <>
      <Nav onBook={onBook} />
      <Hero onBook={onBook} />
      <ServicesSection onBook={onBook} />
      <TeamSection />

      <section className="band" id="rendezvous">
        <div className="wrap">
          <div className="sec-head rv" style={{ textAlign: "center", marginInline: "auto" }}>
            <div className="sec-kicker" style={{ justifyContent: "center" }}>Prendre rendez-vous</div>
            <h2 className="sec-title">Réservez en <em>quelques clics</em>.</h2>
            <p className="sec-lead">Choisissez un soin, un moment, et c'est réglé. Confirmation immédiate par courriel.</p>
          </div>
          <Booking preselectKey={preselectKey} preselectService={preselectService} onSection={scrollToId} />
        </div>
      </section>

      <ContactSection />
      <Footer />

      <a className="portfolio-link" href="../index.html"><IconArrowL size={15} /> Portfolio de Jad Kebal</a>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
