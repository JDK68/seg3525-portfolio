// sections.jsx — Nav, Hero, Services, Team, Contact, Footer
const { useState: useS } = React;

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.pageYOffset - 64;
  window.scrollTo({ top, behavior: "smooth" });
}

/* ——— NAV ——— */
function Nav({ onBook }) {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <a className="brand" href="#top" onClick={(e) => { e.preventDefault(); scrollToId("top"); }}>
          <span className="brand-mark">V</span>
          <span>
            <span className="brand-name">Clinique Vermillon</span>
            <span className="brand-sub">Soins dentaires · Ottawa</span>
          </span>
        </a>
        <div className="nav-links">
          <a className="nav-link" href="#services" onClick={(e) => { e.preventDefault(); scrollToId("services"); }}>Services</a>
          <a className="nav-link" href="#equipe" onClick={(e) => { e.preventDefault(); scrollToId("equipe"); }}>Équipe</a>
          <a className="nav-link" href="#contact" onClick={(e) => { e.preventDefault(); scrollToId("contact"); }}>Contact</a>
          <button className="btn sm" onClick={() => onBook(null)}><IconCalendar size={16} /> Prendre rendez-vous</button>
        </div>
      </div>
    </nav>
  );
}

/* ——— HERO ——— */
function Hero({ onBook }) {
  return (
    <header className="hero wrap" id="top">
      <div className="hero-grid">
        <div className="rv in">
          <span className="eyebrow"><span className="dot" /> Accepte de nouveaux patients</span>
          <h1>Des soins dentaires <em>doux</em>, au cœur d'Ottawa.</h1>
          <p className="hero-lead">
            À la Clinique Dentaire Vermillon, nous prenons le temps de vous expliquer
            chaque soin — clairement, sans jargon, et sans surprise sur la facture.
          </p>
          <div className="hero-cta">
            <button className="btn lg" onClick={() => onBook(null)}><IconCalendar size={18} /> Prendre rendez-vous</button>
            <button className="btn ghost lg" onClick={() => scrollToId("services")}>Voir nos services</button>
          </div>
          <div className="hero-trust">
            <div className="trust-item"><b>4,9</b><span>★ sur Google · 600+ avis</span></div>
            <div className="trust-item"><b>15 ans</b><span>au service du quartier</span></div>
            <div className="trust-item"><b>Sans douleur</b><span>approche en douceur</span></div>
          </div>
        </div>

        <div className="rv in">
          <div className="hero-card">
            <div className="hero-photo" />
            <div className="hero-badge">
              <span className="ico"><IconClock size={20} /></span>
              <span>
                <b>Ouvert aujourd'hui jusqu'à 18 h</b>
                <span>Plages d'urgence le jour même</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ——— SERVICES (with expandable detail) ——— */
function ServicesSection({ onBook }) {
  const [open, setOpen] = useS(null);
  const openSvc = SERVICES.find((s) => s.id === open);

  return (
    <section className="band alt" id="services">
      <div className="wrap">
        <div className="sec-head rv">
          <div className="sec-kicker">Nos services</div>
          <h2 className="sec-title">Des soins clairs, <em>à prix transparent</em>.</h2>
          <p className="sec-lead">
            Chaque service indique un prix de départ. Cliquez sur « Détails &amp; tarifs »
            pour voir exactement ce qui est inclus et comment se décompose la facture.
          </p>
        </div>

        <div className="svc-grid">
          {SERVICES.map((s) => (
            <article key={s.id} className={`svc rv ${s.featured ? "featured" : ""}`}>
              {s.tag && <span className="svc-tag">{s.tag}</span>}
              <span className="svc-ico"><s.Icon size={24} /></span>
              <h3>{s.name}</h3>
              <p className="svc-desc">{s.desc}</p>
              <div className="svc-meta">
                <span className="svc-price">
                  {s.from ? <small>à partir de</small> : null}{s.priceLabel}
                </span>
                <span className="svc-dur">{s.duration}</span>
              </div>
              <div className="svc-actions">
                <button className="link-btn" onClick={() => setOpen(open === s.id ? null : s.id)}>
                  {open === s.id ? "Masquer" : "Détails & tarifs"} <IconArrow size={15} />
                </button>
              </div>
            </article>
          ))}

          {/* expanded detail panel */}
          {openSvc && (
            <div className="svc-detail">
              <div className="detail-card">
                <div className="detail-main">
                  <div className="detail-kicker">{openSvc.name}</div>
                  <h3>Comprendre <em>{openSvc.name.toLowerCase()}</em></h3>
                  <p>{openSvc.intro}</p>
                  <ul className="detail-list">
                    {openSvc.includes.map((x, i) => <li key={i}>{x}</li>)}
                  </ul>
                  <div style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap" }}>
                    <button className="btn" onClick={() => onBook(openSvc.id)}>
                      <IconCalendar size={16} /> Réserver ce soin
                    </button>
                    <button className="btn ghost" onClick={() => setOpen(null)}>Fermer</button>
                  </div>
                </div>
                <aside className="detail-aside">
                  <h4>Décomposition du coût</h4>
                  {openSvc.breakdown.map(([lbl, amt], i) => (
                    <div className="price-row" key={i}>
                      <span className="lbl">{lbl}</span>
                      <span className="amt">{amt}</span>
                    </div>
                  ))}
                  <div className="price-total">
                    <span className="lbl">Total estimé</span>
                    <span className="amt">{openSvc.total}</span>
                  </div>
                  <p className="detail-note">{openSvc.note}</p>
                </aside>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ——— TEAM ——— */
function TeamSection() {
  return (
    <section className="band" id="equipe">
      <div className="wrap">
        <div className="sec-head rv">
          <div className="sec-kicker">Votre équipe</div>
          <h2 className="sec-title">Des visages <em>familiers</em>.</h2>
          <p className="sec-lead">Une petite équipe qui vous suit dans le temps — vous voyez les mêmes personnes à chaque visite.</p>
        </div>
        <div className="team-grid">
          {DENTISTS.map((d) => (
            <article className="member rv" key={d.id}>
              <div className="member-photo"><span className="initials">{d.initials}</span></div>
              <div className="member-body">
                <h3>{d.name}</h3>
                <div className="member-role">{d.role}</div>
                <p className="member-bio">{d.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ——— CONTACT ——— */
function ContactSection() {
  const todayDow = new Date().getDay();
  return (
    <section className="band alt" id="contact">
      <div className="wrap">
        <div className="sec-head rv">
          <div className="sec-kicker">Nous trouver</div>
          <h2 className="sec-title">Coordonnées &amp; <em>heures</em></h2>
          <p className="sec-lead">Au coin de la rue Bank, à deux pas de la station. Stationnement gratuit pour les patients.</p>
        </div>

        <div className="contact-grid">
          <div className="rv">
            <ul className="contact-list">
              <li className="contact-row">
                <span className="ico"><IconPin size={20} /></span>
                <div><div className="ct-k">Adresse</div><div className="ct-v">248, rue Bank, bureau 200<small>Ottawa (Ontario) K2P 1X4</small></div></div>
              </li>
              <li className="contact-row">
                <span className="ico"><IconPhone size={20} /></span>
                <div><div className="ct-k">Téléphone</div><div className="ct-v">(613) 555-0142<small>Urgences : appelez en tout temps</small></div></div>
              </li>
              <li className="contact-row">
                <span className="ico"><IconMail size={20} /></span>
                <div><div className="ct-k">Courriel</div><div className="ct-v">bonjour@cliniquevermillon.ca</div></div>
              </li>
            </ul>

            <table className="hours-table" style={{ marginTop: 18 }}>
              <tbody>
                {HOURS.map(([day, h, dow]) => (
                  <tr key={day} className={dow === todayDow ? "today" : ""}>
                    <td>{day}{dow === todayDow ? " — aujourd'hui" : ""}</td>
                    <td>{h}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rv">
            <div className="map">
              <span className="pin"><IconPin size={40} /></span>
              <span className="map-tag"><IconPin size={14} style={{ display: "inline", verticalAlign: "-2px", marginRight: 5 }} />248, rue Bank</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ——— FOOTER ——— */
function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <div className="brand" style={{ marginBottom: 16 }}>
              <span className="brand-mark">V</span>
              <span className="brand-name" style={{ color: "var(--bg)" }}>Clinique Vermillon</span>
            </div>
            <p>Clinique dentaire de quartier offrant examens, soins préventifs, traitements de canal, esthétique et urgences. Nouveaux patients bienvenus.</p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              {SERVICES.slice(0, 5).map((s) => (
                <li key={s.id}><a href="#services" onClick={(e) => { e.preventDefault(); scrollToId("services"); }}>{s.name}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Clinique</h4>
            <ul>
              <li><a href="#equipe" onClick={(e) => { e.preventDefault(); scrollToId("equipe"); }}>Notre équipe</a></li>
              <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollToId("contact"); }}>Coordonnées</a></li>
              <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollToId("contact"); }}>Heures d'ouverture</a></li>
              <li><a href="../index.html">← Portfolio de Jad Kebal</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 Clinique Dentaire Vermillon · Prototype académique (fictif)</span>
          <span className="designed-by">Conçu par <a href="../index.html">Jad Kebal</a> · SEG3525, uOttawa</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Nav, Hero, ServicesSection, TeamSection, ContactSection, Footer, scrollToId });
