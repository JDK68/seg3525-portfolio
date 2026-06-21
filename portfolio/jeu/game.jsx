// game.jsx — Paires : logique + écrans (setup / jeu / victoire)
const { useState, useEffect, useRef, useCallback } = React;

const LEVELS = {
  deb: { id: "deb", label: "Débutant", pairs: 6, cls: "lv-deb", Icon: () => <UiLeaf size={22} />, meta: "6 paires · 12 cartes", hint: "Idéal pour débuter en douceur" },
  int: { id: "int", label: "Intermédiaire", pairs: 8, cls: "lv-int", Icon: () => <UiGrid size={22} />, meta: "8 paires · 16 cartes", hint: "Un peu plus de mémoire" },
  adv: { id: "adv", label: "Avancé", pairs: 10, cls: "lv-adv", Icon: () => <UiTarget size={22} />, meta: "10 paires · 20 cartes", hint: "Pour les esprits aguerris" },
};

function shuffle(a) {
  const arr = [...a];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildDeck(themeKey, pairs) {
  const icons = THEMES[themeKey].icons.slice(0, pairs);
  const deck = [];
  icons.forEach((Icon, i) => {
    deck.push({ id: `${i}-a`, pid: i, Icon });
    deck.push({ id: `${i}-b`, pid: i, Icon });
  });
  return shuffle(deck).map((c, idx) => ({ ...c, slot: idx }));
}

function fmtTime(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${String(sec).padStart(2, "0")}`;
}

function bestKey(level, theme, mode) { return `paires_best_${level}_${theme}_${mode}`; }

/* ——————————————————— SETUP ——————————————————— */
function Setup({ config, setConfig, onStart }) {
  const set = (k, v) => setConfig((c) => ({ ...c, [k]: v }));
  return (
    <div className="setup">
      <div className="setup-head rv in">
        <span className="eyebrow"><UiBrain size={15} /> Jeu de mémoire</span>
        <h1>Trouvez les <em>paires</em>.</h1>
        <p>Retournez les cartes deux par deux et mémorisez leur position pour reconstituer toutes les paires. Choisissez votre défi.</p>
      </div>

      {/* niveau */}
      <div className="config-group rv in">
        <div className="config-label"><span className="step-n">1</span> Niveau de difficulté</div>
        <div className="level-grid">
          {Object.values(LEVELS).map((lv) => (
            <button key={lv.id} className="level" data-on={config.level === lv.id ? "1" : "0"} onClick={() => set("level", lv.id)}>
              <div className="lv-top">
                <span className="lv-ico"><lv.Icon /></span>
                <span className="lv-check"><UiCheck size={14} /></span>
              </div>
              <h3>{lv.label}</h3>
              <div className="lv-meta">{lv.hint}</div>
              <div className="lv-grid-hint">{lv.meta}</div>
            </button>
          ))}
        </div>
      </div>

      {/* thème */}
      <div className="config-group rv in">
        <div className="config-label"><span className="step-n">2</span> Thème des cartes</div>
        <div className="chip-row">
          {Object.entries(THEMES).map(([key, th]) => (
            <button key={key} className="chip-pick" data-on={config.theme === key ? "1" : "0"} onClick={() => set("theme", key)}>
              <span className="cp-preview">
                {th.icons.slice(0, 3).map((Ic, i) => <span className="pv" key={i}><Ic size={18} /></span>)}
              </span>
              <span className="cp-tt"><b>{th.label}</b><span>10 motifs</span></span>
            </button>
          ))}
        </div>
      </div>

      {/* mode */}
      <div className="config-group rv in">
        <div className="config-label"><span className="step-n">3</span> Mode de jeu</div>
        <div className="mode-row">
          <button className="mode-pick detente" data-on={config.mode === "detente" ? "1" : "0"} onClick={() => set("mode", "detente")}>
            <span className="mp-ico"><UiLeaf size={20} /></span>
            <span><b>Détente</b><span>Sans chrono — jouez à votre rythme</span></span>
          </button>
          <button className="mode-pick defi" data-on={config.mode === "defi" ? "1" : "0"} onClick={() => set("mode", "defi")}>
            <span className="mp-ico"><UiBolt size={20} /></span>
            <span><b>Défi</b><span>Chrono activé — battez votre record</span></span>
          </button>
        </div>
      </div>

      <div className="setup-cta rv in">
        <button className="btn lg" onClick={onStart}>Commencer à jouer <UiArrow size={18} /></button>
      </div>
    </div>
  );
}

/* ——————————————————— GAME ——————————————————— */
function Game({ config, onWin, onQuit }) {
  const level = LEVELS[config.level];
  const [deck, setDeck] = useState(() => buildDeck(config.theme, level.pairs));
  const [flipped, setFlipped] = useState([]);     // slots currently face-up (max 2)
  const [matched, setMatched] = useState([]);     // matched pids
  const [shakeSlots, setShakeSlots] = useState([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [lock, setLock] = useState(false);
  const startedRef = useRef(false);
  const timerRef = useRef(null);

  // timer (only counts once first card flipped; runs in both modes but only shown in défi)
  useEffect(() => {
    if (!startedRef.current) return;
    timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timerRef.current);
  }, [startedRef.current]);

  const onFlip = (card) => {
    if (lock) return;
    if (flipped.includes(card.slot)) return;
    if (matched.includes(card.pid)) return;
    if (!startedRef.current) { startedRef.current = true; setSeconds(0); }

    const next = [...flipped, card.slot];
    setFlipped(next);

    if (next.length === 2) {
      setMoves((m) => m + 1);
      setLock(true);
      const [s1, s2] = next;
      const c1 = deck.find((c) => c.slot === s1);
      const c2 = deck.find((c) => c.slot === s2);
      if (c1.pid === c2.pid) {
        setTimeout(() => {
          setMatched((m) => [...m, c1.pid]);
          setFlipped([]);
          setLock(false);
        }, 480);
      } else {
        setShakeSlots(next);
        setTimeout(() => {
          setFlipped([]);
          setShakeSlots([]);
          setLock(false);
        }, 850);
      }
    }
  };

  // win detection
  useEffect(() => {
    if (matched.length === level.pairs && level.pairs > 0) {
      clearInterval(timerRef.current);
      const accuracy = moves > 0 ? Math.round((level.pairs / moves) * 100) : 100;
      const bk = bestKey(config.level, config.theme, config.mode);
      let prevBest = null;
      try { prevBest = JSON.parse(localStorage.getItem(bk) || "null"); } catch (e) {}
      const score = { moves, seconds, accuracy };
      const isBetter = !prevBest || moves < prevBest.moves || (moves === prevBest.moves && seconds < prevBest.seconds);
      if (isBetter) { try { localStorage.setItem(bk, JSON.stringify(score)); } catch (e) {} }
      setTimeout(() => onWin({ ...score, isBest: isBetter, prevBest }), 700);
    }
  }, [matched]);

  const faceOf = (card) => {
    if (matched.includes(card.pid)) return "matched";
    if (flipped.includes(card.slot)) return "up";
    return "down";
  };

  const progress = Math.round((matched.length / level.pairs) * 100);

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
      <div className="game-top">
        <div className="hud">
          <div className="stat">
            <span className="st-ico"><UiTarget size={20} /></span>
            <span className="st-tt"><b>{matched.length}/{level.pairs}</b><span>Paires</span></span>
          </div>
          <div className="stat">
            <span className="st-ico"><UiRefresh size={20} /></span>
            <span className="st-tt"><b>{moves}</b><span>Coups</span></span>
          </div>
          {config.mode === "defi" && (
            <div className="stat">
              <span className="st-ico"><UiClock size={20} /></span>
              <span className="st-tt"><b>{fmtTime(seconds)}</b><span>Temps</span></span>
            </div>
          )}
        </div>
        <div className="game-actions">
          <button className="btn ghost sm" onClick={replay}>
            <UiRefresh size={15} /> Rejouer
          </button>
          <button className="btn ghost sm" onClick={onQuit}><UiArrowL size={15} /> Menu</button>
        </div>
      </div>

      <div className="progress">
        <div className="pbar"><i style={{ width: `${progress}%` }} /></div>
        <span className="plabel">{progress}%</span>
      </div>

      <div className="board-wrap">
        <div className={`board ${level.cls}`}>
          {deck.map((card) => {
            const face = faceOf(card);
            return (
              <button key={card.id} className="card" data-face={face}
                      data-theme={config.theme}
                      data-shake={shakeSlots.includes(card.slot) ? "1" : "0"}
                      disabled={face !== "down" || lock}
                      onClick={() => onFlip(card)} aria-label={face === "down" ? "Carte cachée" : "Carte révélée"}>
                <span className="card-inner">
                  <span className="card-face card-back"><span className="qm">?</span></span>
                  <span className="card-face card-front"><card.Icon size={48} /></span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  function resetRound() {
    setFlipped([]); setMatched([]); setShakeSlots([]); setMoves(0); setSeconds(0);
    setLock(false); startedRef.current = false; clearInterval(timerRef.current);
  }
  function replay() {
    setDeck(buildDeck(config.theme, level.pairs));
    resetRound();
  }
}

/* ——————————————————— WIN ——————————————————— */
function Win({ config, result, onReplay, onMenu }) {
  const level = LEVELS[config.level];
  const newRecord = result.isBest && result.prevBest;
  return (
    <div className="win">
      <div className="win-medal"><UiTrophy size={44} /></div>
      <span className="eyebrow"><UiCheck size={14} /> {level.label} · {THEMES[config.theme].label}</span>
      <h2>Bravo, toutes les <em>paires</em> trouvées&nbsp;!</h2>
      <p className="win-sub">Vous avez reconstitué les {level.pairs} paires{config.mode === "defi" ? ` en ${fmtTime(result.seconds)}` : ""}.</p>

      <div className="win-stats">
        <div className="win-stat"><b>{result.moves}</b><span>Coups joués</span></div>
        {config.mode === "defi"
          ? <div className="win-stat"><b>{fmtTime(result.seconds)}</b><span>Temps</span></div>
          : <div className="win-stat"><b>{level.pairs}</b><span>Paires</span></div>}
        <div className="win-stat"><b>{result.accuracy}%</b><span>Précision</span></div>
      </div>

      {result.isBest
        ? <div className="best-banner"><UiTrophy size={15} /> {newRecord ? "Nouveau record personnel !" : "Premier score enregistré !"}</div>
        : result.prevBest
          ? <div className="best-banner" style={{ color: "var(--ink-soft)", background: "color-mix(in srgb, var(--ink) 7%, transparent)" }}>
              Record à battre : {result.prevBest.moves} coups{config.mode === "defi" ? ` · ${fmtTime(result.prevBest.seconds)}` : ""}
            </div>
          : null}

      <div className="win-cta">
        <button className="btn lg" onClick={onReplay}><UiRefresh size={17} /> Rejouer</button>
        <button className="btn ghost lg" onClick={onMenu}>Changer de défi</button>
      </div>
    </div>
  );
}

Object.assign(window, { Setup, Game, Win, LEVELS });
