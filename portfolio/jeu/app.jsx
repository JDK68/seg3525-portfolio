// app.jsx — composes Paires (setup → game → win)
const { useState: useStateA, useEffect: useEffectA } = React;

function PairesApp() {
  const [screen, setScreen] = useStateA("setup");   // setup | game | win
  const [config, setConfig] = useStateA({ level: "deb", theme: "nature", mode: "detente" });
  const [result, setResult] = useStateA(null);
  const [round, setRound] = useStateA(0);            // bump to remount Game fresh

  const start = () => { setScreen("game"); setRound((r) => r + 1); window.scrollTo({ top: 0 }); };
  const win = (res) => { setResult(res); setScreen("win"); };
  const replay = () => { setScreen("game"); setRound((r) => r + 1); };
  const menu = () => { setScreen("setup"); };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="../index.html">
            <span className="brand-mark"><UiBrain size={22} /></span>
            <span>
              <span className="brand-name">Paires</span>
              <span className="brand-sub">Jeu de mémoire · SEG3525</span>
            </span>
          </a>
          <a className="back-link" href="../index.html"><UiArrowL size={15} /> Portfolio</a>
        </div>
      </header>

      <main className="stage">
        {screen === "setup" && <Setup config={config} setConfig={setConfig} onStart={start} />}
        {screen === "game" && <Game key={round} config={config} onWin={win} onQuit={menu} />}
        {screen === "win" && <Win config={config} result={result} onReplay={replay} onMenu={menu} />}
      </main>

      <footer className="foot">
        Conçu par Jad Kebal · <a href="../index.html">Portfolio</a> · <a href="../storyboards-jeu.html">Scénarimages</a>
      </footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<PairesApp />);
