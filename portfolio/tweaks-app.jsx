// Tweaks panel for the portfolio — name, accent, palette
const { useEffect } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "firstName": "Jad",
  "lastName": "Kebal",
  "palette": ["#f3ede2", "#1a1714", "#b3461e"],
  "accent": "#b3461e"
}/*EDITMODE-END*/;

function applyTweaks(t) {
  const r = document.documentElement;
  // palette = [bg, ink, accent]
  if (Array.isArray(t.palette)) {
    const [bg, ink, accent] = t.palette;
    if (bg) {
      r.style.setProperty('--bg', bg);
      // derive bg-2 as slightly darker
      r.style.setProperty('--bg-2', mix(bg, ink, 0.07));
      r.style.setProperty('--rule', mix(bg, ink, 0.18));
    }
    if (ink) {
      r.style.setProperty('--ink', ink);
      r.style.setProperty('--ink-soft', mix(ink, t.palette[0] || '#fff', 0.35));
    }
    if (accent) r.style.setProperty('--accent', accent);
  }
  if (t.accent) r.style.setProperty('--accent', t.accent);

  // names
  const first = t.firstName || 'Prénom';
  const last = t.lastName || 'Nom';
  const full = (first + ' ' + last).trim();
  document.querySelectorAll('[data-name-first]').forEach(n => n.textContent = first);
  document.querySelectorAll('[data-name-last]').forEach(n => n.textContent = last);
  document.querySelectorAll('[data-name-full]').forEach(n => n.textContent = full);
  document.querySelectorAll('[data-name-initials]').forEach(n => {
    const i = (first[0] || '') + '.' + (last[0] || '') + '.';
    n.textContent = i.toUpperCase();
  });
}

function mix(a, b, t) {
  const pa = hex(a), pb = hex(b);
  const r = Math.round(pa[0] * (1 - t) + pb[0] * t);
  const g = Math.round(pa[1] * (1 - t) + pb[1] * t);
  const bl = Math.round(pa[2] * (1 - t) + pb[2] * t);
  return `rgb(${r}, ${g}, ${bl})`;
}
function hex(h) {
  h = h.replace('#', '');
  if (h.length === 3) h = h.split('').map(c => c + c).join('');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

function TweaksApp() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  useEffect(() => { applyTweaks(t); }, [t]);
  // apply once on load too so initial values from EDITMODE block stick
  useEffect(() => { applyTweaks(TWEAK_DEFAULTS); }, []);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection title="Identité">
        <TweakText label="Prénom" value={t.firstName} onChange={v => setTweak('firstName', v)} />
        <TweakText label="Nom" value={t.lastName} onChange={v => setTweak('lastName', v)} />
      </TweakSection>

      <TweakSection title="Palette">
        <TweakColor
          label="Combinaison"
          value={t.palette}
          onChange={v => setTweak('palette', v)}
          options={[
            ["#f3ede2", "#1a1714", "#b3461e"],   // crème + terracotta
            ["#f5f5f2", "#16161a", "#2f5d50"],   // ivoire + forêt
            ["#eef2f7", "#0f1729", "#3b5bdb"],   // brume + indigo
            ["#1a1714", "#f3ede2", "#e4b962"],   // sombre + or
            ["#fdf6ec", "#2b1c10", "#c2410c"],   // papier + rouille
          ]}
        />
      </TweakSection>

      <TweaksPanelHint>
        Astuce&nbsp;: ces réglages persistent — rechargez la page, ils tiennent.
      </TweaksPanelHint>
    </TweaksPanel>
  );
}

// tiny helper component for the hint line
function TweaksPanelHint({ children }) {
  return (
    <div style={{
      fontSize: 11,
      color: 'rgba(0,0,0,.5)',
      lineHeight: 1.5,
      padding: '12px 14px 4px',
      borderTop: '1px solid rgba(0,0,0,.08)',
      marginTop: 6,
    }}>{children}</div>
  );
}

ReactDOM.createRoot(document.getElementById('tweaks-mount')).render(<TweaksApp />);
