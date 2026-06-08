// booking.jsx — interactive multi-step appointment wizard
const { useState, useEffect, useRef } = React;

const STEP_LABELS = ["Service", "Professionnel·le", "Date & heure", "Coordonnées", "Confirmation"];

function Booking({ preselectKey, preselectService, onSection }) {
  const [step, setStep] = useState(0);
  const [service, setService] = useState(null);
  const [dentist, setDentist] = useState(null);
  const [day, setDay] = useState(null);
  const [time, setTime] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", note: "" });
  const [ref, setRef] = useState("");

  // External preselect (clicking "Prendre rendez-vous" on a service card)
  useEffect(() => {
    if (!preselectKey) return;
    if (preselectService) {
      const s = SERVICES.find((x) => x.id === preselectService);
      if (s) { setService(s); setStep(1); return; }
    }
    setStep(0);
  }, [preselectKey]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const emailOk = /\S+@\S+\.\S+/.test(form.email);
  const canNext = [
    !!service,
    !!dentist,
    !!day && !!time,
    form.name.trim().length > 1 && emailOk,
    true,
  ][step];

  const next = () => {
    if (step === 3) {
      setRef("VRM-" + Math.floor(1000 + Math.random() * 9000));
    }
    setStep((s) => Math.min(4, s + 1));
  };
  const back = () => setStep((s) => Math.max(0, s - 1));
  const reset = () => {
    setStep(0); setService(null); setDentist(null);
    setDay(null); setTime(null); setForm({ name: "", email: "", phone: "", note: "" });
  };

  const selectedDay = DAYS.find((d) => d.key === day);

  return (
    <div className="booking">
      <div className="wizard">
        {/* progress */}
        <div className="wizard-head">
          <div className="steps">
            {STEP_LABELS.map((lbl, i) => (
              <div key={lbl} className={`step-pip ${i === step ? "active" : i < step ? "done" : ""}`}>
                <div className="bar"><i /></div>
                <div className="lbl">{i + 1}. {lbl}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="wizard-body">
          {/* STEP 0 — service */}
          {step === 0 && (
            <div>
              <h3>Quel soin vous amène&nbsp;?</h3>
              <p className="sub">Choisissez le service souhaité. Vous pourrez préciser au besoin.</p>
              <div className="opt-list">
                {SERVICES.map((s) => (
                  <button key={s.id} className="opt" data-on={service?.id === s.id ? "1" : "0"}
                          onClick={() => setService(s)}>
                    <span className="opt-ico"><s.Icon size={20} /></span>
                    <span className="opt-main">
                      <b>{s.name}</b>
                      <span>{s.duration} · {s.desc}</span>
                    </span>
                    <span className="opt-price">{s.from ? "dès " : ""}{s.priceLabel}</span>
                    <span className="opt-check"><IconCheck size={15} /></span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 1 — dentist */}
          {step === 1 && (
            <div>
              <h3>Avec qui&nbsp;?</h3>
              <p className="sub">Choisissez un·e professionnel·le, ou laissez-nous vous attribuer le·la premier·ère disponible.</p>
              <div className="opt-list">
                {BOOKABLE.map((d) => (
                  <button key={d.id} className="opt" data-on={dentist?.id === d.id ? "1" : "0"}
                          onClick={() => setDentist(d)}>
                    <span className="opt-ico"><d.Icon size={20} /></span>
                    <span className="opt-main">
                      <b>{d.name}</b>
                      <span>{d.role}</span>
                    </span>
                    <span className="opt-check"><IconCheck size={15} /></span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2 — date & time */}
          {step === 2 && (
            <div>
              <h3>Choisissez un moment</h3>
              <p className="sub">Voici nos prochaines disponibilités{dentist && dentist.id !== "any" ? ` avec ${dentist.name}` : ""}.</p>
              <span className="field-label">Date</span>
              <div className="cal-strip">
                {DAYS.map((d) => (
                  <button key={d.key} className="day" disabled={d.closed}
                          data-on={day === d.key ? "1" : "0"}
                          onClick={() => { setDay(d.key); setTime(null); }}>
                    <span className="dow">{d.dow}</span>
                    <span className="dnum">{d.dnum}</span>
                    <span className="mon">{d.mon}</span>
                  </button>
                ))}
              </div>
              {day && (
                <>
                  <span className="field-label" style={{ marginTop: 22 }}>Heure disponible</span>
                  <div className="slots">
                    {TIME_SLOTS.map((t, i) => (
                      <button key={t} className="slot" disabled={i % 7 === 3}
                              data-on={time === t ? "1" : "0"}
                              onClick={() => setTime(t)}>{t}</button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* STEP 3 — coordinates */}
          {step === 3 && (
            <div>
              <h3>Vos coordonnées</h3>
              <p className="sub">Pour confirmer votre rendez-vous et vous envoyer un rappel.</p>
              <div className="form-grid">
                <div className="field full">
                  <label className="field-label">Nom complet</label>
                  <input className="input" placeholder="Ex. Lucie Tremblay"
                         value={form.name} onChange={(e) => set("name", e.target.value)} />
                </div>
                <div className="field">
                  <label className="field-label">Courriel</label>
                  <input className="input" type="email" placeholder="vous@exemple.ca"
                         value={form.email} onChange={(e) => set("email", e.target.value)} />
                </div>
                <div className="field">
                  <label className="field-label">Téléphone <span style={{ fontWeight: 400, color: "var(--ink-soft)" }}>(optionnel)</span></label>
                  <input className="input" type="tel" placeholder="(613) 000-0000"
                         value={form.phone} onChange={(e) => set("phone", e.target.value)} />
                </div>
                <div className="field full">
                  <label className="field-label">Note pour la clinique <span style={{ fontWeight: 400, color: "var(--ink-soft)" }}>(optionnel)</span></label>
                  <input className="input" placeholder="Ex. première visite, sensibilité au froid…"
                         value={form.note} onChange={(e) => set("note", e.target.value)} />
                </div>
              </div>

              <div className="summary">
                <div className="price-row"><span className="lbl">Service</span><span className="amt">{service?.name}</span></div>
                <div className="price-row"><span className="lbl">Professionnel·le</span><span className="amt">{dentist?.name}</span></div>
                <div className="price-row"><span className="lbl">Quand</span><span className="amt">{selectedDay?.label} · {time}</span></div>
              </div>
            </div>
          )}

          {/* STEP 4 — confirmation */}
          {step === 4 && (
            <div className="confirm">
              <div className="check"><IconCheck size={36} /></div>
              <h3>C'est confirmé&nbsp;!</h3>
              <p className="sub" style={{ marginBottom: 0 }}>
                Un courriel de confirmation vient d'être envoyé à <b>{form.email}</b>.
              </p>
              <p className="ref">N° de rendez-vous · {ref}</p>

              <div className="summary confirm-card">
                <div className="price-row"><span className="lbl">Service</span><span className="amt">{service?.name}</span></div>
                <div className="price-row"><span className="lbl">Avec</span><span className="amt">{dentist?.name}</span></div>
                <div className="price-row"><span className="lbl">Date</span><span className="amt">{selectedDay?.label}</span></div>
                <div className="price-row"><span className="lbl">Heure</span><span className="amt">{time}</span></div>
                <div className="price-row"><span className="lbl">Au nom de</span><span className="amt">{form.name}</span></div>
              </div>

              <div style={{ marginTop: 26, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                <button className="btn ghost" onClick={reset}>Prendre un autre rendez-vous</button>
                <a className="btn" href="#services" onClick={() => onSection && onSection("services")}>Explorer les services</a>
              </div>
            </div>
          )}
        </div>

        {/* footer controls */}
        {step < 4 && (
          <div className="wizard-foot">
            {step > 0
              ? <button className="btn ghost sm" onClick={back}><IconArrowL size={16} /> Retour</button>
              : <span className="foot-note">Étape {step + 1} sur 4</span>}
            <span className="spacer" />
            {step > 0 && <span className="foot-note" style={{ marginRight: 4 }}>Étape {step + 1} sur 4</span>}
            <button className="btn" disabled={!canNext} onClick={next}>
              {step === 3 ? "Confirmer le rendez-vous" : "Continuer"} <IconArrow size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

window.Booking = Booking;
